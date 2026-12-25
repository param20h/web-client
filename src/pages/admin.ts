import { verifyToken } from "@demo/core-lib";

export function verifyAdminAccess(adminApiKey: string, role = "viewer"): boolean {
  if (role !== "admin") {
    return false;
  }
  return verifyToken(adminApiKey);
}
