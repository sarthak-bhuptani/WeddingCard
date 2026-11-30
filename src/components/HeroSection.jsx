import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { WEDDING_DATA } from "../data/weddingData";
import ScratchSaveDate from "./ScratchSaveDate";

function getTimeRemaining(targetISO) {
  const diff = Math.max(0, new Date(targetISO).getTime() - Date.now());
  return {
    days: String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, "0"),
    hours: String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, "0"),
    mins: String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, "0"),
    secs: String(Math.floor((diff / 1000) % 60)).padStart(2, "0"),
  };
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function HeroSection() {
  const [countdown, setCountdown] = useState(() =>
    getTimeRemaining(WEDDING_DATA.dateISO)
  );
  const [isDateRevealed, setIsDateRevealed] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getTimeRemaining(WEDDING_DATA.dateISO));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="blush-hero-wrap">
      {/* Full-Screen Painted Rajasthani Palace Archway */}
      <motion.div
        className="palace-arch-screen"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.75 }}
      >
        <img
          src="/palace-arch-bg.jpg"
          alt=""
          className="palace-arch-bg-img"
          aria-hidden="true"
        />

        {/* Center Watercolor Ganesha & Invitation Copy */}
        <div className="palace-arch-inner">
          <motion.div
            className="ganesh-emblem-lg"
            initial={{ opacity: 0, y: 14, scale: 0.94 }}
            animate={{ opacity: 1, y: [0, -5, 0], scale: 1 }}
            transition={{
              opacity: { duration: 0.7, delay: 0.1 },
              scale: { duration: 0.7, delay: 0.1 },
              y: { duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 },
            }}
          >
            <img
              src="/ganesha-crest.jpg"
              alt="Shree Ganesh"
              className="ganesh-crest-img"
            />
          </motion.div>

          <motion.p className="blush-shloka" {...fadeUp(0.18)}>
            || Shree Ganeshaya Namah ||
          </motion.p>

          <motion.p className="blush-invite-lead" {...fadeUp(0.25)}>
            We cordially invite you to witness the beginning of our forever
            <br />
            and celebrate the wedding ceremony of
          </motion.p>

          <motion.div className="blush-couple-block" {...fadeUp(0.34)}>
            <h1 className="blush-couple-name">{WEDDING_DATA.couple.bride}</h1>
            <p className="blush-parents-line">
              D/o {WEDDING_DATA.parents.brideParents}
            </p>

            <span className="blush-with">with</span>

            <h2 className="blush-couple-name">{WEDDING_DATA.couple.groom}</h2>
            <p className="blush-parents-line">
              S/o {WEDDING_DATA.parents.groomParents}
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* Save The Date Scratch Card → Reveals Date & Countdown */}
      <motion.div className="save-date-band" {...fadeUp(0.45)}>
        <ScratchSaveDate onReveal={() => setIsDateRevealed(true)} />

        <AnimatePresence>
          {isDateRevealed && (
            <motion.div
              className="square-countdown-grid"
              aria-label="Wedding Countdown"
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              {[
                { label: "DAYS", value: countdown.days },
                { label: "HOURS", value: countdown.hours },
                { label: "MINUTES", value: countdown.mins },
                { label: "SECONDS", value: countdown.secs },
              ].map((item, idx) => (
                <motion.div
                  className="square-count-card"
                  key={item.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                >
                  <div className="count-light-sheen" aria-hidden="true" />
                  <span className="sq-num">{item.value}</span>
                  <span className="sq-lbl">{item.label}</span>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}
