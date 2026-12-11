export function optimizeCloudinaryImageUrl(
  url: string,
  width: number
): string {
  if (!url || !Number.isFinite(width) || width < 1) return url;

  const cloudinaryUrl =
    /^(https?:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)([^?#]*)([?#].*)?$/i;
  const match = url.match(cloudinaryUrl);
  if (!match) return url;

  const [, uploadPath, assetPath, suffix = ""] = match;
  if (assetPath.split("/").some((segment) => segment.startsWith("s--"))) {
    return url;
  }

  const transformations = `f_auto,q_auto:best,w_${Math.round(width)},c_limit`;
  return `${uploadPath}${transformations}/${assetPath}${suffix}`;
}
