import { verifyToken } from "@demo/core-lib";

export function verifyAdminAccess(adminApiKey: string): boolean {
  return verifyToken(adminApiKey);
}
