import { useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { getContent } from "../data/weddingData";
import Tilt3D from "./Tilt3D";

export default function FamilyBlessings({ lang }) {
  const t = getContent(lang).family;
  const [imgError, setImgError] = useState(false);

  return (
    <section className="section-block family-section" aria-label="The Bhuptani Family">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
      >
        <span className="section-eyebrow">{t.eyebrow}</span>
        <h2 className="section-title">{t.title}</h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24, rotateX: 5 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <Tilt3D maxTilt={4} scaleOnHover={1.01}>
          <div className="family-card">
            <div className="family-photo-frame">
              {!imgError && t.image ? (
                <img
                  src={encodeURI(t.image)}
                  alt={t.title}
                  className="family-photo-img"
                  loading="lazy"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="family-photo-fallback">
                  <Heart size={28} className="family-fallback-heart" aria-hidden="true" />
                  <p className="family-fallback-title">Bhuptani Family</p>
                  <span className="family-fallback-sub">
                    Add your photo at public/family.jpg
                  </span>
                </div>
              )}
            </div>

            <p className="family-caption">{t.caption}</p>
          </div>
        </Tilt3D>
      </motion.div>
    </section>
  );
}
