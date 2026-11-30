import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, MapPin, Shirt } from "lucide-react";
import { getContent } from "../data/weddingData";

const EVENT_MOODS = {
  mehndi: "mood-sage",
  mandva: "mood-champagne",
  haldi: "mood-marigold",
  dandiya: "mood-sage",
  vivah: "mood-rose",
};

export default function EventsSection({ lang }) {
  const [openId, setOpenId] = useState("vivah");
  const t = getContent(lang).events;

  const toggleEvent = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <motion.section
      className="inner-section events-showcase"
      aria-label="Wedding Itinerary"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65 }}
    >
      <div className="inner-section-head">
        <span className="schedule-eyebrow">{t.eyebrow}</span>
        <h2 className="blush-script-title">{t.title}</h2>
        <span className="mini-diamond" aria-hidden="true" />
      </div>

      {/* Interactive Color-Coded Accordion Passes */}
      <div className="accordion-schedule">
        {t.items.map((ev, idx) => {
          const isOpen = openId === ev.id;
          const moodClass = EVENT_MOODS[ev.id] || "mood-champagne";
          return (
            <motion.article
              key={ev.id}
              className={`acc-pass ${moodClass} ${isOpen ? "is-open" : ""}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <button
                type="button"
                className="acc-header-btn"
                aria-expanded={isOpen}
                onClick={() => toggleEvent(ev.id)}
              >
                <div className="acc-date-col">
                  <span className="acc-emoji" aria-hidden="true">
                    {ev.emoji}
                  </span>
                  <span className="acc-time">{ev.dayLabel}</span>
                </div>

                <div className="acc-title-col">
                  <h3 className="acc-name">{ev.name}</h3>
                  <span className="acc-venue-mini">{ev.venue}</span>
                </div>

                <ChevronDown
                  size={18}
                  className={`acc-chevron ${isOpen ? "rotated" : ""}`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    className="acc-body-wrap"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="acc-body-inner">
                      <p className="acc-desc">{ev.description}</p>
                      <div className="acc-footer-row">
                        <span className="acc-attire">
                          <Shirt size={14} aria-hidden="true" />
                          <span>{ev.attire}</span>
                        </span>
                        <a
                          href={ev.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="acc-map-link"
                        >
                          <MapPin size={14} aria-hidden="true" />
                          <span>{t.directions}</span>
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.article>
          );
        })}
      </div>
    </motion.section>
  );
}
