import { RotateCcw, Volume2, VolumeX } from "lucide-react";
import { getContent } from "../data/weddingData";

export default function FloatingControls({
  isMusicPlaying,
  onToggleMusic,
  showReplay,
  onReplay,
  lang,
  onToggleLang,
}) {
  const t = getContent(lang).controls;

  return (
    <div className="floating-controls">
      <button
        type="button"
        className="control-icon-btn control-lang-btn"
        onClick={onToggleLang}
        title={t.switchLangLabel}
        aria-label={`Switch to ${t.switchLangLabel}`}
      >
        <span>{lang === "gu" ? "EN" : "ગુ"}</span>
      </button>

      <button
        type="button"
        className={`control-icon-btn ${isMusicPlaying ? "playing" : ""}`}
        onClick={onToggleMusic}
        title={isMusicPlaying ? t.musicOn : t.musicOff}
        aria-label={isMusicPlaying ? t.musicOn : t.musicOff}
      >
        {isMusicPlaying ? (
          <Volume2 size={15} aria-hidden="true" />
        ) : (
          <VolumeX size={15} aria-hidden="true" />
        )}
      </button>

      {showReplay && (
        <button
          type="button"
          className="control-icon-btn"
          onClick={onReplay}
          title={t.replay}
          aria-label={t.replay}
        >
          <RotateCcw size={14} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
