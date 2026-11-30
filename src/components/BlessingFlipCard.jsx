import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { WEDDING_DATA } from "../data/weddingData";
import Tilt3D from "./Tilt3D";

const SCROLL_CONTENT = {
  gu: {
    badge: "॥ શુભ લગ્ન નિમંત્રણ ॥",
    heading: "સ્નેહભર્યું આમંત્રણ",
    lines: [
      "પરમ કૃપાળુ પરમાત્માની અસીમ કૃપાથી અને વડીલોના આશીર્વાદથી,",
      "અમારા આંગણે મંગલ પ્રસંગનો રૂડો અવસર આવ્યો છે.",
      "આ શુભ પ્રસંગે આપશ્રીને સહપરિવાર પધારવા ભાવભર્યું નિમંત્રણ છે.",
    ],
    signoff: "— નિમંત્રક: ભુપતાણી પરિવાર • ઉના, ગુજરાત",
    hint: "Tap wax seal for English",
  },
  en: {
    badge: "WITH WARMEST REGARDS",
    heading: "A Celebration of Love & Togetherness",
    lines: [
      "By the grace of the Almighty and the blessings of our elders,",
      "two families become one. Your presence, laughter, and blessings",
      "will make this auspicious occasion truly unforgettable.",
    ],
    signoff: "— With love, Bhuptani Family • Una, Gujarat",
    hint: "ગુજરાતી માટે સીલ પર ટચ કરો",
  },
};

export default function BlessingFlipCard() {
  const [lang, setLang] = useState("gu");
  const content = SCROLL_CONTENT[lang];

  const handleToggle = () => {
    setLang((prev) => (prev === "gu" ? "en" : "gu"));
  };

  return (
    <motion.section
      className="section-block"
      aria-label="Traditional Kankotri Verse"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65 }}
    >
      <div className="section-header">
        <span className="section-eyebrow">Sacred Tradition</span>
        <h2 className="section-title">The Kankotri Patrika</h2>
        <p className="section-hint">
          Tap the royal wax seal to switch between Gujarati &amp; English
        </p>
      </div>

      <Tilt3D maxTilt={4} scaleOnHover={1.01}>
        <div className="patrika-scroll-wrap">
        {/* Top Rolled Gold Scroll Rod */}
        <div className="patrika-scroll-rod top" aria-hidden="true">
          <span className="rod-cap left" />
          <span className="rod-cap right" />
        </div>

        <div
          className="patrika-scroll-body"
          role="button"
          tabIndex={0}
          aria-label="Toggle Patrika scroll language"
          onClick={handleToggle}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleToggle();
            }
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={lang}
              className="patrika-scroll-inner"
              initial={{ opacity: 0, scaleY: 0.92, y: 8 }}
              animate={{ opacity: 1, scaleY: 1, y: 0 }}
              exit={{ opacity: 0, scaleY: 0.92, y: -8 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="patrika-badge">{content.badge}</p>
              <h3 className="patrika-heading">{content.heading}</h3>
              <p className="patrika-body">
                {content.lines.map((line, i) => (
                  <span key={i} className="patrika-line">
                    {line}
                  </span>
                ))}
              </p>

              <div className="patrika-divider" aria-hidden="true">
                <span />
                <i />
                <span />
              </div>

              <p className="patrika-signoff">{content.signoff}</p>
            </motion.div>
          </AnimatePresence>

          <p className="patrika-seal-hint">{content.hint}</p>
        </div>

        {/* Bottom Rolled Gold Scroll Rod */}
        <div className="patrika-scroll-rod bottom" aria-hidden="true">
          <span className="rod-cap left" />
          <span className="rod-cap right" />
        </div>

        {/* Crimson & Gold Wax Seal */}
        <div className="patrika-wax-seal-wrap">
          <motion.button
            type="button"
            className="patrika-wax-seal"
            onClick={handleToggle}
            whileTap={{ scale: 0.92 }}
            whileHover={{ scale: 1.06 }}
            aria-label={content.hint}
          >
            <span className="wax-seal-ring" />
            <span className="wax-seal-monogram">{WEDDING_DATA.couple.initials}</span>
          </motion.button>
        </div>
      </div>
      </Tilt3D>
    </motion.section>
  );
}
