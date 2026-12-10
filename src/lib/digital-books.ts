import { createHmac, timingSafeEqual } from "crypto";
import { existsSync } from "fs";
import path from "path";

export const PRIVATE_DIGITAL_PREFIX = "private:";

const BOOK_DIR = path.join(process.cwd(), "private", "digital-books");

export function isPrivateDigitalKey(value: string | null | undefined) {
  return Boolean(value?.startsWith(PRIVATE_DIGITAL_PREFIX));
}

export function privateDigitalFilename(value: string) {
  return value.slice(PRIVATE_DIGITAL_PREFIX.length).replace(/^[/\\]+/, "");
}

export function resolvePrivateDigitalPath(digitalUrl: string) {
  if (!isPrivateDigitalKey(digitalUrl)) return null;
  const filename = privateDigitalFilename(digitalUrl);
  if (!filename || filename.includes("..") || path.isAbsolute(filename)) {
    return null;
  }
  const full = path.join(BOOK_DIR, filename);
  if (!full.startsWith(BOOK_DIR)) return null;
  if (!existsSync(full)) return null;
  return full;
}

function downloadSecret() {
  return (
    process.env.DOWNLOAD_SIGNING_SECRET ||
    process.env.STRIPE_SECRET_KEY ||
    process.env.ADMIN_PASSWORD ||
    "dev-download-secret"
  );
}

export type DownloadTokenPayload = {
  orderId: string;
  productId: string;
  email: string;
  exp: number;
};

export function signDownloadToken(payload: DownloadTokenPayload) {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = createHmac("sha256", downloadSecret())
    .update(body)
    .digest("base64url");
  return `${body}.${sig}`;
}

export function verifyDownloadToken(token: string): DownloadTokenPayload | null {
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  const expected = createHmac("sha256", downloadSecret())
    .update(body)
    .digest("base64url");
  const left = Buffer.from(sig);
  const right = Buffer.from(expected);
  if (left.length !== right.length || !timingSafeEqual(left, right)) {
    return null;
  }
  try {
    const payload = JSON.parse(
      Buffer.from(body, "base64url").toString("utf8"),
    ) as DownloadTokenPayload;
    if (!payload.orderId || !payload.productId || !payload.email || !payload.exp) {
      return null;
    }
    if (Date.now() > payload.exp) return null;
    return {
      ...payload,
      email: payload.email.toLowerCase().trim(),
    };
  } catch {
    return null;
  }
}

export function downloadTokenTtlMs() {
  return 1000 * 60 * 60 * 12; // 12 hours
}
