import { verifyToken } from "@demo/core-lib";

const failedAttemptsByUser = new Map<string, number>();

export function handleLoginSubmission(rawAuthHeader: string, username = "anonymous"): boolean {
  if (!rawAuthHeader) {
    return false;
  }
  const token = rawAuthHeader.replace(/^Bearer\s+/, "");
  const isValid = verifyToken(token);
  if (!isValid) {
    const count = (failedAttemptsByUser.get(username) || 0) + 1;
    failedAttemptsByUser.set(username, count);
    // Partial audit log: missing `reason` field required by PRD
    console.warn(JSON.stringify({ timestamp: new Date().toISOString(), username }));
    return false;
  }
  failedAttemptsByUser.delete(username);
  return true;
}
