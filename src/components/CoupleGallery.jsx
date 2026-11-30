import { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
import { getContent } from "../data/weddingData";

export default function CoupleGallery({ lang }) {
  const trackRef = useRef(null);
  const t = getContent(lang).gallery;

  const scrollByCard = (dir) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir * 250, behavior: "smooth" });
  };

  return (
    <section className="moments-band" aria-label="Moments of Love">
      <motion.div
        className="inner-section-head"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65 }}
      >
        <span className="moments-kicker">{t.kicker}</span>
        <h2 className="blush-script-title">{t.title}</h2>
      </motion.div>

      <div className="moments-carousel-wrap">
        <button
          type="button"
          className="carousel-nav-btn nav-prev"
          onClick={() => scrollByCard(-1)}
          aria-label="Scroll moments left"
        >
          <ChevronLeft size={18} aria-hidden="true" />
        </button>

        <div ref={trackRef} className="polaroid-scroll-track">
          {t.moments.map((m, idx) => (
            <motion.div
              key={m.id}
              className={`polaroid-card polaroid-3d ${m.tone}`}
              style={{ rotate: `${m.tilt}deg` }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8, rotate: 0, scale: 1.04 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.07 }}
            >
              <div className="polaroid-visual">
                {m.image ? (
                  <img
                    src={encodeURI(m.image)}
                    alt={m.caption}
                    className="polaroid-photo-img"
                    style={m.position ? { objectPosition: m.position } : undefined}
                    loading="lazy"
                  />
                ) : (
                  <>
                    <Heart size={28} className="polaroid-heart" aria-hidden="true" />
                    <span className="polaroid-mono">{m.initials}</span>
                  </>
                )}
              </div>
              <p className="polaroid-caption">{m.caption}</p>
            </motion.div>
          ))}
        </div>

        <button
          type="button"
          className="carousel-nav-btn nav-next"
          onClick={() => scrollByCard(1)}
          aria-label="Scroll moments right"
        >
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>

      <p className="moments-swipe-hint">{t.swipeHint}</p>
    </section>
  );
}
