import { motion } from "framer-motion";
import { getContent } from "../data/weddingData";
import Tilt3D from "./Tilt3D";

export default function MeetTheCouple({ lang }) {
  const t = getContent(lang).meetCouple;

  return (
    <section className="inner-section" aria-label="Meet the Couple">
      <motion.div
        className="inner-section-head"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65 }}
      >
        <h2 className="blush-script-title">{t.title}</h2>
        <span className="mini-diamond" aria-hidden="true" />
      </motion.div>

      <div className="couple-cards-col">
        {t.profiles.map((person, idx) => (
          <motion.div
            key={person.role}
            initial={{ opacity: 0, y: 26, rotateX: 8 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: idx * 0.12 }}
          >
            <Tilt3D maxTilt={7}>
              <article className="couple-profile-card">
                <div className="profile-photo-frame tilt3d-pop">
                  {person.image ? (
                    <img
                      src={encodeURI(person.image)}
                      alt={person.name}
                      className="profile-photo-img"
                      style={person.position ? { objectPosition: person.position } : undefined}
                      loading="lazy"
                    />
                  ) : (
                    <div className="profile-avatar-placeholder">
                      <span className="avatar-initial">{person.initials}</span>
                      <span className="avatar-sub">{person.name}</span>
                    </div>
                  )}
                </div>
                <span className="profile-role">{person.role}</span>
                <h3 className="profile-name">{person.name}</h3>
                <p className="profile-bio">&ldquo;{person.bio}&rdquo;</p>
              </article>
            </Tilt3D>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
