import React, { useRef, useEffect } from "react";

const GridAnimation = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    let width, height;
    const gridSize = 20;
    let particles = [];

    const init = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      particles = [];
      const particleCount = 35;
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.floor(Math.random() * (width / gridSize)) * gridSize;
        this.y = Math.floor(Math.random() * (height / gridSize)) * gridSize;
        this.speed = 1.5;
        this.dir = Math.floor(Math.random() * 4);
        this.color =
          Math.random() > 0.5
            ? "rgba(238, 76, 123, 0.8)"
            : "rgba(255, 181, 46, 0.8)";

        // This array stores the path to create the "fading" tail
        this.history = [];
        // 600 segments = ~10 seconds at 60fps
        this.maxHistory = 600;
      }

      draw() {
        const oldX = this.x;
        const oldY = this.y;

        // --- Movement Logic ---
        if (this.dir === 0) this.y -= this.speed;
        else if (this.dir === 1) this.x += this.speed;
        else if (this.dir === 2) this.y += this.speed;
        else if (this.dir === 3) this.x -= this.speed;

        // Store this movement segment in history for the watermark
        this.history.push({ x1: oldX, y1: oldY, x2: this.x, y2: this.y });

        // IMPORTANT: This removes the oldest data so it vanishes after 5 seconds
        if (this.history.length > this.maxHistory) {
          this.history.shift();
        }

        // --- Grid Logic ---
        if (
          Math.abs(this.x % gridSize) < 1 &&
          Math.abs(this.y % gridSize) < 1
        ) {
          this.x = Math.round(this.x / gridSize) * gridSize;
          this.y = Math.round(this.y / gridSize) * gridSize;
          if (Math.random() > 0.6) this.dir = Math.floor(Math.random() * 4);
        }

        // --- 1. DRAW THE WATERMARK (Thin & Fading) ---
        ctx.lineCap = "round";
        ctx.lineWidth = 1; // Keep the tail thin

        ctx.strokeStyle = this.color;

        // One stroke per run of 30 segments: the fade steps are too small to
        // see, and it costs 20 strokes a frame instead of 600
        const run = 30;
        for (let start = 0; start < this.history.length; start += run) {
          const end = Math.min(start + run, this.history.length);
          // Fade alpha from 0 to 0.4 based on age
          ctx.globalAlpha = ((start + end) / 2 / this.history.length) * 0.4;
          ctx.beginPath();
          ctx.moveTo(this.history[start].x1, this.history[start].y1);
          for (let i = start; i < end; i++) {
            ctx.lineTo(this.history[i].x2, this.history[i].y2);
          }
          ctx.stroke();
        }

        // --- 2. DRAW THE "FAT HEAD" (Thick & Glowing) ---
        ctx.globalAlpha = 1.0;
        ctx.strokeStyle = this.color;

        // FAT HEAD SETTINGS
        ctx.lineWidth = 1.5; // Increased thickness for the head
        ctx.shadowBlur = 2; // More glow for the head
        ctx.shadowColor = this.color;

        ctx.beginPath();
        ctx.moveTo(oldX, oldY);
        ctx.lineTo(this.x, this.y);
        ctx.stroke();

        // Clean up shadow for next frame performance
        ctx.shadowBlur = 0;

        // Reset if offscreen
        if (this.x < 0 || this.x > width || this.y < 0 || this.y > height) {
          this.reset();
        }
      }
    }

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      // Leave the frames to the project cards, see useHeldScroll.js
      if ("cardsMoving" in document.documentElement.dataset) return;
      // clearRect ensures the 5-second old lines are physically deleted
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => p.draw());
    };

    window.addEventListener("resize", init);
    init();
    animate();

    return () => {
      window.removeEventListener("resize", init);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      {/* Jatra.jsx fades the night in on scroll */}
      <div className="sky" />
      <div className="sky sky-night" />
      <div className="sky sky-black" />
      <canvas
        ref={canvasRef}
        style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
      />
    </>
  );
};

export default GridAnimation;
