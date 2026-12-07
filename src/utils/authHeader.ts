/**
 * Extracts a single bearer token from an Authorization header value.
 * Returns null if the header is missing, uses another scheme, or contains whitespace in the token.
 */
export function parseBearerToken(rawHeader: string): string | null {
  if (typeof rawHeader !== "string") {
    return null;
  }
  const trimmed = rawHeader.trim();
  if (!trimmed) {
    return null;
  }
  const match = trimmed.match(/^bearer\s+(.+)$/i);
  if (!match) {
    return null;
  }
  const token = match[1].trim();
  if (!token || /\s/.test(token)) {
    return null;
  }
  return token;
}
