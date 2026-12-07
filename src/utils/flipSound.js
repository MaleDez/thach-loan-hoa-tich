let audioCtx = null;

/**
 * Synthesizes a crisp, natural paper-turn rustle using Web Audio API.
 */
export function playPageFlipSound() {
  try {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const duration = 0.19;
    const sampleRate = audioCtx.sampleRate;
    const frameCount = Math.floor(sampleRate * duration);
    const buffer = audioCtx.createBuffer(1, frameCount, sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < frameCount; i++) {
      const progress = i / frameCount;
      // Soft bell-shaped envelope for paper brush sound
      const envelope = Math.sin(progress * Math.PI) * (1 - progress * 0.3);
      data[i] = (Math.random() * 2 - 1) * envelope * 0.6;
    }

    const source = audioCtx.createBufferSource();
    source.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1800, audioCtx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(750, audioCtx.currentTime + duration);
    filter.Q.value = 0.65;

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(1.0, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.015, audioCtx.currentTime + duration);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);
    source.start();
  } catch {
    // Ignore audio errors if blocked by browser autoplay policy
  }
}
