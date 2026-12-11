import type { User as FirebaseUser } from "firebase/auth";
import type { User as DBUser, UserRole } from "../services/users.service";
export type { User as DBUser } from "../services/users.service";
export type { UserRole } from "../services/users.service";
export type UserAddress = import("../services/users.service").Address;

export interface AppUser extends DBUser {
  firebaseToken?: string;
}

export interface VerificationSendResult {
  sent: boolean;
  errorCode?: string;
}

/**
 * AUTH CONTEXT
 */
export interface AuthContextType {
  user: AppUser | null;
  firebaseUser: FirebaseUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;

  /**
   * Firebase login (SUPERADMIN INCLUDED)
   * This is the ONLY login used in system
   */
  login: (email: string, password: string) => Promise<void>;

  /**
   * Register user via Firebase + Mongo
   */
  register: (
    email: string,
    password: string,
    name: string,
    lastName: string,
    address?: UserAddress
  ) => Promise<VerificationSendResult>;

  logout: () => Promise<void>;

  forgotPassword: (email: string) => Promise<void>;
  resendVerificationEmail: () => Promise<VerificationSendResult>;
  refreshEmailVerification: () => Promise<boolean>;

  error: string | null;
  clearError: () => void;

  hasRole: (roles: UserRole[]) => boolean;

  isAdmin: boolean;
  isSuperAdmin: boolean;
  isEmployee: boolean;
}
