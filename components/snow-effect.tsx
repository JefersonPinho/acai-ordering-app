"use client";

import { useEffect, useRef } from "react";

interface Flake {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  phase: number;
  opacity: number;
}

/**
 * Neve caindo em <canvas>: leve, não bloqueia cliques, pausa quando a aba
 * fica oculta e respeita "reduzir movimento" do sistema.
 */
export function SnowEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let frame = 0;
    let last = performance.now();

    const makeFlake = (randomY: boolean): Flake => {
      const r = Math.random() * 2.4 + 0.8;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -r * 2,
        r,
        speed: r * 14 + 12,
        drift: Math.random() * 18 + 6,
        phase: Math.random() * Math.PI * 2,
        opacity: Math.random() * 0.5 + 0.35,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const widthChanged = window.innerWidth !== width;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // No celular a barra de endereço muda só a altura ao rolar:
      // nesse caso mantém os flocos para a neve não "pular".
      if (widthChanged) {
        const total = Math.round(Math.min(110, Math.max(35, width / 9)));
        flakes = Array.from({ length: total }, () => makeFlake(true));
      }
    };

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#ffffff";

      for (const flake of flakes) {
        flake.phase += dt * 0.9;
        flake.y += flake.speed * dt;
        flake.x += Math.sin(flake.phase) * flake.drift * dt;

        if (flake.y - flake.r > height) {
          Object.assign(flake, makeFlake(false));
        }
        if (flake.x > width + 5) flake.x = -5;
        if (flake.x < -5) flake.x = width + 5;

        ctx.globalAlpha = flake.opacity;
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    };

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(frame);
      } else if (!reduceMotion) {
        last = performance.now();
        frame = requestAnimationFrame(draw);
      }
    };

    resize();

    if (reduceMotion) {
      // Sem animação: desenha só uma "nevasca parada" bem sutil.
      draw(performance.now());
      cancelAnimationFrame(frame);
    } else {
      frame = requestAnimationFrame(draw);
    }

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
    />
  );
}
