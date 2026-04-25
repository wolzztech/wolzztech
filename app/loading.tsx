"use client";

import Image from "next/image";
import gsap from "gsap";
import { useEffect, useRef, useState } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  a: number;
};

type Bolt = {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  life: number;
  max: number;
};

export default function Loading() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const arrowRef = useRef<HTMLDivElement>(null);

  const [progress, setProgress] = useState(0);

  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = window.innerWidth;
    let h = window.innerHeight;
    let raf = 0;

    canvas.width = w;
    canvas.height = h;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
    };

    window.addEventListener("resize", resize);

    const particles: Particle[] = [];
    const bolts: Bolt[] = [];

    for (let i = 0; i < 100; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 2,
        a: Math.random(),
      });
    }

    const spawnBolt = () => {
      const x = Math.random() * w;

      bolts.push({
        x1: x,
        y1: 0,
        x2: x + (Math.random() - 0.5) * 180,
        y2: h,
        life: 0,
        max: 10,
      });
    };

    let pct = 0;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, w, h);

      const glow = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, 320);

      glow.addColorStop(0, "rgba(37,99,235,.18)");
      glow.addColorStop(1, "rgba(0,0,0,0)");

      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(96,165,250,${p.a})`;
        ctx.fill();
      });

      if (Math.random() < 0.03) spawnBolt();

      for (let i = bolts.length - 1; i >= 0; i--) {
        const b = bolts[i];
        b.life++;

        const alpha = 1 - b.life / b.max;

        if (alpha <= 0) {
          bolts.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = "#2563eb";
        ctx.lineWidth = 2;
        ctx.shadowBlur = 18;
        ctx.shadowColor = "#2563eb";

        ctx.beginPath();
        ctx.moveTo(b.x1, b.y1);
        ctx.lineTo(b.x2, b.y2);
        ctx.stroke();

        ctx.restore();
      }

      if (pct < 100) {
        pct += Math.random() * 1.6;
        setProgress(Math.min(100, Math.floor(pct)));
      }

      raf = requestAnimationFrame(draw);
    };

    draw();

    const tl = gsap.timeline();

    tl.fromTo(
      logoRef.current,
      { opacity: 0, scale: 0.5, y: -30 },
      { opacity: 1, scale: 1, y: 0, duration: 1.2 },
    )
      .fromTo(
        textRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1 },
        "-=0.5",
      )
      .fromTo(
        subRef.current,
        { opacity: 0 },
        { opacity: 0.4, duration: 1 },
        "-=0.4",
      );

    gsap.to(arrowRef.current, {
      y: 12,
      repeat: -1,
      yoyo: true,
      duration: 1.2,
    });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      setMouse({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", moveCursor);

    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black cursor-none text-white">
      <canvas ref={canvasRef} className="absolute inset-0" />

      <div
        className="fixed z-[9999] w-5 h-5 border border-blue-500 rounded-full pointer-events-none"
        style={{
          left: mouse.x,
          top: mouse.y,
          transform: "translate(-50%, -50%)",
        }}
      />

      <div className="relative z-20 flex h-full flex-col items-center justify-center text-center px-6">
        <div ref={logoRef}>
          <Image
            src="/transparent.png"
            alt="WOLZZ"
            width={250}
            height={130}
            className="mx-auto object-contain"
          />
        </div>

        <h1
          ref={textRef}
          className="mt-4 text-6xl md:text-8xl font-black tracking-tight"
        >
          WOL<span className="text-blue-500">ZZ</span>
        </h1>

        <p
          ref={subRef}
          className="mt-4 text-xs md:text-sm tracking-[0.4em] uppercase text-white"
        >
          Build Beyond
        </p>

        <div className="mt-10 w-40">
          <p className="mb-2 text-xs text-blue-400 tracking-[0.3em]">
            {String(progress).padStart(3, "0")}%
          </p>
          <div className="h-[2px] bg-white/10">
            <div
              className="h-full bg-blue-500 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
