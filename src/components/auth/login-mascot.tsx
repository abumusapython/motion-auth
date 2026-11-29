"use client";

import { motion } from "motion/react";

export type RobotMood = "idle" | "loading" | "success" | "error";

type LoginMascotProps = {
  mood?: RobotMood;
  emailFocused?: boolean;
  passwordFocused?: boolean;
  passwordVisible?: boolean;
  caption?: string;
};

export default function LoginMascot({
  mood = "idle",
  emailFocused = false,
  passwordFocused = false,
  passwordVisible = false,
  caption,
}: LoginMascotProps) {
  const coveringEyes = passwordFocused && !passwordVisible;

  const bodyAnimation = {
    idle: {
      y: [0, -5, 0],
      rotate: [0, 1, 0, -1, 0],
    },
    loading: {
      rotate: [0, -5, 5, -5, 0],
      y: [0, -3, 0],
    },
    success: {
      y: [0, -17, 0, -10, 0],
      rotate: [0, -8, 8, 0],
    },
    error: {
      x: [0, -7, 7, -5, 5, 0],
      rotate: [0, -4, 4, -2, 2, 0],
    },
  };

  const currentCaption =
    caption ??
    (coveringEyes
      ? "I won't peek! 🙈"
      : mood === "loading"
        ? "Checking your credentials..."
        : mood === "success"
          ? "You're all set! ✨"
          : mood === "error"
            ? "Oops! Let's try again."
            : "Your friendly security buddy");

  return (
    <div className={`robot-stage robot-${mood}`}>
      <motion.div
        className="robot-aura"
        animate={{
          scale: mood === "success" ? [1, 1.2, 1] : [1, 1.06, 1],
          opacity: mood === "success" ? [0.35, 0.7, 0.35] : [0.25, 0.4, 0.25],
        }}
        transition={{ duration: 2.5, repeat: Infinity }}
      />

      <motion.div
        className="robot-orbit orbit-a"
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        className="robot-orbit orbit-b"
        animate={{ rotate: -360 }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        className="robot-character"
        animate={bodyAnimation[mood]}
        transition={{
          duration: mood === "success" ? 0.75 : mood === "error" ? 0.5 : 3,
          repeat: mood === "idle" || mood === "loading" ? Infinity : 0,
          ease: "easeInOut",
        }}
      >
        <div className="robot-antenna">
          <span className="robot-antenna-stem" />
          <motion.span
            className="robot-antenna-light"
            animate={{
              scale: [1, 1.35, 1],
              opacity: [0.7, 1, 0.7],
            }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>

        <div className="robot-ear robot-ear-left" />
        <div className="robot-ear robot-ear-right" />

        <div className="robot-head">
          <div className="robot-head-shine" />

          <div className="robot-face">
            <div className="robot-eyes">
              {[0, 1].map((eye) => (
                <motion.span
                  key={eye}
                  className="robot-eye"
                  animate={{
                    scaleY: mood === "success" ? [1, 0.15, 1] : [1, 1, 1],
                  }}
                  transition={{
                    duration: 0.45,
                    repeat: mood === "success" ? 2 : 0,
                    delay: eye * 0.08,
                  }}
                >
                  <motion.span
                    className="robot-pupil"
                    animate={{
                      x: emailFocused ? 4 : mood === "error" ? -2 : 0,
                      y: mood === "loading" ? 2 : 0,
                    }}
                    transition={{ duration: 0.25 }}
                  />
                </motion.span>
              ))}
            </div>

            <motion.div
              className="robot-mouth"
              animate={{
                width: mood === "success" ? 28 : mood === "error" ? 13 : 19,
                height: mood === "success" ? 9 : mood === "error" ? 5 : 6,
                borderRadius: mood === "error" ? "3px" : "0 0 20px 20px",
              }}
              transition={{ duration: 0.25 }}
            />

            <motion.div
              className="robot-hand robot-hand-left"
              animate={{
                y: coveringEyes ? -12 : 34,
                x: coveringEyes ? 9 : 0,
                rotate: coveringEyes ? 8 : -18,
                opacity: coveringEyes ? 1 : 0,
              }}
              transition={{ type: "spring", stiffness: 180, damping: 16 }}
            />

            <motion.div
              className="robot-hand robot-hand-right"
              animate={{
                y: coveringEyes ? -12 : 34,
                x: coveringEyes ? -9 : 0,
                rotate: coveringEyes ? -8 : 18,
                opacity: coveringEyes ? 1 : 0,
              }}
              transition={{ type: "spring", stiffness: 180, damping: 16 }}
            />
          </div>
        </div>

        <div className="robot-neck" />

        <div className="robot-body">
          <div className="robot-body-panel">
            <motion.span
              className="robot-core"
              animate={{
                scale: mood === "loading" ? [1, 1.35, 1] : [1, 1.08, 1],
                opacity: [0.65, 1, 0.65],
              }}
              transition={{
                duration: mood === "loading" ? 0.7 : 2,
                repeat: Infinity,
              }}
            />
            <span className="robot-core-line" />
          </div>

          <span className="robot-body-light light-left" />
          <span className="robot-body-light light-right" />
        </div>
      </motion.div>

      <motion.div
        className="robot-shadow"
        animate={{
          scale: mood === "success" ? [1, 0.7, 1] : [1, 0.94, 1],
          opacity: mood === "success" ? [0.3, 0.15, 0.3] : [0.25, 0.18, 0.25],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      />

      <motion.div
        className="robot-caption"
        key={currentCaption}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {currentCaption}
      </motion.div>
    </div>
  );
}
