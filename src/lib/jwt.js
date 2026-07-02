
const TOKEN_KEY = "blog_app_token";

function base64UrlEncode(obj) {
  const json = JSON.stringify(obj);
  const b64 =
    typeof window === "undefined"
      ? Buffer.from(json).toString("base64")
      : window.btoa(unescape(encodeURIComponent(json)));
  return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64UrlDecode(str) {
  const b64 = str.replace(/-/g, "+").replace(/_/g, "/");
  const json =
    typeof window === "undefined"
      ? Buffer.from(b64, "base64").toString("utf8")
      : decodeURIComponent(escape(window.atob(b64)));
  return JSON.parse(json);
}

// Creates a fake JWT (header.payload.signature) with a 24h expiry.
export function createToken(user) {
  const header = { alg: "HS256", typ: "JWT" };
  const now = Math.floor(Date.now() / 1000);
  const payload = {
    sub: user.id,
    name: user.name,
    email: user.email,
    username: user.username,
    iat: now,
    exp: now + 60 * 60 * 24, // 24 hours
  };
  const signature = "mock-signature";
  return `${base64UrlEncode(header)}.${base64UrlEncode(payload)}.${signature}`;
}

export function decodeToken(token) {
  try {
    const [, payload] = token.split(".");
    if (!payload) return null;
    return base64UrlDecode(payload);
  } catch {
    return null;
  }
}

export function isTokenExpired(token) {
  const payload = decodeToken(token);
  if (!payload || !payload.exp) return true;
  return payload.exp * 1000 < Date.now();
}

export function saveToken(token) {
  if (typeof window !== "undefined") {
    localStorage.setItem(TOKEN_KEY, token);
  }
}

export function getToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function clearToken() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(TOKEN_KEY);
  }
}
