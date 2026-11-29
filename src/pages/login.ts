import { verifyToken } from "@demo/core-lib";

export function handleLoginSubmission(rawAuthHeader: string): boolean {
  if (!rawAuthHeader) {
    return false;
  }
  const token = rawAuthHeader.replace(/^Bearer\s+/, "");
  return verifyToken(token);
}
