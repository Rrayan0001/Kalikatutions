'use client';

import { useState, useEffect, useMemo } from 'react';
import styles from './WelcomeAnimation.module.css';

interface Particle {
  id: number;
  left: string;
  top: string;
  delay: string;
  size: number;
}

export default function WelcomeAnimation() {
  const [phase, setPhase] = useState<'animate' | 'exit' | 'done'>('animate');

  // Generate particles once (deterministic seed-like approach via useMemo)
  const particles = useMemo<Particle[]>(() => {
    const pts: Particle[] = [];
    for (let i = 0; i < 30; i++) {
      pts.push({
        id: i,
        left: `${(i * 37 + 13) % 100}%`,
        top: `${(i * 53 + 7) % 100}%`,
        delay: `${(i * 0.12).toFixed(2)}s`,
        size: 2 + (i % 4),
      });
    }
    return pts;
  }, []);

  const handleEnter = () => {
    setPhase('exit');
    setTimeout(() => setPhase('done'), 900);
  };

  // Auto-dismiss after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      handleEnter();
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  // Allow pressing Enter or Space to dismiss early
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === 'Enter' || e.key === ' ') && phase === 'animate') {
        handleEnter();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      className={`${styles.overlay} ${phase === 'exit' ? styles.exit : ''}`}
      aria-label="Welcome animation"
    >
      {/* Upward Sliding Curtain */}
      <div className={styles.curtain} />

      {/* Golden particles */}
      <div className={styles.particleCanvas}>
        {particles.map((p) => (
          <div
            key={p.id}
            className={styles.particle}
            style={{
              left: p.left,
              top: p.top,
              animationDelay: p.delay,
              width: p.size,
              height: p.size,
            }}
          />
        ))}
      </div>

      {/* Main Content (Logo + Glow) */}
      <div className={styles.contentWrapper}>
        {/* Glow */}
        <div className={styles.glow} />

        {/* Main SVG with mask animation */}
        <div className={styles.svgContainer}>
          <svg
            className={styles.logoSvg}
            viewBox="0 0 700 200"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {/* Mask for main "KALIKA" text — expanding circle */}
              <mask id="kalika-mask">
                <rect width="100%" height="100%" fill="black" />
                <circle
                  cx="350"
                  cy="80"
                  r="0"
                  fill="white"
                  className={styles.maskCircle}
                />
              </mask>

              {/* Mask for subtitle — horizontal wipe */}
              <mask id="subtitle-mask">
                <rect width="100%" height="100%" fill="black" />
                <rect
                  x="100"
                  y="130"
                  width="0"
                  height="60"
                  fill="white"
                  className={styles.subtitleMaskRect}
                />
              </mask>
            </defs>

            {/* "KALIKA" text with mask applied */}
            <text
              x="350"
              y="95"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#3d2314"
              fontFamily="'Playfair Display', serif"
              fontSize="110"
              fontWeight="700"
              letterSpacing="6"
              mask="url(#kalika-mask)"
            >
              KALIKA
            </text>

            {/* Subtitle text with mask */}
            <text
              x="350"
              y="152"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#b08648"
              fontFamily="'Playfair Display', sans-serif"
              fontSize="20"
              letterSpacing="8"
              mask="url(#subtitle-mask)"
            >
              AFTER SCHOOL PREPARATION
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}
