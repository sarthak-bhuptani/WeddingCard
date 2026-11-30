import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { getContent } from "../data/weddingData";

export default function ScratchSaveDate({ onReveal, lang }) {
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const strokeCountRef = useRef(0);
  const [isRevealed, setIsRevealed] = useState(false);
  const t = getContent(lang);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext("2d");

    const drawTranslucentVeil = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Opaque metallic champagne-rose foil so date stays hidden until scratched
      const grad = ctx.createLinearGradient(0, 0, rect.width, rect.height);
      grad.addColorStop(0, "#e6c391");
      grad.addColorStop(0.35, "#f5dfc0");
      grad.addColorStop(0.68, "#d9a57e");
      grad.addColorStop(1, "#e7c192");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, rect.width, rect.height);

      // Subtle foil shimmer dots
      const dotColors = [
        "rgba(255, 255, 255, 0.35)",
        "rgba(158, 116, 56, 0.2)",
      ];
      for (let i = 0; i < 90; i++) {
        ctx.fillStyle = dotColors[i % dotColors.length];
        ctx.beginPath();
        ctx.arc(
          Math.random() * rect.width,
          Math.random() * rect.height,
          0.9 + Math.random() * 1.5,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }

      ctx.fillStyle = "#6b383d";
      ctx.font = "600 12px 'Plus Jakarta Sans', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(
        t.scratch.canvasPrompt,
        rect.width / 2,
        rect.height / 2
      );
    };

    drawTranslucentVeil();
  }, [lang, isRevealed, t.scratch.canvasPrompt]);

  const triggerReveal = () => {
    if (isRevealed) return;
    setIsRevealed(true);
    onReveal?.();
  };

  const scratchAt = (clientX, clientY) => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext("2d");
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();

    strokeCountRef.current += 1;
    if (strokeCountRef.current % 8 === 0) {
      checkScratchProgress();
    }
  };

  const checkScratchProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext("2d");
    const { width, height } = canvas;
    const data = ctx.getImageData(0, 0, width, height).data;
    let cleared = 0;
    const step = 32;
    let total = 0;

    for (let i = 3; i < data.length; i += 4 * step) {
      total += 1;
      if (data[i] < 100) cleared += 1;
    }

    if (total > 0 && cleared / total >= 0.35) {
      triggerReveal();
    }
  };

  return (
    <div className="scratch-wrapper">
      <div className={`save-date-box ${isRevealed ? "is-lit" : ""}`}>
        {/* Animated Light Sweep Across Save-the-Date Card */}
        <div className="card-light-sweep" aria-hidden="true" />

        <span className="save-date-label">{t.scratch.label}</span>
        <motion.p
          className="save-date-script"
          animate={isRevealed ? { scale: [1, 1.05, 1] } : undefined}
          transition={{ duration: 0.6 }}
        >
          {t.scratch.displayDate}
        </motion.p>
        <p className="save-date-venue">{t.city}</p>

        <canvas
          ref={canvasRef}
          className={`scratch-canvas ${isRevealed ? "is-revealed" : ""}`}
          onPointerDown={(e) => {
            isDrawingRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            scratchAt(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (!isDrawingRef.current) return;
            scratchAt(e.clientX, e.clientY);
          }}
          onPointerUp={() => {
            isDrawingRef.current = false;
            checkScratchProgress();
          }}
          onPointerCancel={() => {
            isDrawingRef.current = false;
          }}
          aria-label="Scratch gently to brighten the wedding date"
        />
      </div>

      {!isRevealed && (
        <button
          type="button"
          className="scratch-quick-btn"
          onClick={triggerReveal}
        >
          {t.scratch.quickBtn}
        </button>
      )}
    </div>
  );
}
