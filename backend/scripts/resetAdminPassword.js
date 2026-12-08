const path = require("path");
const readline = require("readline");
const dns = require("dns");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const AdminUser = require("../models/AdminUser");
const { hashPassword, verifyPassword } = require("../utils/adminPassword");

const envPath = path.resolve(__dirname, "..", ".env");
const dotenvResult = dotenv.config({ path: envPath });
let enteredPassword = "";

const promptForPassword = () =>
  new Promise((resolve, reject) => {
    if (!process.stdin.isTTY || typeof process.stdin.setRawMode !== "function") {
      reject(new Error("Run this script in an interactive terminal."));
      return;
    }

    readline.emitKeypressEvents(process.stdin);
    const wasRaw = process.stdin.isRaw === true;
    let password = "";
    let finished = false;

    const finish = (error) => {
      if (finished) return;
      finished = true;
      process.stdin.removeListener("keypress", onKeypress);
      let promptError = error;
      try {
        process.stdin.setRawMode(wasRaw);
      } catch (restoreError) {
        if (!promptError) promptError = restoreError;
      } finally {
        process.stdin.pause();
        process.stdout.write("\n");
      }
      if (promptError) reject(promptError);
      else resolve(password);
    };

    const onKeypress = (character, key) => {
      if (key && key.ctrl && key.name === "c") {
        finish(new Error("Password entry cancelled."));
      } else if (key && (key.name === "return" || key.name === "enter")) {
        finish();
      } else if (key && key.name === "backspace") {
        password = Array.from(password).slice(0, -1).join("");
      } else if (character && !(key && (key.ctrl || key.meta))) {
        password += character;
      }
    };

    try {
      process.stdin.setRawMode(true);
      process.stdin.on("keypress", onKeypress);
      process.stdin.resume();
      process.stdout.write("New admin password: ");
    } catch (error) {
      finish(error);
    }
  });

const run = async () => {
  if (dotenvResult.error) {
    throw new Error("Unable to load backend/.env.");
  }

  const email = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  if (!email) {
    throw new Error("ADMIN_EMAIL is missing from backend/.env.");
  }
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is missing from backend/.env.");
  }

  dns.setServers(["8.8.8.8"]);
  await mongoose.connect(process.env.MONGO_URI);

  const admin = await AdminUser.findOne({ email }).select("+passwordHash");
  if (!admin) {
    throw new Error("No existing admin user matches ADMIN_EMAIL.");
  }

  enteredPassword = await promptForPassword();
  if (
    enteredPassword.length < 12 ||
    Buffer.byteLength(enteredPassword, "utf8") > 72
  ) {
    throw new Error(
      "Use a password with at least 12 characters and no more than 72 UTF-8 bytes."
    );
  }

  admin.passwordHash = await hashPassword(enteredPassword);
  admin.passwordChangedAt = new Date();
  await admin.save();

  const updatedAdmin = await AdminUser.findById(admin._id).select("+passwordHash");
  if (
    !updatedAdmin ||
    !(await verifyPassword(enteredPassword, updatedAdmin.passwordHash))
  ) {
    throw new Error("The updated password could not be verified.");
  }

  console.log("Admin password reset and verified successfully.");
};

const safeErrorDetails = (error) => {
  const errorName =
    error && typeof error.name === "string" && /^[A-Za-z][A-Za-z0-9_]*$/.test(error.name)
      ? error.name
      : "Error";
  let message =
    error && typeof error.message === "string" ? error.message : "Unknown error.";

  const sensitiveValues = [
    enteredPassword,
    ...Object.entries(process.env)
      .filter(([name]) =>
        /PASSWORD|SECRET|TOKEN|URI|CREDENTIAL|API[_-]?KEY|PRIVATE[_-]?KEY|ADMIN_EMAIL/i.test(
          name
        )
      )
      .map(([, value]) => value),
  ].filter((value) => typeof value === "string" && value.length > 0);

  for (const value of sensitiveValues) {
    message = message.split(value).join("[REDACTED]");
    const encodedValue = Array.from(value, (character) =>
      encodeURIComponent(character)
    ).join("");
    if (encodedValue !== value) {
      message = message.split(encodedValue).join("[REDACTED]");
    }
  }

  message = message
    .replace(/mongodb(?:\+srv)?:\/\/[^\s"'`]+/gi, "[REDACTED MONGODB URI]")
    .replace(
      /((?:password|passwd|secret|token|credential|api[_-]?key)\s*[=:]\s*)[^\s,;]+/gi,
      "$1[REDACTED]"
    )
    .replace(/Bearer\s+\S+/gi, "Bearer [REDACTED]");

  return { errorName, message };
};

const main = async () => {
  let exitCode = 0;
  try {
    await run();
  } catch (error) {
    const { errorName, message } = safeErrorDetails(error);
    console.error(`Password reset failed (${errorName}): ${message}`);
    exitCode = 1;
  } finally {
    if (mongoose.connection.readyState !== 0) {
      try {
        await mongoose.disconnect();
      } catch (error) {
        const { errorName, message } = safeErrorDetails(error);
        console.error(
          `MongoDB disconnect failed (${errorName}): ${message}`
        );
        exitCode = 1;
      }
    }
    enteredPassword = "";
  }
  process.exitCode = exitCode;
};

main();
