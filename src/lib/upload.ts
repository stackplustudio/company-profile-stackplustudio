import { imageSize } from "image-size";

export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;
const TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

export function inspectUpload(bytes: Uint8Array, contentType: string) {
  const extension = TYPES[contentType];
  if (!extension) throw new Error("Only JPG, PNG or WebP images are allowed.");
  if (!bytes.length || bytes.length > MAX_UPLOAD_BYTES) throw new Error("Image must be between 1 byte and 4 MB.");
  let result;
  try { result = imageSize(bytes); } catch { throw new Error("File is not a valid image."); }
  if (result.type !== extension) throw new Error("Image contents do not match the file type.");
  const { width, height } = result;
  if (!width || !height || width <= height) throw new Error("Image must be landscape (wider than tall).");
  if (width > 8192 || height > 8192 || width * height > 32_000_000) throw new Error("Image dimensions are too large. Maximum 8192 pixels per side and 32 megapixels.");
  return { width, height, extension };
}
