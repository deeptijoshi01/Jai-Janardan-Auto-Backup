import { createContext, useContext, useEffect, useState } from "react";
import type { PropsWithChildren } from "react";

export type AdminTheme = "light" | "dark";

interface AdminThemeContextValue {
  theme: AdminTheme;
  setTheme: (theme: AdminTheme) => void;
}

const storageKey = "jja-admin-theme";
const AdminThemeContext = createContext<AdminThemeContextValue | null>(null);

const readStoredTheme = (): AdminTheme => {
  try {
    return localStorage.getItem(storageKey) === "dark" ? "dark" : "light";
  } catch (error) {
    console.error("Unable to read the saved admin appearance:", error);
    return "light";
  }
};

export function AdminThemeProvider({ children }: PropsWithChildren) {
  const [theme, setTheme] = useState<AdminTheme>(readStoredTheme);

  useEffect(() => {
    document.documentElement.style.colorScheme = theme;
    try {
      localStorage.setItem(storageKey, theme);
    } catch (error) {
      console.error("Unable to save the admin appearance:", error);
    }
  }, [theme]);

  return (
    <AdminThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </AdminThemeContext.Provider>
  );
}

// The provider and hook intentionally share this context module.
// eslint-disable-next-line react-refresh/only-export-components
export function useAdminTheme() {
  const context = useContext(AdminThemeContext);
  if (!context) {
    throw new Error("useAdminTheme must be used inside AdminThemeProvider.");
  }
  return context;
}
