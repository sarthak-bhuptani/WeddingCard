import { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
import { WEDDING_DATA } from "../data/weddingData";

const MOMENTS = [
  {
    id: "m1",
    caption: "First Steps Together",
    initials: "J ♥ D",
    tone: "tone-rose",
    tilt: -3,
  },
  {
    id: "m2",
    caption: "Sweet Smiles & Shared Dreams",
    initials: "24 . 01 . 2027",
    tone: "tone-sage",
    tilt: 2,
  },
  {
    id: "m3",
    caption: "Laughter Without End",
    initials: "FOREVER",
    tone: "tone-gold",
    tilt: -2,
  },
  {
    id: "m4",
    caption: "Two Families, One Heart",
    initials: "UNA, GUJARAT",
    tone: "tone-rose",
    tilt: 3,
  },
  {
    id: "m5",
    caption: "Counting Down to Forever",
    initials: WEDDING_DATA.couple.hashtag,
    tone: "tone-sage",
    tilt: -2,
  },
];

export default function CoupleGallery() {
  const trackRef = useRef(null);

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
        <span className="moments-kicker">CAPTURED MOMENTS</span>
        <h2 className="blush-script-title">Moments of Love</h2>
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
          {MOMENTS.map((m, idx) => (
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
                <Heart size={28} className="polaroid-heart" aria-hidden="true" />
                <span className="polaroid-mono">{m.initials}</span>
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

      <p className="moments-swipe-hint">Swipe or scroll right →</p>
    </section>
  );
}
