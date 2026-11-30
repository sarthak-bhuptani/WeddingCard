import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { WEDDING_DATA } from "./data/weddingData";
import { ambientAudio } from "./utils/audio";
import GoldParticles from "./components/GoldParticles";
import Envelope3D from "./components/Envelope3D";
import HeroSection from "./components/HeroSection";
import MeetTheCouple from "./components/MeetTheCouple";
import OurStory from "./components/OurStory";
import CoupleGallery from "./components/CoupleGallery";
import BlessingFlipCard from "./components/BlessingFlipCard";
import EventsSection from "./components/EventsSection";
import ResortLocation from "./components/ResortLocation";
import FloatingControls from "./components/FloatingControls";

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [burstCount, setBurstCount] = useState(0);
  const openTimerRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  const handleOpenEnvelope = () => {
    try {
      const started = ambientAudio.start();
      if (started) setIsMusicPlaying(true);
    } catch {
      // Audio is optional; never block opening
    }
    setBurstCount((c) => c + 1);

    if (openTimerRef.current) clearTimeout(openTimerRef.current);
    openTimerRef.current = setTimeout(() => {
      setIsOpened(true);
      window.scrollTo({ top: 0, behavior: "instant" });
    }, 1850);
  };

  const handleSkipIntro = () => {
    if (openTimerRef.current) clearTimeout(openTimerRef.current);
    try {
      const started = ambientAudio.start();
      if (started) setIsMusicPlaying(true);
    } catch {
      // Audio is optional
    }
    setIsOpened(true);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const handleReplay = () => {
    if (openTimerRef.current) clearTimeout(openTimerRef.current);
    setIsOpened(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const handleToggleMusic = () => {
    if (isMusicPlaying) {
      ambientAudio.stop();
      setIsMusicPlaying(false);
    } else {
      const started = ambientAudio.start();
      if (started) setIsMusicPlaying(true);
    }
  };

  return (
    <>
      <GoldParticles burstTrigger={burstCount} isOpened={isOpened} />

      <FloatingControls
        isMusicPlaying={isMusicPlaying}
        onToggleMusic={handleToggleMusic}
        showReplay={isOpened}
        onReplay={handleReplay}
      />

      <AnimatePresence mode="wait">
        {!isOpened ? (
          <Envelope3D
            key="envelope-stage"
            onOpen={handleOpenEnvelope}
            onSkip={handleSkipIntro}
          />
        ) : (
          <main key="invite-content" className="invite-content blush-inner-page">
            <motion.div
              className="scroll-progress-bar"
              style={{ scaleX }}
              aria-hidden="true"
            />
            <HeroSection />
            <MeetTheCouple />
            <OurStory />
            <CoupleGallery />
            <BlessingFlipCard />
            <EventsSection />
            <ResortLocation />

            <footer className="site-footer">
              <div className="footer-card">
                <div className="footer-ornament" aria-hidden="true">
                  <span className="footer-ornament-line" />
                  <span className="footer-ornament-dot" />
                  <span className="footer-ornament-line" />
                </div>
                <p className="footer-monogram">{WEDDING_DATA.couple.initials}</p>
                <p className="footer-invite-line">
                  We can&apos;t wait to celebrate with you
                </p>
                <span className="footer-hashtag">{WEDDING_DATA.couple.hashtag}</span>
                <p className="footer-family">
                  Bhuptani Family • {WEDDING_DATA.city}
                </p>
                <p className="footer-note">
                  {WEDDING_DATA.couple.bride} &amp; {WEDDING_DATA.couple.groom} •
                  23–24 January 2027
                </p>
              </div>
            </footer>
          </main>
        )}
      </AnimatePresence>
    </>
  );
}
