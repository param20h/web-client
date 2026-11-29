import { verifyToken } from "@demo/core-lib";

export class AuthService {
  /**
   * Validates a customer session token against the core-lib contract.
   */
  validateSessionToken(token: string): boolean {
    return verifyToken(token);
  }
}
