"use client";

import { useEffect, useRef } from "react";

type Snowflake = {
  x: number;
  y: number;
  radius: number;
  velocityY: number;
  gravity: number;
  terminalVelocity: number;
  drift: number;
  phase: number;
  opacity: number;
};

const CELL_SIZE = 4;
const START_DELAY_MS = 3000;

export default function SnowFall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!canvas || !context) {
      return;
    }

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let width = 0;
    let height = 0;
    let snowHeight: number[] = [];
    let flakes: Snowflake[] = [];
    let animationFrame = 0;
    let startTimer = 0;
    let started = false;
    let lastFrame = 0;
    let spawnRemainder = 0;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    const drawSnow = () => {
      if (snowHeight.length === 0 || width === 0 || height === 0) {
        return;
      }

      context.beginPath();
      context.moveTo(0, height);
      context.lineTo(0, height - snowHeight[0]);

      for (let index = 1; index < snowHeight.length; index += 1) {
        const previousX = (index - 1) * CELL_SIZE;
        const x = Math.min(index * CELL_SIZE, width);
        const previousY = height - snowHeight[index - 1];
        const y = height - snowHeight[index];

        context.quadraticCurveTo(
          previousX,
          previousY,
          (previousX + x) / 2,
          (previousY + y) / 2,
        );
      }

      context.lineTo(width, height);
      context.closePath();

      const gradient = context.createLinearGradient(
        0,
        height * 0.78,
        0,
        height,
      );
      gradient.addColorStop(0, "rgba(255, 255, 255, 0.96)");
      gradient.addColorStop(1, "rgba(219, 234, 254, 0.88)");
      context.fillStyle = gradient;
      context.fill();
    };

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const previousSnowHeight = snowHeight;
      width = bounds.width;
      height = bounds.height;

      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const cellCount = Math.ceil(width / CELL_SIZE) + 1;
      snowHeight = Array.from({ length: cellCount }, (_, index) => {
        if (previousSnowHeight.length === 0) {
          return 0;
        }

        const previousIndex = Math.round(
          (index / Math.max(cellCount - 1, 1)) *
            (previousSnowHeight.length - 1),
        );
        return previousSnowHeight[previousIndex] ?? 0;
      });

      if (started && motionPreference.matches) {
        context.clearRect(0, 0, width, height);
        drawSnow();
      }
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas.parentElement ?? canvas);
    resize();

    const addSnow = (flake: Snowflake) => {
      const index = Math.min(
        Math.floor(flake.x / CELL_SIZE),
        snowHeight.length - 1,
      );
      const amount = flake.radius * 0.62;

      snowHeight[index] = Math.min(
        snowHeight[index] + amount,
        height * 0.22,
      );
      if (index > 0) {
        snowHeight[index - 1] = Math.min(
          snowHeight[index - 1] + amount * 0.28,
          height * 0.22,
        );
      }
      if (index < snowHeight.length - 1) {
        snowHeight[index + 1] = Math.min(
          snowHeight[index + 1] + amount * 0.28,
          height * 0.22,
        );
      }
    };

    const animate = (time: number) => {
      const delta = lastFrame
        ? Math.min((time - lastFrame) / 1000, 0.05)
        : 1 / 60;
      lastFrame = time;
      spawnRemainder += delta * Math.min(42, Math.max(12, width / 24));

      while (spawnRemainder >= 1 && flakes.length < 180) {
        flakes.push({
          x: Math.random() * width,
          y: -3,
          radius: 1 + Math.random() * 2.2,
          velocityY: 4 + Math.random() * 10,
          gravity: 22 + Math.random() * 24,
          terminalVelocity: 65 + Math.random() * 35,
          drift: -9 + Math.random() * 18,
          phase: Math.random() * Math.PI * 2,
          opacity: 0.55 + Math.random() * 0.45,
        });
        spawnRemainder -= 1;
      }

      context.clearRect(0, 0, width, height);
      drawSnow();

      flakes = flakes.filter((flake) => {
        flake.velocityY = Math.min(
          flake.velocityY + flake.gravity * delta,
          flake.terminalVelocity,
        );
        flake.y += flake.velocityY * delta;
        flake.x +=
          (flake.drift + Math.sin(time / 850 + flake.phase) * 9) * delta;

        if (flake.x < -flake.radius || flake.x > width + flake.radius) {
          return false;
        }

        const index = Math.floor(flake.x / CELL_SIZE);
        const surfaceY = height - (snowHeight[index] ?? 0);

        if (flake.y + flake.radius >= surfaceY) {
          addSnow(flake);
          return false;
        }

        context.globalAlpha = flake.opacity;
        context.fillStyle = "#fff";
        context.beginPath();
        context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        context.fill();
        return true;
      });
      context.globalAlpha = 1;

      animationFrame = window.requestAnimationFrame(animate);
    };

    startTimer = window.setTimeout(() => {
      started = true;

      if (motionPreference.matches) {
        snowHeight.fill(Math.min(8, height * 0.035));
        drawSnow();
        return;
      }

      animationFrame = window.requestAnimationFrame(animate);
    }, START_DELAY_MS);

    return () => {
      window.clearTimeout(startTimer);
      window.cancelAnimationFrame(animationFrame);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}