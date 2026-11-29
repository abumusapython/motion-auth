export const SESSION_KEY = "motion-auth-session";
export const REMEMBER_KEY = "motion-auth-remember";
export const FEEDBACK_KEY = "motion-auth-feedback";

export interface AuthSession {
  userId: string;
  email: string;
  expiresAt: number;
}

const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000;

export function createSession(
  userId: string,
  email: string,
  remember: boolean,
): void {
  const session: AuthSession = {
    userId,
    email,
    expiresAt: remember ? Date.now() + THIRTY_DAYS : 0,
  };

  const serialized = JSON.stringify(session);

  if (remember) {
    localStorage.setItem(SESSION_KEY, serialized);
    localStorage.setItem(REMEMBER_KEY, "true");
    sessionStorage.removeItem(SESSION_KEY);
  } else {
    sessionStorage.setItem(SESSION_KEY, serialized);
    localStorage.removeItem(SESSION_KEY);
    localStorage.removeItem(REMEMBER_KEY);
  }
}

export function getSession(): AuthSession | null {
  const serialized =
    localStorage.getItem(SESSION_KEY) ?? sessionStorage.getItem(SESSION_KEY);

  if (!serialized) return null;

  try {
    const session = JSON.parse(serialized) as AuthSession;

    if (
      !session.userId ||
      !session.email ||
      (session.expiresAt !== 0 && session.expiresAt < Date.now())
    ) {
      clearSession();
      return null;
    }

    return session;
  } catch {
    clearSession();
    return null;
  }
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(REMEMBER_KEY);
}

export function getRememberedEmail(): string {
  return localStorage.getItem("motion-auth-email") ?? "";
}

export function rememberEmail(email: string, remember: boolean): void {
  if (remember) {
    localStorage.setItem("motion-auth-email", email);
  } else {
    localStorage.removeItem("motion-auth-email");
  }
}
