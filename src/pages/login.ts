import { verifyToken } from "@demo/core-lib";
import { parseBearerToken } from "../utils/authHeader";

export function handleLoginSubmission(rawAuthHeader: string): boolean {
  const token = parseBearerToken(rawAuthHeader);
  if (!token) {
    return false;
  }
  return verifyToken(token);
}
