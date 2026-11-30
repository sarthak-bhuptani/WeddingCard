import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { WEDDING_DATA, getContent } from "../data/weddingData";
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
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function HeroSection({ lang }) {
  const [countdown, setCountdown] = useState(() =>
    getTimeRemaining(WEDDING_DATA.dateISO)
  );
  const [isDateRevealed, setIsDateRevealed] = useState(false);
  const t = getContent(lang);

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
            initial={{ opacity: 0, y: 16, scale: 0.92 }}
            animate={{ opacity: 1, y: [0, -5, 0], scale: 1 }}
            transition={{
              opacity: { duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] },
              y: { duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1.25 },
            }}
          >
            <img
              src="/ganesha-crest.jpg"
              alt="Shree Ganesh"
              className="ganesh-crest-img"
            />
          </motion.div>

          <motion.p className="blush-shloka" {...fadeUp(0.75)}>
            {t.hero.shloka}
          </motion.p>

          <motion.p className="blush-invite-lead" {...fadeUp(1.15)}>
            {t.hero.inviteLead.split("\n").map((line, i) => (
              <span key={i}>
                {line}
                {i === 0 && <br />}
              </span>
            ))}
          </motion.p>

          <div className="blush-couple-block">
            <motion.div className="blush-person-row" {...fadeUp(1.6)}>
              <h1 className="blush-couple-name">
                {t.hero.daughterPrefix ? `${t.hero.daughterPrefix} ` : ""}
                {t.couple.bride}
              </h1>
              <p className="blush-parents-line">
                {t.hero.daughterOf} {t.parents.brideParents}
              </p>
            </motion.div>

            <motion.span className="blush-with" {...fadeUp(2.0)}>
              {t.hero.with}
            </motion.span>

            <motion.div className="blush-person-row" {...fadeUp(2.35)}>
              <h2 className="blush-couple-name">
                {t.hero.sonPrefix ? `${t.hero.sonPrefix} ` : ""}
                {t.couple.groom}
              </h2>
              <p className="blush-parents-line">
                {t.hero.sonOf} {t.parents.groomParents}
              </p>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Save The Date Scratch Card → Reveals Date & Countdown */}
      <motion.div className="save-date-band" {...fadeUp(2.8)}>
        <ScratchSaveDate lang={lang} onReveal={() => setIsDateRevealed(true)} />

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
                { label: t.hero.days, value: countdown.days },
                { label: t.hero.hours, value: countdown.hours },
                { label: t.hero.mins, value: countdown.mins },
                { label: t.hero.secs, value: countdown.secs },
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
