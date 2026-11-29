"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";

import {
  authenticate,
  initializeAccount,
  FEEDBACK_KEY,
  REMEMBER_KEY,
} from "@/lib/auth";

import { getRememberedEmail } from "@/lib/session";
import LoginMascot, { RobotMood } from "@/components/auth/login-mascot";

type VerificationStatus = "checking" | "success" | "failed";
type ActiveField = "email" | "password" | null;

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

function EyeIcon({ visible }: { visible: boolean }) {
  return visible ? (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 3l18 18" />
      <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
      <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c5.5 0 9 7 9 7a15.5 15.5 0 0 1-3.1 3.9" />
      <path d="M6.2 6.2C3.8 7.8 3 12 3 12s3.5 7 9 7a9.8 9.8 0 0 0 3.1-.5" />
    </svg>
  ) : (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function VerificationScreen({ status }: { status: VerificationStatus }) {
  const steps = [
    "Checking credentials",
    "Matching identity",
    "Creating secure session",
  ];

  const robotMood: RobotMood =
    status === "checking"
      ? "loading"
      : status === "success"
        ? "success"
        : "error";

  return (
    <motion.div
      className="verification-screen"
      initial={{ opacity: 0, scale: 0.94, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: -15 }}
      transition={{ duration: 0.5 }}
    >
      <div className="verification-visual">
        <motion.div
          className="verification-ring ring-one"
          animate={{ rotate: 360 }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        <motion.div
          className="verification-ring ring-two"
          animate={{ rotate: -360 }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        <motion.div
          className="verification-core"
          animate={{
            scale: status === "checking" ? [1, 1.08, 1] : 1,
          }}
          transition={{
            duration: 1.8,
            repeat: status === "checking" ? Infinity : 0,
          }}
        >
          {status === "success" ? (
            <motion.svg viewBox="0 0 24 24" width="34" height="34">
              <motion.path
                d="M5 12.5L10 17L19 7"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6 }}
              />
            </motion.svg>
          ) : status === "failed" ? (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.2, 1] }}
              style={{ fontSize: 34 }}
            >
              !
            </motion.span>
          ) : (
            <motion.span
              style={{
                width: 28,
                height: 28,
                border: "2px solid rgba(196,181,253,0.25)",
                borderTopColor: "#c4b5fd",
                borderRadius: "50%",
                display: "block",
              }}
              animate={{ rotate: 360 }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          )}
        </motion.div>
      </div>

      <LoginMascot mood={robotMood} />

      <p className="verification-kicker">
        {status === "checking"
          ? "SECURITY CHECK IN PROGRESS"
          : status === "success"
            ? "IDENTITY VERIFIED"
            : "VERIFICATION FAILED"}
      </p>

      <h1>
        {status === "checking"
          ? "Verifying your identity"
          : status === "success"
            ? "Welcome back"
            : "Verification unsuccessful"}
      </h1>

      <p className="verification-description">
        {status === "checking"
          ? "Please wait while we check your credentials."
          : status === "success"
            ? "Your secure session is ready. Taking you to your workspace."
            : "Your email or password does not match. Please try again."}
      </p>

      <div className="verification-steps">
        {steps.map((step, index) => (
          <motion.div
            className="verification-step"
            key={step}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.3 }}
          >
            <span
              className="step-indicator"
              style={{
                background:
                  status === "failed"
                    ? "#fb7185"
                    : status === "success" || index === 0
                      ? "#4adea3"
                      : "#a78bfa",
              }}
            />
            <span>{step}</span>
          </motion.div>
        ))}
      </div>

      <div className="verification-progress">
        <motion.div
          className="verification-progress-fill"
          initial={{ width: "0%" }}
          animate={{
            width: status === "checking" ? "75%" : "100%",
          }}
          transition={{
            duration: 2.2,
            ease: "easeInOut",
          }}
        />
      </div>
    </motion.div>
  );
}

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [activeField, setActiveField] = useState<ActiveField>(null);
  const [robotMood, setRobotMood] = useState<RobotMood>("idle");

  const [feedback, setFeedback] = useState("");
  const [feedbackType, setFeedbackType] = useState<"success" | "error">(
    "error",
  );

  const [loading, setLoading] = useState(false);
  const [verification, setVerification] = useState(false);

  const [verificationStatus, setVerificationStatus] =
    useState<VerificationStatus>("checking");

  useEffect(() => {
    let active = true;

    async function prepare() {
      try {
        await initializeAccount();

        const rememberedEmail = getRememberedEmail();
        const message = sessionStorage.getItem(FEEDBACK_KEY);

        const rememberPreference =
          localStorage.getItem(REMEMBER_KEY) === "true";

        if (!active) return;

        if (rememberedEmail) {
          setEmail(rememberedEmail);
        }

        setRemember(rememberPreference);

        if (message) {
          setFeedback(message);

          setFeedbackType(
            message.toLowerCase().includes("account") ? "success" : "error",
          );

          sessionStorage.removeItem(FEEDBACK_KEY);
        }
      } catch (error) {
        console.error("Login initialization failed:", error);

        if (active) {
          setFeedback("Unable to initialize local authentication.");
          setFeedbackType("error");
        }
      }
    }

    void prepare();

    return () => {
      active = false;
    };
  }, []);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (loading || verification) return;

    setLoading(true);
    setFeedback("");
    setRobotMood("loading");
    setVerification(true);
    setVerificationStatus("checking");

    let result: Awaited<ReturnType<typeof authenticate>>;

    try {
      await initializeAccount();
      result = await authenticate(email.trim(), password, remember);
    } catch (error) {
      console.error("Login request failed:", error);

      result = {
        success: false,
        message: "Something went wrong. Please try again.",
      };
    }

    await new Promise((resolve) => setTimeout(resolve, 2300));

    if (!result.success || !result.user) {
      setVerificationStatus("failed");
      setRobotMood("error");

      await new Promise((resolve) => setTimeout(resolve, 1300));

      setVerification(false);
      setLoading(false);
      setPassword("");
      setShowPassword(false);
      setActiveField(null);
      setFeedback(result.message);
      setFeedbackType("error");

      return;
    }

    setVerificationStatus("success");
    setRobotMood("success");

    await new Promise((resolve) => setTimeout(resolve, 1100));

    router.replace("/home");
  }

  function handleEmailChange(value: string) {
    setEmail(value);

    if (robotMood === "error") {
      setRobotMood("idle");
    }

    if (feedback) {
      setFeedback("");
    }
  }

  function handlePasswordChange(value: string) {
    setPassword(value);

    if (robotMood === "error") {
      setRobotMood("idle");
    }

    if (feedback) {
      setFeedback("");
    }
  }

  return (
    <main className="auth-shell">
      <AmbientBackground />

      <AnimatePresence mode="wait">
        {verification ? (
          <VerificationScreen key="verification" status={verificationStatus} />
        ) : (
          <motion.div
            key="login"
            className="auth-layout"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{
              duration: 0.55,
              ease: "easeOut",
            }}
          >
            <BrandHeader />

            <div className="login-content">
              <motion.section
                className="login-intro"
                initial={{ opacity: 0, x: -35 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.7,
                  delay: 0.15,
                }}
              >
                <div className="robot-intro-wrap">
                  <LoginMascot
                    mood={robotMood}
                    emailFocused={activeField === "email"}
                    passwordFocused={activeField === "password"}
                    passwordVisible={showPassword}
                  />
                </div>

                <div className="eyebrow">
                  <span className="status-dot" />
                  YOUR PERSONAL SECURITY SPACE
                </div>

                <h1>
                  Welcome
                  <br />
                  <span>back.</span>
                </h1>

                <p className="intro-description">
                  A smarter and more secure way to access your digital
                  workspace. Your security starts here.
                </p>

                <div className="intro-decoration">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>

                <div className="floating-note">
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  >
                    <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  Your privacy. Our priority.
                </div>
              </motion.section>

              <motion.section
                className="login-card"
                initial={{
                  opacity: 0,
                  y: 25,
                  scale: 0.97,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                transition={{
                  duration: 0.65,
                  delay: 0.25,
                }}
              >
                <div className="card-light" />

                <div className="card-header">
                  <div>
                    <span className="card-overline">WELCOME BACK</span>
                    <h2>Sign in</h2>
                  </div>

                  <div className="card-lock">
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
                  </div>
                </div>

                <p className="card-description">
                  Enter your credentials to access your secure workspace.
                </p>

                <form className="login-form" onSubmit={handleLogin}>
                  <div className="form-group">
                    <label htmlFor="email">EMAIL ADDRESS</label>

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
                        id="email"
                        type="email"
                        inputMode="email"
                        autoComplete="username"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(event) =>
                          handleEmailChange(event.target.value)
                        }
                        onFocus={() => setActiveField("email")}
                        onBlur={() => setActiveField(null)}
                        required
                      />

                      <span className="input-focus-line" />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="password">PASSWORD</label>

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
                        id="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(event) =>
                          handlePasswordChange(event.target.value)
                        }
                        onFocus={() => setActiveField("password")}
                        onBlur={() => setActiveField(null)}
                        required
                      />

                      <button
                        className="password-toggle"
                        type="button"
                        onClick={() => setShowPassword((previous) => !previous)}
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                        aria-pressed={showPassword}
                        title={showPassword ? "Hide password" : "Show password"}
                      >
                        <EyeIcon visible={showPassword} />
                      </button>

                      <span className="input-focus-line" />
                    </div>
                  </div>

                  <div className="form-options">
                    <label className="remember-option">
                      <input
                        type="checkbox"
                        checked={remember}
                        onChange={(event) => setRemember(event.target.checked)}
                      />

                      <span className="custom-checkbox">
                        <span className="checkbox-tick" />
                      </span>

                      <span>Remember Me</span>
                    </label>
                  </div>

                  <AnimatePresence>
                    {feedback && (
                      <motion.p
                        className={`auth-feedback ${
                          feedbackType === "success" ? "success" : ""
                        }`}
                        role={feedbackType === "success" ? "status" : "alert"}
                        initial={{
                          opacity: 0,
                          y: -8,
                          height: 0,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                          height: "auto",
                        }}
                        exit={{
                          opacity: 0,
                          y: -8,
                          height: 0,
                        }}
                        transition={{ duration: 0.25 }}
                      >
                        {feedback}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  <motion.button
                    className="login-button"
                    type="submit"
                    disabled={loading}
                    whileHover={!loading ? { y: -2 } : undefined}
                    whileTap={!loading ? { scale: 0.98 } : undefined}
                  >
                    <span className="button-shine" />

                    <span className="button-content">
                      {loading ? (
                        <>
                          <span className="spinner" />
                          Verifying...
                        </>
                      ) : (
                        <>
                          Sign in
                          <span>→</span>
                        </>
                      )}
                    </span>
                  </motion.button>
                </form>

                <div className="register-link">
                  Don&apos;t have an account?
                  <Link href="/register">Create account</Link>
                </div>

                <div className="card-footer">
                  <span className="footer-line" />
                  SECURE ACCESS
                  <span className="footer-line" />
                </div>
              </motion.section>
            </div>

            <footer className="page-footer">
              <span>© 2026 MOTION AUTH</span>

              <span className="footer-security">
                <span className="status-dot" />
                Protected by Motion Auth Security
              </span>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
