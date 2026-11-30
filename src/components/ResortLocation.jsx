import { motion } from "framer-motion";
import { MapPin, Navigation } from "lucide-react";
import { WEDDING_DATA, getContent } from "../data/weddingData";
import Tilt3D from "./Tilt3D";

export default function ResortLocation({ lang }) {
  const t = getContent(lang);

  return (
    <section
      id="resort-location"
      className="section-block resort-section"
      aria-label="Resort Location"
    >
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
      >
        <span className="section-eyebrow">{t.resort.eyebrow}</span>
        <h2 className="section-title">{t.resort.title}</h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24, rotateX: 6 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <Tilt3D maxTilt={4} scaleOnHover={1.01}>
          <div className="resort-card">
            <div className="resort-visual-wrap">
              <img
                src="/venue.jpg"
                alt={t.resort.name}
                className="resort-visual-img"
                loading="lazy"
              />
              <div className="resort-visual-overlay" aria-hidden="true" />
              <div className="resort-map-badge">
                <MapPin size={14} aria-hidden="true" />
                <span>{t.city}</span>
              </div>
              <div className="resort-visual-caption">
                <span className="resort-visual-tag">{t.resort.venueTag}</span>
                <p className="resort-visual-title">{t.resort.name}</p>
              </div>
            </div>

            <div className="resort-details">
              <h3 className="resort-name">{t.resort.name}</h3>
              <p className="resort-address">{t.resort.address}</p>
              <p className="resort-note">{t.resort.note}</p>

              <a
                href={WEDDING_DATA.resort.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="resort-map-cta"
              >
                <Navigation size={15} aria-hidden="true" />
                <span>{t.resort.cta}</span>
              </a>
            </div>
          </div>
        </Tilt3D>
      </motion.div>
    </section>
  );
}
