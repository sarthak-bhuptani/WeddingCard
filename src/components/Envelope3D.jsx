import { useState } from "react";
import { motion } from "framer-motion";
import { WEDDING_DATA } from "../data/weddingData";

export default function Envelope3D({ onOpen, onSkip }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleTriggerOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    onOpen();
  };

  return (
    <motion.section
      className="kankotri-env-stage"
      aria-label="Kankotri Wedding Envelope for Jeel and Dhruv"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        transition: { duration: 0.75, ease: "easeInOut" },
      }}
    >
      {onSkip && (
        <button
          type="button"
          className="env-skip-btn"
          onClick={(e) => {
            e.stopPropagation();
            onSkip();
          }}
        >
          Skip →
        </button>
      )}

      <motion.div
        className="kankotri-env-backdrop-text"
        animate={isOpening ? { opacity: 0, y: -12 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <p className="env-top-shloka">{WEDDING_DATA.shloka}</p>
        <p className="env-top-family">With Blessings • Bhuptani Family</p>
      </motion.div>

      <div className="kankotri-env-perspective">
        <motion.div
          className={`kankotri-env-wrap ${isOpening ? "is-opening" : ""}`}
          animate={
            isOpening
              ? { y: 55, scale: 1.03 }
              : { y: [0, -5, 0] }
          }
          transition={
            isOpening
              ? { duration: 1.2, ease: [0.22, 1, 0.36, 1] }
              : { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
          }
          role="button"
          tabIndex={0}
          aria-label="Tap the wax seal to open Jeel and Dhruv's Kankotri envelope"
          onClick={handleTriggerOpen}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleTriggerOpen();
            }
          }}
        >
          {/* Soft Table Shadow Beneath Envelope */}
          <motion.div
            className="env-table-shadow"
            animate={
              isOpening
                ? { scale: 1.15, opacity: 0.35 }
                : { scale: [1, 0.96, 1], opacity: [0.6, 0.48, 0.6] }
            }
            transition={
              isOpening
                ? { duration: 1.2 }
                : { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
            }
            aria-hidden="true"
          />

          {/* 1. Opened Flap Behind Everything (z-index: 0 when opening, 5 when closed) */}
          <motion.div
            className="env-top-flap-wrap"
            style={{ zIndex: isOpening ? 0 : 5 }}
            initial={{ rotateX: 0 }}
            animate={isOpening ? { rotateX: 175 } : { rotateX: 0 }}
            transition={{
              duration: 0.78,
              delay: isOpening ? 0.16 : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
            aria-hidden="true"
          >
            <div className="env-top-flap env-flap-outer" />
            <div className="env-top-flap env-flap-inner" />
          </motion.div>

          {/* 2. Envelope Back Plate + Rich Maroon Silk Inner Lining (z-index: 1) */}
          <div className="env-back-plate" aria-hidden="true">
            <div className="env-inner-lining" />
          </div>

          {/* 3. Sliding Kankotri Card (z-index: 2, cleanly between back-plate and front-pocket) */}
          <motion.div
            className="env-inner-card"
            initial={{ y: 10, scale: 0.94 }}
            animate={
              isOpening
                ? { y: -125, scale: 1.06 }
                : { y: 10, scale: 0.94 }
            }
            transition={{
              duration: 1.05,
              delay: isOpening ? 0.65 : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="env-card-border">
              <img
                src="/ganesha-crest.jpg"
                alt="Shree Ganesh"
                className="env-card-ganesh"
              />
              <p className="env-card-kicker">SHUBH VIVAH</p>
              <h1 className="env-card-names">
                {WEDDING_DATA.couple.bride} &amp; {WEDDING_DATA.couple.groom}
              </h1>
              <p className="env-card-date">
                24th January 2027 • {WEDDING_DATA.city}
              </p>
            </div>
          </motion.div>

          {/* 4. Front Envelope Pocket (z-index: 4, always in front of card bottom) */}
          <div className="env-front-pocket" aria-hidden="true">
            <div className="env-fold-left" />
            <div className="env-fold-right" />
            <div className="env-fold-bottom" />
          </div>

          {/* 5. Crimson & Gold Wax Seal (J ♥ D) Always On Top (z-index: 6) */}
          <motion.div
            className="env-wax-seal"
            animate={
              isOpening
                ? { opacity: 0, scale: 1.3, y: -16 }
                : { opacity: 1, scale: [1, 1.06, 1], y: 0 }
            }
            transition={
              isOpening
                ? { duration: 0.38, ease: "easeOut" }
                : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <span className="env-seal-ring" />
            <span className="env-seal-mono">{WEDDING_DATA.couple.initials}</span>
          </motion.div>
        </motion.div>
      </div>

      <motion.p
        className="env-tap-prompt"
        animate={isOpening ? { opacity: 0, y: 10 } : { opacity: [0.72, 1, 0.72], y: 0 }}
        transition={
          isOpening
            ? { duration: 0.35 }
            : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }
        }
      >
        Tap the Seal to Open Kankotri
      </motion.p>
    </motion.section>
  );
}
