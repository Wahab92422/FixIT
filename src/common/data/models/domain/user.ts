/**
 * FixIT role-based user roles. API may return string; use these for type guards and UI.
 */
export type UserRole = 'customer' | 'provider' | 'admin';

/**
 * User account status lifecycle. API may return string; use for type guards and UI.
 */
export type UserStatus = 'active' | 'suspended' | 'pending' | 'inactive';

/**
 * Domain user. role/status are string for API compatibility; prefer UserRole/UserStatus where strict.
 */
export type User = {
  id: string;
  name: string;
  email: string;
  username: string;
  /** Use UserRole for strict checks; API returns string. */
  role: string;
  /** Use UserStatus for strict checks; API returns string. */
  status: string;
  isReset: boolean;
  createdAt: string;
  resetToken: string;
  resetTokenExpiry: string;
  lastLogin: boolean;

  accessToken: string;
  refreshToken: string;
};

/** Type guard: narrow string to UserRole. */
export function isUserRole(r: string): r is UserRole {
  return r === 'customer' || r === 'provider' || r === 'admin';
}

/** Type guard: narrow string to UserStatus. */
export function isUserStatus(s: string): s is UserStatus {
  return (
    s === 'active' || s === 'suspended' || s === 'pending' || s === 'inactive'
  );
}
