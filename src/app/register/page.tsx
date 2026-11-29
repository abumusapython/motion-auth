"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { registerAccount, FEEDBACK_KEY } from "@/lib/auth";

function AmbientBackground() {
  return (
    <div className="ambient-background">
      <div className="ambient-grid" />

      <motion.div
        className="ambient-orb orb-one"
        animate={{
          x: [0, 35, 0],
          y: [0, 25, 0],
          scale: [1, 1.12, 1],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="ambient-orb orb-two"
        animate={{
          x: [0, -30, 0],
          y: [0, -25, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />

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

function EyeIcon({ visible }: { visible: boolean }) {
  return visible ? (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
      <path d="m3 3 18 18" />
    </svg>
  ) : (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister(event: { preventDefault: () => void }) {
    event.preventDefault();

    if (loading) return;

    setError("");

    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const result = await registerAccount(name, email, password);

      if (!result.success) {
        setError(result.message);
        setLoading(false);
        return;
      }

      sessionStorage.setItem(
        FEEDBACK_KEY,
        "Your account has been created. Please sign in.",
      );

      router.replace("/");
    } catch (registrationError) {
      console.error("Registration page error:", registrationError);
      setError("Unable to create your account. Please try again.");
      setLoading(false);
    }
  }

  return (
    <main className="auth-shell">
      <AmbientBackground />

      <motion.div
        className="register-layout"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
      >
        <BrandHeader />

        <motion.section
          className="register-card"
          initial={{ opacity: 0, y: 25, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.15 }}
        >
          <div className="card-light" />

          <div className="card-header">
            <div>
              <span className="card-overline">GET STARTED</span>
              <h2>Create your account</h2>
            </div>

            <motion.div
              className="card-lock"
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <svg
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
              >
                <rect x="4" y="10" width="16" height="11" rx="2" />
                <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                <path d="M12 14v3" />
              </svg>
            </motion.div>
          </div>

          <p className="card-description">
            Create your account and set up your secure workspace.
          </p>

          <form className="register-form" onSubmit={handleRegister}>
            <div className="form-group">
              <label htmlFor="register-name">FULL NAME</label>

              <div className="input-wrapper">
                <span className="input-icon">
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21a8 8 0 0 1 16 0" />
                  </svg>
                </span>

                <input
                  id="register-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  minLength={2}
                  required
                />

                <span className="input-focus-line" />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="register-email">EMAIL ADDRESS</label>

              <div className="input-wrapper">
                <span className="input-icon">
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                </span>

                <input
                  id="register-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />

                <span className="input-focus-line" />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="register-password">PASSWORD</label>

              <div className="input-wrapper">
                <span className="input-icon">
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  >
                    <rect x="4" y="10" width="16" height="11" rx="2" />
                    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>

                <input
                  id="register-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="At least 8 characters"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  minLength={8}
                  required
                />

                <button
                  className="password-toggle"
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  <EyeIcon visible={showPassword} />
                </button>

                <span className="input-focus-line" />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="register-confirm-password">
                CONFIRM PASSWORD
              </label>

              <div className="input-wrapper">
                <span className="input-icon">
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  >
                    <rect x="4" y="10" width="16" height="11" rx="2" />
                    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>

                <input
                  id="register-confirm-password"
                  type={showConfirmPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Enter your password again"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  minLength={8}
                  required
                />

                <button
                  className="password-toggle"
                  type="button"
                  onClick={() => setShowConfirmPassword((value) => !value)}
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                >
                  <EyeIcon visible={showConfirmPassword} />
                </button>

                <span className="input-focus-line" />
              </div>
            </div>

            <AnimatePresence>
              {error && (
                <motion.div
                  className="error-panel"
                  role="alert"
                  initial={{ opacity: 0, height: 0, y: -8 }}
                  animate={{ opacity: 1, height: "auto", y: 0 }}
                  exit={{ opacity: 0, height: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="error-character">
                    <div className="error-face">
                      <div className="face-eyes">
                        <i />
                        <i />
                      </div>
                      <div className="face-mouth" />
                    </div>
                    <span className="error-spark">!</span>
                  </div>

                  <div className="error-copy">
                    <strong>Registration issue</strong>
                    <span>{error}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              className="register-submit"
              type="submit"
              disabled={loading}
              whileHover={loading ? undefined : { y: -2, scale: 1.01 }}
              whileTap={loading ? undefined : { scale: 0.98 }}
            >
              <span className="button-shine" />
              <span className="button-content">
                {loading ? (
                  <>
                    <span className="spinner" />
                    Creating account...
                  </>
                ) : (
                  <>
                    Create account
                    <span>→</span>
                  </>
                )}
              </span>
            </motion.button>
          </form>

          <div className="register-link">
            Already have an account?
            <Link href="/">Sign in</Link>
          </div>

          <div className="card-footer">
            <span className="footer-line" />
            SECURE REGISTRATION
            <span className="footer-line" />
          </div>
        </motion.section>

        <footer className="page-footer">
          <span>© 2026 MOTION AUTH</span>

          <span className="footer-security">
            <span className="status-dot" />
            Protected by Motion Auth Security
          </span>
        </footer>
      </motion.div>
    </main>
  );
}
