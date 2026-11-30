import { useEffect, useRef } from "react";

const SPARK_COLORS = [
  "245, 214, 150", // Warm Champagne Gold
  "255, 236, 188", // Soft Light Cream
  "232, 178, 130", // Rose Gold Amber
];

function drawGlowSpark(ctx, x, y, radius, rgb, alpha) {
  // Fast concentric glow without expensive CPU shadowBlur
  ctx.beginPath();
  ctx.arc(x, y, radius * 2.4, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(${rgb}, ${alpha * 0.22})`;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
  ctx.fill();
}

export default function GoldParticles({ burstTrigger, isOpened }) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const ambientRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    let animId;
    const animate = (now) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 1. Burst light sparks (triggered on opening)
      const list = particlesRef.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.985;
        p.vy += 0.03;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          list.splice(i, 1);
          continue;
        }

        const flicker = 0.78 + 0.22 * Math.sin(now * 0.018 + p.phase);
        drawGlowSpark(ctx, p.x, p.y, p.radius, p.rgb, Math.max(0, p.alpha * flicker));
      }

      // 2. Gentle ambient twinkling light sparks after opening
      const ambient = ambientRef.current;
      for (let i = 0; i < ambient.length; i++) {
        const s = ambient[i];
        s.y -= s.speedY;
        s.x += Math.sin(now * 0.0012 + s.phase) * 0.22;

        if (s.y < -12) {
          s.y = canvas.height + 12;
          s.x = Math.random() * canvas.width;
        }

        const twinkle = 0.24 + 0.52 * (0.5 + 0.5 * Math.sin(now * 0.0028 + s.phase));
        drawGlowSpark(ctx, s.x, s.y, s.radius, s.rgb, twinkle);
      }

      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // Grand burst of golden light sparks when opening
  useEffect(() => {
    if (!burstTrigger || !canvasRef.current) return;
    const canvas = canvasRef.current;
    for (let i = 0; i < 65; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.4 + Math.random() * 4.8;
      particlesRef.current.push({
        x: canvas.width / 2,
        y: canvas.height / 2,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.3,
        radius: 1.3 + Math.random() * 2.4,
        alpha: 0.92,
        decay: 0.012 + Math.random() * 0.006,
        phase: Math.random() * Math.PI * 2,
        rgb: SPARK_COLORS[i % SPARK_COLORS.length],
      });
    }
  }, [burstTrigger]);

  // Populate gentle floating light sparks after the invite opens
  useEffect(() => {
    if (!isOpened || !canvasRef.current) {
      ambientRef.current = [];
      return;
    }
    const canvas = canvasRef.current;
    ambientRef.current = Array.from({ length: 18 }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      speedY: 0.16 + Math.random() * 0.28,
      radius: 1.2 + Math.random() * 1.8,
      phase: Math.random() * Math.PI * 2,
      rgb: SPARK_COLORS[i % SPARK_COLORS.length],
    }));
  }, [isOpened]);

  return <canvas ref={canvasRef} id="particle-canvas" aria-hidden="true" />;
}
