"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { getUserById, type UserAccount } from "@/lib/database";
import { clearSession, getSession } from "@/lib/session";
import LoginMascot from "@/components/auth/login-mascot";

function AmbientBackground() {
  return (
    <div className="ambient-background">
      <div className="ambient-grid" />
      <div className="ambient-orb orb-one" />
      <div className="ambient-orb orb-two" />
      <div className="ambient-noise" />
      <div className="ambient-vignette" />
    </div>
  );
}

function BrandHeader() {
  return (
    <div className="brand-header">
      <div className="brand-mark">
        <span />
        <span />
        <span />
        <span />
      </div>
      <span className="brand-name">MOTION AUTH</span>
    </div>
  );
}

function ShieldIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </svg>
  );
}

function LogoutIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="19"
      height="19"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M10 17l5-5-5-5" />
      <path d="M15 12H3" />
      <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
    </svg>
  );
}

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

function formatDate(value: UserAccount["createdAt"]) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Not available";
  }

  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export default function HomePage() {
  const router = useRouter();

  const [user, setUser] = useState<UserAccount | null>(null);
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadUser() {
      const session = getSession();

      if (!session) {
        router.replace("/");
        return;
      }

      try {
        const storedUser = await getUserById(session.userId);

        if (!storedUser) {
          clearSession();
          router.replace("/");
          return;
        }

        if (active) {
          setUser(storedUser);
          setLoading(false);
        }
      } catch (error) {
        console.error("Unable to load account:", error);
        clearSession();
        router.replace("/");
      }
    }

    void loadUser();

    return () => {
      active = false;
    };
  }, [router]);

  function handleLogout() {
    if (loggingOut) return;
    setShowLogoutConfirm(true);
  }

  function cancelLogout() {
    if (loggingOut) return;
    setShowLogoutConfirm(false);
  }

  function confirmLogout() {
    if (loggingOut) return;

    setLoggingOut(true);

    window.setTimeout(() => {
      clearSession();
      router.replace("/");
    }, 1200);
  }

  if (loading || !user) {
    return (
      <main className="auth-shell">
        <AmbientBackground />

        <motion.div
          className="ma-dashboard-loading"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <LoginMascot mood="loading" />
          <p>Preparing your workspace...</p>

          <div className="ma-loading-track">
            <motion.span
              animate={{ x: ["-100%", "100%"] }}
              transition={{
                duration: 1.3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </div>
        </motion.div>
      </main>
    );
  }

  const initials = getInitials(user.name) || "U";

  return (
    <main className="auth-shell ma-dashboard-shell">
      <AmbientBackground />

      <motion.div
        className="ma-dashboard-layout"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
      >
        <BrandHeader />

        <div className="ma-dashboard-content">
          <motion.section
            className="ma-dashboard-intro"
            initial={{ opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.12 }}
          >
            <div className="ma-dashboard-robot">
              <LoginMascot mood="success" />
            </div>

            <div className="ma-dashboard-eyebrow">
              <span className="status-dot" />
              AUTHENTICATION SUCCESSFUL
            </div>

            <h1>
              Welcome to
              <br />
              your <span>workspace.</span>
            </h1>

            <p className="ma-dashboard-intro-text">
              Great to see you again. Your account is ready, your session is
              active, and your personal workspace is waiting for you.
            </p>

            <div className="ma-dashboard-security-note">
              <div className="ma-dashboard-security-icon">
                <ShieldIcon />
              </div>

              <div>
                <strong>Your account is protected</strong>
                <span>
                  Your local authentication session is active in this browser.
                </span>
              </div>
            </div>

            <div className="ma-dashboard-decoration">
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
          </motion.section>

          <motion.section
            className="ma-dashboard-card"
            initial={{ opacity: 0, y: 25, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.2 }}
          >
            <div className="ma-dashboard-card-glow" />

            <div className="ma-dashboard-card-header">
              <div>
                <span className="ma-dashboard-overline">YOUR ACCOUNT</span>
                <h2>Dashboard</h2>
              </div>

              <div className="ma-dashboard-live">
                <span />
                ACTIVE
              </div>
            </div>

            <div className="ma-profile-panel">
              <motion.div
                className="ma-profile-avatar"
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 180,
                  damping: 13,
                  delay: 0.35,
                }}
              >
                {initials}
                <span className="ma-avatar-status" />
              </motion.div>

              <div className="ma-profile-details">
                <span className="ma-profile-label">SIGNED IN AS</span>
                <h3>{user.name}</h3>
                <p>{user.email}</p>
              </div>
            </div>

            <div className="ma-dashboard-divider" />

            <div className="ma-dashboard-section-heading">
              <span>ACCOUNT INFORMATION</span>
              <span className="ma-info-count">03 DETAILS</span>
            </div>

            <div className="ma-account-details">
              <motion.div
                className="ma-account-detail"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <div className="ma-detail-icon">
                  <UserIcon />
                </div>

                <div className="ma-detail-copy">
                  <span>Account name</span>
                  <strong>{user.name}</strong>
                </div>

                <span className="ma-detail-check">✓</span>
              </motion.div>

              <motion.div
                className="ma-account-detail"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                <div className="ma-detail-icon">
                  <MailIcon />
                </div>

                <div className="ma-detail-copy">
                  <span>Email address</span>
                  <strong>{user.email}</strong>
                </div>

                <span className="ma-detail-check">✓</span>
              </motion.div>

              <motion.div
                className="ma-account-detail"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
              >
                <div className="ma-detail-icon">
                  <CalendarIcon />
                </div>

                <div className="ma-detail-copy">
                  <span>Account created</span>
                  <strong>{formatDate(user.createdAt)}</strong>
                </div>
              </motion.div>
            </div>

            <div className="ma-session-panel">
              <div className="ma-session-indicator">
                <ShieldIcon />
              </div>

              <div className="ma-session-copy">
                <strong>Secure session</strong>
                <span>Active on this browser</span>
              </div>

              <span className="ma-session-status">CONNECTED</span>
            </div>

            <motion.button
              className="ma-dashboard-logout"
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              whileHover={!loggingOut ? { y: -2 } : undefined}
              whileTap={!loggingOut ? { scale: 0.98 } : undefined}
            >
              <span>
                <LogoutIcon />
                Sign out
              </span>

              <span className="ma-logout-arrow">↗</span>
            </motion.button>

            <div className="ma-dashboard-card-footer">
              <span />
              MOTION AUTH SECURITY
              <span />
            </div>
          </motion.section>
        </div>

        <footer className="ma-dashboard-footer">
          <span>© 2026 MOTION AUTH</span>

          <span className="ma-dashboard-footer-right">
            <span className="status-dot" />
            YOUR WORKSPACE IS READY
          </span>
        </footer>
      </motion.div>

      <AnimatePresence>
        {showLogoutConfirm && (
          <motion.div
            className="ma-logout-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                cancelLogout();
              }
            }}
          >
            <motion.div
              className="ma-logout-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="logout-dialog-title"
              initial={{ opacity: 0, y: 30, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{
                type: "spring",
                stiffness: 240,
                damping: 22,
              }}
            >
              <div className="ma-logout-robot">
                <LoginMascot
                  mood={loggingOut ? "loading" : "idle"}
                  caption={
                    loggingOut
                      ? "Signing you out..."
                      : "I'll be here when you return! 🤖"
                  }
                />
              </div>

              <div className="ma-logout-dialog-copy">
                <span className="ma-logout-kicker">
                  {loggingOut ? "ENDING YOUR SESSION" : "BEFORE YOU GO"}
                </span>

                <h2 id="logout-dialog-title">
                  {loggingOut ? "See you soon!" : "Leaving so soon?"}
                </h2>

                <p>
                  {loggingOut
                    ? "Your session is being safely closed."
                    : "Are you sure you want to sign out of your workspace?"}
                </p>
              </div>

              <div className="ma-logout-actions">
                {!loggingOut && (
                  <motion.button
                    type="button"
                    className="ma-logout-cancel"
                    onClick={cancelLogout}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    Stay here
                  </motion.button>
                )}

                <motion.button
                  type="button"
                  className="ma-logout-confirm"
                  onClick={confirmLogout}
                  disabled={loggingOut}
                  whileHover={!loggingOut ? { y: -2 } : undefined}
                  whileTap={!loggingOut ? { scale: 0.97 } : undefined}
                >
                  {loggingOut ? (
                    <>
                      <span className="ma-logout-spinner" />
                      Signing out...
                    </>
                  ) : (
                    <>
                      <LogoutIcon />
                      Yes, sign out
                    </>
                  )}
                </motion.button>
              </div>

              <div className="ma-logout-dialog-footer">
                <ShieldIcon />
                Your session will be closed on this browser
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
