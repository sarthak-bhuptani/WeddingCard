// Dreamy Flute & Soft Felt-Piano Cover (Am -> F -> C -> G) + Optional Custom MP3 (/wedding-music.mp3)
const MELODY_PHRASES = [
  // Gentle, expressive flute phrases over Am -> F -> C -> G
  [
    { freq: 523.25, dur: 620 }, // C5
    { freq: 493.88, dur: 480 }, // B4
    { freq: 440.0, dur: 820 },  // A4
    { freq: 392.0, dur: 520 },  // G4
    { freq: 440.0, dur: 960 },  // A4
  ],
  [
    { freq: 440.0, dur: 520 },  // A4
    { freq: 523.25, dur: 560 }, // C5
    { freq: 587.33, dur: 760 }, // D5
    { freq: 523.25, dur: 540 }, // C5
    { freq: 440.0, dur: 980 },  // A4
  ],
  [
    { freq: 659.25, dur: 640 }, // E5
    { freq: 587.33, dur: 500 }, // D5
    { freq: 523.25, dur: 740 }, // C5
    { freq: 493.88, dur: 520 }, // B4
    { freq: 523.25, dur: 960 }, // C5
  ],
  [
    { freq: 587.33, dur: 560 }, // D5
    { freq: 523.25, dur: 520 }, // C5
    { freq: 493.88, dur: 640 }, // B4
    { freq: 392.0, dur: 620 },  // G4
    { freq: 440.0, dur: 1120 }, // A4
  ],
];

const PIANO_CHORDS = [
  [220.0, 261.63, 329.63], // Am (A3, C4, E4)
  [174.61, 220.0, 261.63], // F  (F3, A3, C4)
  [196.0, 261.63, 329.63], // C  (G3, C4, E4)
  [196.0, 246.94, 293.66], // G  (G3, B3, D4)
];

class AmbientAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.audioEl = null;
    this.usingMp3 = false;
    this.phraseIndex = 0;
    this.noteIndex = 0;
    this.timer = null;
    this.isPlaying = false;
  }

  _playPianoChord(chord) {
    if (!this.isPlaying || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    chord.forEach((freq, idx) => {
      const startOffset = idx * 0.14; // Gentle rolled felt-piano arpeggio
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now + startOffset);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(950, now + startOffset);
      filter.frequency.exponentialRampToValueAtTime(320, now + startOffset + 2.8);

      gain.gain.setValueAtTime(0.001, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(0.075, now + startOffset + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + 3.4);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now + startOffset);
      osc.stop(now + startOffset + 3.5);
    });
  }

  _playFluteNote(freq, durMs) {
    if (!this.isPlaying || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const durSec = Math.max(0.7, durMs / 1000 + 0.35);

    const osc = this.ctx.createOscillator();
    const vibrato = this.ctx.createOscillator();
    const vibGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq * 0.988, now);
    osc.frequency.exponentialRampToValueAtTime(freq, now + 0.07);

    vibrato.type = "sine";
    vibrato.frequency.setValueAtTime(4.5, now);
    vibGain.gain.setValueAtTime(2.2, now);
    vibrato.connect(vibGain);
    vibGain.connect(osc.frequency);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1500, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.11, now + 0.16);
    gain.gain.exponentialRampToValueAtTime(0.001, now + durSec);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    vibrato.start(now);
    osc.stop(now + durSec + 0.05);
    vibrato.stop(now + durSec + 0.05);
  }

  _tick() {
    if (!this.isPlaying) return;
    const phrase = MELODY_PHRASES[this.phraseIndex % MELODY_PHRASES.length];
    const chord = PIANO_CHORDS[this.phraseIndex % PIANO_CHORDS.length];

    if (this.noteIndex === 0) {
      this._playPianoChord(chord);
    }

    const note = phrase[this.noteIndex % phrase.length];
    this._playFluteNote(note.freq, note.dur);

    this.noteIndex += 1;
    if (this.noteIndex >= phrase.length) {
      this.noteIndex = 0;
      this.phraseIndex += 1;
    }

    this.timer = setTimeout(() => this._tick(), note.dur);
  }

  start() {
    if (this.isPlaying) return true;
    try {
      if (!this.audioEl) {
        const audio = new Audio("/wedding-music.mp3");
        audio.loop = true;
        audio.volume = 0.45;
        this.audioEl = audio;
      }

      this.isPlaying = true;
      this.audioEl
        .play()
        .then(() => {
          this.usingMp3 = true;
        })
        .catch(() => {
          this.usingMp3 = false;
          this._startSynth();
        });

      return true;
    } catch {
      return this._startSynth();
    }
  }

  _startSynth() {
    try {
      const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return false;

      if (!this.ctx) {
        this.ctx = new AudioContextClass();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.28;
        this.masterGain.connect(this.ctx.destination);
      }

      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }

      this.isPlaying = true;
      this.phraseIndex = 0;
      this.noteIndex = 0;
      this._tick();
      return true;
    } catch {
      return false;
    }
  }

  stop() {
    this.isPlaying = false;
    if (this.audioEl && this.usingMp3) {
      this.audioEl.pause();
    }
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }
}

export const ambientAudio = new AmbientAudioEngine();
