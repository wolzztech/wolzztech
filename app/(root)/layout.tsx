"use client";
import { useEffect, useRef, useState } from "react";
import Loading from "../loading";
import gsap from "gsap";
import { Header } from "@/components/common/Header";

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

const Layout = ({ children }: { children: React.ReactNode }) => {
  const [isLoading, setIsLoading] = useState(true);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const arrowRef = useRef<HTMLDivElement>(null);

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
        // setProgress(Math.min(100, Math.floor(pct)));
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
    const t = setTimeout(() => setIsLoading(false), 3000);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Background Canvas Always Active */}
      <canvas ref={canvasRef} className="fixed inset-0 z-0" />

      {/* Main Content */}
      <div className="relative z-10">
        <Header />
        {children}
      </div>

      {/* Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 z-50">
          <Loading />
        </div>
      )}
    </div>
  );
};

export default Layout;
