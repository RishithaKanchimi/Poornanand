'use client';

import { useEffect, useRef } from 'react';

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const setCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    // Particle class for paint splatter effect
    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;
      opacity: number;
      fadeSpeed: number;

      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 30 + 1;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;

        // Artistic color palette
        const colors = [
          'rgba(139, 92, 246, ', // purple
          'rgba(236, 72, 153, ', // pink
          'rgba(251, 146, 60, ', // orange
          'rgba(34, 197, 94, ', // green
          'rgba(59, 130, 246, ', // blue
          'rgba(168, 85, 247, ', // violet
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.opacity = Math.random() * 0.3 + 0.1;
        this.fadeSpeed = Math.random() * 0.001 + 0.0005;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Fade in and out
        this.opacity += this.fadeSpeed;
        if (this.opacity >= 0.4 || this.opacity <= 0.05) {
          this.fadeSpeed = -this.fadeSpeed;
        }

        // Wrap around edges
        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
      }

      draw() {
        if (!ctx) return;
        ctx.fillStyle = this.color + this.opacity + ')';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Brush stroke class
    class BrushStroke {
      x: number;
      y: number;
      length: number;
      angle: number;
      color: string;
      opacity: number;
      width: number;

      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.length = Math.random() * 100 + 50;
        this.angle = Math.random() * Math.PI * 2;

        const colors = [
          'rgba(139, 92, 246, ',
          'rgba(236, 72, 153, ',
          'rgba(251, 146, 60, ',
          'rgba(34, 197, 94, ',
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.opacity = Math.random() * 0.05 + 0.02;
        this.width = Math.random() * 2 + 1;
      }

      draw() {
        if (!ctx) return;
        ctx.strokeStyle = this.color + this.opacity + ')';
        ctx.lineWidth = this.width;
        ctx.lineCap = 'square';

        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(
          this.x + Math.cos(this.angle) * this.length,
          this.y + Math.sin(this.angle) * this.length
        );
        ctx.stroke();
      }
    }

    // Create particles and brush strokes
    const particles: Particle[] = [];
    const brushStrokes: BrushStroke[] = [];

    for (let i = 0; i < 80; i++) {
      particles.push(new Particle());
    }

    for (let i = 0; i < 15; i++) {
      brushStrokes.push(new BrushStroke());
    }

    // Animation loop
    const animate = () => {
      // Create a subtle gradient background
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      // gradient.addColorStop(0, '#0f0f1e');
      // gradient.addColorStop(0.5, '#1a1a2e');
      // gradient.addColorStop(1, '#16213e');

      gradient.addColorStop(0, '#fefefe');
      gradient.addColorStop(0.3, '#faf9fb');
      gradient.addColorStop(0.6, '#f8f7fa');
      gradient.addColorStop(1, '#f5f3f7');

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw brush strokes (static background texture)
      brushStrokes.forEach(stroke => {
        stroke.draw()
      });

      // Update and draw particles
      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', setCanvasSize);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
      />
      {/* Overlay gradient for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/40" />
    </div>
  );
}