// The cookie is signed (not encrypted) and httpOnly; it carries the backend API token.
// Edge-compatible (Web Crypto) so the same code runs in middleware and server actions.

export const SESSION_COOKIE = "diyo_admin_session";
export const SESSION_MAX_AGE = 60 * 60 * 8; // 8 hours

const encoder = new TextEncoder();

const toBase64Url = (bytes: Uint8Array) =>
  btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

const fromBase64Url = (value: string) => {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(value.length / 4) * 4, "=");
  return Uint8Array.from(atob(base64), (char) => char.charCodeAt(0));
};

async function hmacKey() {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error("SESSION_SECRET is missing or too short (use 32+ characters).");
  }
  return crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, [
    "sign",
    "verify",
  ]);
}

export async function createSession(email: string, token: string) {
  const payload = toBase64Url(
    encoder.encode(JSON.stringify({ email, token, exp: Math.floor(Date.now() / 1000) + SESSION_MAX_AGE })),
  );
  const signature = await crypto.subtle.sign("HMAC", await hmacKey(), encoder.encode(payload));
  return `${payload}.${toBase64Url(new Uint8Array(signature))}`;
}

/** Returns the signed-in email, or null for a missing, forged or expired cookie. */
export async function verifySession(token: string | undefined): Promise<{ email: string; token: string } | null> {
  if (!token) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;
  try {
    const valid = await crypto.subtle.verify(
      "HMAC",
      await hmacKey(),
      fromBase64Url(signature),
      encoder.encode(payload),
    );
    if (!valid) return null;
    const data = JSON.parse(new TextDecoder().decode(fromBase64Url(payload))) as { email: string; token?: string; exp: number };
    return data.token && data.exp > Math.floor(Date.now() / 1000) ? { email: data.email, token: data.token } : null;
  } catch {
    return null;
  }
}
