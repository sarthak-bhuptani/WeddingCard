import { AnimatePresence, motion } from "framer-motion";
import { WEDDING_DATA, getContent } from "../data/weddingData";
import Tilt3D from "./Tilt3D";

export default function BlessingFlipCard({ lang, onToggleLang }) {
  const t = getContent(lang).patrika;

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
        <span className="section-eyebrow">{t.eyebrow}</span>
        <h2 className="section-title">{t.title}</h2>
        <p className="section-hint">{t.hint}</p>
      </div>

      <Tilt3D maxTilt={4} scaleOnHover={1.01}>
        <div className="patrika-scroll-wrap">
          <div className="patrika-scroll-rod top" aria-hidden="true">
            <span className="rod-cap left" />
            <span className="rod-cap right" />
          </div>

          <div
            className="patrika-scroll-body"
            role="button"
            tabIndex={0}
            aria-label="Toggle language"
            onClick={onToggleLang}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onToggleLang();
              }
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={lang}
                className="patrika-scroll-inner"
                initial={{ opacity: 0, scaleY: 0.94, y: 6 }}
                animate={{ opacity: 1, scaleY: 1, y: 0 }}
                exit={{ opacity: 0, scaleY: 0.94, y: -6 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="patrika-badge">{t.badge}</p>
                <h3 className="patrika-heading">{t.heading}</h3>
                <p className="patrika-body">
                  {t.lines.map((line, i) => (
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

                <p className="patrika-signoff">{t.signoff}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="patrika-scroll-rod bottom" aria-hidden="true">
            <span className="rod-cap left" />
            <span className="rod-cap right" />
          </div>

          <div className="patrika-wax-seal-wrap">
            <motion.button
              type="button"
              className="patrika-wax-seal"
              onClick={onToggleLang}
              whileTap={{ scale: 0.92 }}
              whileHover={{ scale: 1.06 }}
              aria-label="Switch language"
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
