import { motion } from "framer-motion";
import { getContent } from "../data/weddingData";
import Tilt3D from "./Tilt3D";

export default function OurStory({ lang }) {
  const t = getContent(lang).story;

  return (
    <section className="inner-section" aria-label="Our Love Story">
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

      <div className="story-timeline">
        {t.milestones.map((item, idx) => (
          <motion.div
            key={item.id}
            className="timeline-item"
            initial={{ opacity: 0, x: -18, y: 12 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: idx * 0.08 }}
          >
            <motion.div
              className="timeline-node"
              aria-hidden="true"
              whileHover={{ scale: 1.12, rotate: 8 }}
              transition={{ type: "spring", stiffness: 320, damping: 18 }}
            >
              <span>{item.icon}</span>
            </motion.div>

            <div className="timeline-content">
              <h3 className="timeline-title">{item.title}</h3>
              <p className="timeline-text">{item.text}</p>

              {item.chatPreview && (
                <Tilt3D maxTilt={5} scaleOnHover={1.015}>
                  <div className="story-chat-card" aria-label="First message memory">
                    <div className="chat-header">
                      <span className="chat-dot" />
                      <span className="chat-sender">{item.chatPreview.sender}</span>
                    </div>
                    <div className="chat-bubbles">
                      <motion.span
                        className="bubble-left"
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45, delay: 0.2 }}
                      >
                        {item.chatPreview.message}
                      </motion.span>
                      <motion.span
                        className="bubble-right"
                        initial={{ opacity: 0, x: 12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45, delay: 0.42 }}
                      >
                        {item.chatPreview.reply}
                      </motion.span>
                    </div>
                  </div>
                </Tilt3D>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
