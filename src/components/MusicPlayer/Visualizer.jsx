import React, { useEffect, useRef } from "react";

/* The strings of a sarangi. Each one swings with its own part of the sound,
   low notes on the thick string at the bottom, and settles when music stops. */

const STRINGS = 5;
const PEG = 22; // room for the peg and the bridge at the ends
const REST = 0.004;

const Visualizer = ({ analyserRef, isPlaying, accent = "#ffb52e" }) => {
  const canvasRef = useRef(null);
  const swingRef = useRef(new Array(STRINGS).fill(0));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const swing = swingRef.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let bins = null;
    let frame = 0;
    let onScreen = true;

    const listen = () => {
      const analyser = isPlaying ? analyserRef?.current : null;
      if (analyser) {
        bins ??= new Uint8Array(analyser.frequencyBinCount);
        analyser.getByteFrequencyData(bins);
      }
      // The top of the spectrum is nearly always silent
      const band = analyser ? Math.floor((bins.length * 0.6) / STRINGS) : 0;
      for (let s = 0; s < STRINGS; s++) {
        let level = 0;
        for (let i = 0; i < band; i++) level = Math.max(level, bins[s * band + i] / 255);
        swing[s] += (level - swing[s]) * (level > swing[s] ? 0.35 : 0.07);
      }
    };

    const paint = (time) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const row = h / (STRINGS + 1);
      const length = w - PEG * 2;
      ctx.clearRect(0, 0, w, h);

      // Bridge
      ctx.fillStyle = "#8a5a16";
      ctx.fillRect(w - PEG, row * 0.5, 3, h - row);

      for (let s = 0; s < STRINGS; s++) {
        const y = h - row * (s + 1);
        const reach = still ? 0 : swing[s] * row * 0.85;
        const beat = Math.sin(time * (0.011 + s * 0.003));

        ctx.beginPath();
        for (let x = 0; x <= length; x += 4) {
          const at = x / length;
          const wave = Math.sin(at * Math.PI) * Math.sin(at * Math.PI * (3 + s * 2) + time * 0.004);
          ctx.lineTo(PEG + x, y + wave * beat * reach);
        }
        ctx.lineTo(w - PEG, y);
        ctx.lineWidth = 2.4 - s * 0.3;
        ctx.strokeStyle = "#e9c27a";
        ctx.globalAlpha = 0.75;
        ctx.stroke();
        // A sounding string takes the colour of the track
        ctx.strokeStyle = accent;
        ctx.globalAlpha = Math.min(1, swing[s] * 1.3);
        ctx.stroke();
        ctx.globalAlpha = 1;

        // Peg
        ctx.fillStyle = "#e0a83a";
        ctx.beginPath();
        ctx.arc(PEG - 6, y, 3.6, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (time) => {
      // Music plays on every section, the strings show on one
      if (onScreen) {
        listen();
        paint(time);
      }
      frame = isPlaying || swing.some((v) => v > REST) ? requestAnimationFrame(loop) : 0;
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paint(performance.now());
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    const watcher = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
    });
    watcher.observe(canvas);
    resize();
    frame = requestAnimationFrame(loop);

    return () => {
      observer.disconnect();
      watcher.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [analyserRef, isPlaying, accent]);

  return <canvas ref={canvasRef} aria-hidden className="block w-full h-full" />;
};

export default Visualizer;
