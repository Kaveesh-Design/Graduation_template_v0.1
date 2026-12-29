import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, Sparkles } from 'lucide-react';
import GoldenParticles from './GoldenParticles';
import GraduationCap from './GraduationCap';
import MusicToggle from './MusicToggle';
import invitationData from '../data/invitationData';

/**
 * Delicate concentric laurel-accent halo ring SVG behind the 3D mortarboard.
 */
function GoldenHaloRing() {
  return (
    <svg
      className="cap-stage__ring"
      viewBox="0 0 320 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle
        cx="160"
        cy="160"
        r="128"
        stroke="url(#haloGoldGrad)"
        strokeWidth="0.9"
        strokeDasharray="6 8"
      />
      <circle
        cx="160"
        cy="160"
        r="142"
        stroke="rgba(193, 163, 109, 0.25)"
        strokeWidth="0.6"
      />
      <circle cx="160" cy="32" r="2.8" fill="#D4B87F" />
      <circle cx="288" cy="160" r="2.4" fill="#C6A96B" />
      <circle cx="160" cy="288" r="2.8" fill="#D4B87F" />
      <circle cx="32" cy="160" r="2.4" fill="#C6A96B" />
      <defs>
        <linearGradient id="haloGoldGrad" x1="0" y1="0" x2="320" y2="320" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E6D2A8" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#C1A36D" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#E6D2A8" stopOpacity="0.85" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Delicate botanical corner flourish SVG matching the airy stationery aesthetic.
 */
function BotanicalCorner({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 180 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M8 122 C28 84 62 46 138 18"
        stroke="#C1A36D"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M36 86 C26 70 28 54 42 46 C46 62 44 76 36 86 Z"
        stroke="#C1A36D"
        strokeWidth="0.9"
        fill="rgba(216,195,154,0.16)"
      />
      <path
        d="M64 62 C78 68 92 64 100 50 C84 46 72 50 64 62 Z"
        stroke="#C1A36D"
        strokeWidth="0.9"
        fill="rgba(216,195,154,0.14)"
      />
      <path
        d="M78 44 C70 28 74 14 88 8 C92 22 88 34 78 44 Z"
        stroke="#C1A36D"
        strokeWidth="0.9"
        fill="rgba(216,195,154,0.14)"
      />
      <circle cx="52" cy="70" r="2.2" fill="#D8C39A" />
      <circle cx="96" cy="36" r="2" fill="#D8C39A" />
      <circle cx="152" cy="14" r="1.8" fill="#C1A36D" />
    </svg>
  );
}

/**
 * Creative Cinematic Front Page — Scenes 01–04 with silk veil parting,
 * rising 3D mortarboard inside a rotating golden halo ring, staggered
 * gold-foil typography reveal, and ambient graduation music control.
 */
export default function FrontPage({
  onOpenInvitation,
  isActive = true,
  musicPlaying = false,
  onToggleMusic,
}) {
  const containerRef = useRef(null);
  const [ctaProminent, setCtaProminent] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      });

      // Scene 01 – Delicate silk envelope curtains part smoothly to reveal the sunlit stage
      tl.fromTo(
        '.front-curtain__seam',
        { scaleY: 0, opacity: 0.9 },
        { scaleY: 1, opacity: 1, duration: 0.75, ease: 'power2.inOut' },
        0
      )
        .to(
          '.front-curtain__seam',
          { opacity: 0, duration: 0.45 },
          0.75
        )
        .to(
          '.front-curtain--left',
          { xPercent: -102, duration: 1.35, ease: 'power3.inOut' },
          0.65
        )
        .to(
          '.front-curtain--right',
          { xPercent: 102, duration: 1.35, ease: 'power3.inOut' },
          0.65
        )
        .fromTo(
          '.front-page__bg-img',
          { scale: 1.09, opacity: 0.65 },
          { scale: 1.0, opacity: 1, duration: 2.2, ease: 'power2.out' },
          0.35
        )
        .fromTo(
          '.front-page__topbar',
          { opacity: 0, y: -14 },
          { opacity: 1, y: 0, duration: 1.0 },
          1.0
        )
        // Scene 02 – Golden halo ring unfurls & 3D graduation cap rises gracefully
        .fromTo(
          '.cap-stage__halo',
          { opacity: 0, scale: 0.55 },
          { opacity: 1, scale: 1, duration: 1.8, ease: 'power2.out' },
          1.1
        )
        .fromTo(
          '.cap-stage__ring',
          { opacity: 0, scale: 0.65, rotation: -35 },
          { opacity: 0.85, scale: 1, rotation: 0, duration: 2.0, ease: 'power2.out' },
          1.25
        )
        .fromTo(
          '.cap-stage',
          { opacity: 0, y: 64, scale: 0.82 },
          { opacity: 1, y: 0, scale: 1, duration: 2.0, ease: 'power3.out' },
          1.05
        )
        // Scene 03 – Poetic staggered celebratory typography
        .fromTo(
          '.front-page__eyebrow',
          { opacity: 0, y: 18, letterSpacing: '0.48em' },
          { opacity: 1, y: 0, letterSpacing: '0.34em', duration: 1.15 },
          2.65
        )
        .fromTo(
          '.front-page__heading',
          { opacity: 0, y: 26, clipPath: 'inset(0 0 100% 0)' },
          { opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)', duration: 1.3 },
          3.2
        )
        .fromTo(
          '.front-page__divider',
          { opacity: 0, scaleX: 0.15 },
          { opacity: 1, scaleX: 1, duration: 1.0 },
          3.95
        )
        .fromTo(
          '.front-page__supporting',
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 1.15 },
          4.3
        )
        .fromTo(
          '.front-page__script',
          { opacity: 0, y: 14, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 1.1 },
          4.9
        )
        // Scene 04 – Button softly glows into prominence (remains clickable at all times)
        .to(
          '.open-invitation-btn',
          {
            scale: 1.035,
            boxShadow: '0 16px 38px rgba(168, 139, 87, 0.28)',
            duration: 0.72,
            ease: 'power2.out',
          },
          5.8
        )
        .to(
          '.open-invitation-btn',
          {
            scale: 1,
            duration: 0.55,
            ease: 'power2.inOut',
            onComplete: () => setCtaProminent(true),
          },
          6.52
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const { brandName, intro, universityName } = invitationData;

  return (
    <section
      ref={containerRef}
      className="front-page"
      aria-label="Graduation invitation introduction"
    >
      {/* Matching custom linen-silk & botanical background image */}
      <div className="front-page__bg-img" aria-hidden="true" />
      <div className="front-page__glow" aria-hidden="true" />
      <div className="front-page__frame" aria-hidden="true" />

      {/* Opening Silk Curtain Veil */}
      <div className="front-curtain front-curtain--left" aria-hidden="true" />
      <div className="front-curtain front-curtain--right" aria-hidden="true" />
      <div className="front-curtain__seam" aria-hidden="true" />

      <BotanicalCorner className="front-page__corner-svg front-page__corner-svg--tl" />
      <BotanicalCorner className="front-page__corner-svg front-page__corner-svg--br" />

      <GoldenParticles density={48} active={isActive} />

      {/* Top Brand Bar + Music + Skip Intro */}
      <header className="front-page__topbar">
        <div className="front-page__brand">
          <span className="front-page__brand-monogram" aria-hidden="true">
            K&amp;D
          </span>
          <span>{brandName}</span>
        </div>

        <div className="front-page__controls">
          <MusicToggle isPlaying={musicPlaying} onToggle={onToggleMusic} />
          <button
            type="button"
            className="front-page__skip-btn"
            onClick={onOpenInvitation}
          >
            {intro.skipLabel}
          </button>
        </div>
      </header>

      {/* Main Centerpiece */}
      <main className="front-page__center">
        <div className="cap-stage">
          <div className="cap-stage__halo" aria-hidden="true" />
          <GoldenHaloRing />
          <GraduationCap active={isActive} />
          <div className="cap-stage__shadow" aria-hidden="true" />
        </div>

        <div className="front-page__text">
          <p className="front-page__eyebrow">
            <Sparkles size={12} strokeWidth={1.6} aria-hidden="true" />
            <span>{intro.eyebrow}</span>
            <Sparkles size={12} strokeWidth={1.6} aria-hidden="true" />
          </p>

          <h1 className="front-page__heading">{intro.mainHeading}</h1>

          <div className="gold-divider front-page__divider" aria-hidden="true">
            <span className="gold-divider__line gold-divider__line--left" />
            <span className="gold-divider__diamond" />
            <span className="gold-divider__line gold-divider__line--right" />
          </div>

          <p className="front-page__supporting">{intro.supportingHeading}</p>
          <p className="front-page__script" aria-hidden="true">
            {intro.scriptAccent}
          </p>
        </div>

        <div className="front-page__cta-wrap">
          <span
            className={`front-page__cta-ring ${
              ctaProminent ? 'front-page__cta-ring--active' : ''
            }`}
            aria-hidden="true"
          />
          <button
            type="button"
            className="open-invitation-btn"
            onClick={onOpenInvitation}
          >
            <span>{intro.ctaLabel}</span>
            <ArrowRight
              size={16}
              strokeWidth={1.6}
              className="open-invitation-btn__icon"
              aria-hidden="true"
            />
          </button>
        </div>
      </main>

      <footer className="front-page__footer">{universityName}</footer>
    </section>
  );
}
