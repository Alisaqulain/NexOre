/**
 * PasswordManager — client-side password storage & verification for the Guest Area.
 *
 * Passwords are stored as SHA-256 hashes in localStorage (never plain text).
 * Session persistence uses a separate auth flag so users stay logged in until logout.
 */

const STORAGE_KEYS = {
  passwordHash: "nexore_guest_password_hash",
  authenticated: "nexore_guest_authenticated",
} as const;

/** Default guest-area password — initialized on first visit if none exists. */
export const DEFAULT_PASSWORD = "Popina@0909";

/** Hash a password string using the Web Crypto API (SHA-256). */
async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

export const PasswordManager = {
  /** Ensure a password hash exists in storage; seed with default if missing. */
  async initialize(): Promise<void> {
    if (typeof window === "undefined") return;
    const existing = localStorage.getItem(STORAGE_KEYS.passwordHash);
    if (!existing) {
      const hash = await hashPassword(DEFAULT_PASSWORD);
      localStorage.setItem(STORAGE_KEYS.passwordHash, hash);
    }
  },

  /** Verify an entered password against the stored hash. */
  async verifyPassword(password: string): Promise<boolean> {
    if (typeof window === "undefined") return false;
    await this.initialize();
    const storedHash = localStorage.getItem(STORAGE_KEYS.passwordHash);
    if (!storedHash) return false;
    const inputHash = await hashPassword(password);
    return inputHash === storedHash;
  },

  /** Update the stored password hash after validation. */
  async setPassword(newPassword: string): Promise<void> {
    if (typeof window === "undefined") return;
    const hash = await hashPassword(newPassword);
    localStorage.setItem(STORAGE_KEYS.passwordHash, hash);
  },

  /** Reset stored password to the factory default. */
  async resetToDefault(): Promise<void> {
    await this.setPassword(DEFAULT_PASSWORD);
  },

  /** Check if the user has an active guest session. */
  isAuthenticated(): boolean {
    if (typeof window === "undefined") return false;
    return localStorage.getItem(STORAGE_KEYS.authenticated) === "true";
  },

  /** Persist an authenticated session. */
  setAuthenticated(value: boolean): void {
    if (typeof window === "undefined") return;
    if (value) {
      localStorage.setItem(STORAGE_KEYS.authenticated, "true");
    } else {
      localStorage.removeItem(STORAGE_KEYS.authenticated);
    }
  },

  /** Clear session — user must re-enter password to access protected content. */
  logout(): void {
    this.setAuthenticated(false);
  },
};
