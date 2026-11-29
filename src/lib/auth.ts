import { addUser, getUserByEmail, type UserAccount } from "./database";
import { generateSalt, hashPassword, verifyPassword } from "./crypto";

import {
  clearSession,
  createSession,
  rememberEmail,
  SESSION_KEY,
  REMEMBER_KEY,
  FEEDBACK_KEY,
} from "./session";

export { SESSION_KEY, REMEMBER_KEY, FEEDBACK_KEY, clearSession };

export interface AuthResult {
  success: boolean;
  message: string;
  user?: {
    id: string;
    name: string;
    email: string;
  };
}

export async function initializeAccount(): Promise<void> {
  if (typeof window === "undefined") return;
  const database = await import("./database");
  await database.getDatabase();
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function validatePassword(password: string): boolean {
  return password.length >= 8;
}

export async function registerAccount(
  name: string,
  email: string,
  password: string,
): Promise<AuthResult> {
  const cleanName = name.trim();
  const cleanEmail = email.toLowerCase().trim();

  if (cleanName.length < 2) {
    return {
      success: false,
      message: "Please enter your full name.",
    };
  }

  if (!validateEmail(cleanEmail)) {
    return {
      success: false,
      message: "Please enter a valid email address.",
    };
  }

  if (!validatePassword(password)) {
    return {
      success: false,
      message: "Password must contain at least 8 characters.",
    };
  }

  try {
    await initializeAccount();

    const existingUser = await getUserByEmail(cleanEmail);

    if (existingUser) {
      return {
        success: false,
        message: "An account with this email already exists.",
      };
    }

    const salt = generateSalt();
    const passwordHash = await hashPassword(password, salt);

    const user: UserAccount = {
      id: crypto.randomUUID(),
      name: cleanName,
      email: cleanEmail,
      passwordHash,
      salt,
      createdAt: Date.now(),
    };

    await addUser(user);

    return {
      success: true,
      message: "Your account has been created successfully.",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    };
  } catch (error) {
    console.error("Registration failed — actual error:", error);

    return {
      success: false,
      message: "Registration failed. Please try again.",
    };
  }
}

export async function authenticate(
  email: string,
  password: string,
  remember = false,
): Promise<AuthResult> {
  const cleanEmail = email.toLowerCase().trim();

  if (!validateEmail(cleanEmail) || !password) {
    return {
      success: false,
      message: "Please enter a valid email and password.",
    };
  }

  try {
    await initializeAccount();

    const user = await getUserByEmail(cleanEmail);

    if (!user) {
      return {
        success: false,
        message: "Incorrect email or password.",
      };
    }

    const isValid = await verifyPassword(
      password,
      user.salt,
      user.passwordHash,
    );

    if (!isValid) {
      return {
        success: false,
        message: "Incorrect email or password.",
      };
    }

    createSession(user.id, user.email, remember);
    rememberEmail(user.email, remember);

    return {
      success: true,
      message: "Login successful!",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    };
  } catch (error) {
    console.error("Login failed — actual error:", error);

    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}
