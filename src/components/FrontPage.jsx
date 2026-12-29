import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import GoldenParticles from './GoldenParticles';
import GraduationCap from './GraduationCap';
import invitationData from '../data/invitationData';

/**
 * Delicate corner botanical flourish SVG matching the airy stationery aesthetic.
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
      <path
        d="M110 30 C124 34 138 28 148 16 C132 12 118 18 110 30 Z"
        stroke="#C1A36D"
        strokeWidth="0.9"
        fill="rgba(216,195,154,0.12)"
      />
      <circle cx="52" cy="70" r="2.2" fill="#D8C39A" />
      <circle cx="96" cy="36" r="2" fill="#D8C39A" />
      <circle cx="152" cy="14" r="1.8" fill="#C1A36D" />
    </svg>
  );
}

/**
 * Scene 01–04 Cinematic Front Page.
 * Uses a coordinated GSAP timeline (~7.2s) while keeping the Open Invitation CTA
 * immediately interactive for visitors who wish to proceed right away.
 */
export default function FrontPage({ onOpenInvitation, isActive = true }) {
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

      // Scene 01 – Ambient light & initial particles fade in
      tl.fromTo(
        '.front-page__glow',
        { opacity: 0, scale: 0.94 },
        { opacity: 1, scale: 1, duration: 1.5, ease: 'power2.out' },
        0
      )
        .fromTo(
          '.front-page__topbar',
          { opacity: 0, y: -12 },
          { opacity: 1, y: 0, duration: 1.0 },
          0.2
        )
        // Scene 02 – Graduation cap rises gracefully from below
        .fromTo(
          '.cap-stage',
          { opacity: 0, y: 54, scale: 0.84 },
          { opacity: 1, y: 0, scale: 1, duration: 2.2, ease: 'power2.out' },
          0.45
        )
        .fromTo(
          '.cap-stage__halo',
          { opacity: 0, scale: 0.7 },
          { opacity: 1, scale: 1, duration: 1.9, ease: 'power2.out' },
          0.65
        )
        // Scene 03 – Staggered celebratory typography
        .fromTo(
          '.front-page__eyebrow',
          { opacity: 0, y: 18, letterSpacing: '0.46em' },
          { opacity: 1, y: 0, letterSpacing: '0.34em', duration: 1.2 },
          2.6
        )
        .fromTo(
          '.front-page__heading',
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 1.35 },
          3.25
        )
        .fromTo(
          '.front-page__divider',
          { opacity: 0, scaleX: 0.25 },
          { opacity: 1, scaleX: 1, duration: 1.0 },
          3.95
        )
        .fromTo(
          '.front-page__supporting',
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 1.25 },
          4.35
        )
        .fromTo(
          '.front-page__script',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 1.1 },
          5.0
        )
        // Scene 04 – Button becomes prominent (remains clickable throughout via CSS opacity/pointer-events)
        .to(
          '.open-invitation-btn',
          {
            scale: 1.03,
            boxShadow: '0 14px 36px rgba(168, 139, 87, 0.26)',
            duration: 0.75,
            ease: 'power2.out',
          },
          6.1
        )
        .to(
          '.open-invitation-btn',
          {
            scale: 1,
            duration: 0.55,
            ease: 'power2.inOut',
            onComplete: () => setCtaProminent(true),
          },
          6.85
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
      <div className="front-page__glow" aria-hidden="true" />
      <div className="front-page__shadow-rays" aria-hidden="true" />
      <div className="front-page__frame" aria-hidden="true" />

      <BotanicalCorner className="front-page__corner-svg front-page__corner-svg--tl" />
      <BotanicalCorner className="front-page__corner-svg front-page__corner-svg--br" />

      <GoldenParticles density={42} active={isActive} />

      {/* Top Brand Bar + Skip Intro */}
      <header className="front-page__topbar">
        <div className="front-page__brand">
          <span className="front-page__brand-monogram" aria-hidden="true">
            K&amp;D
          </span>
          <span>{brandName}</span>
        </div>

        <button
          type="button"
          className="front-page__skip-btn"
          onClick={onOpenInvitation}
        >
          {intro.skipLabel}
        </button>
      </header>

      {/* Main Centerpiece */}
      <main className="front-page__center">
        <div className="cap-stage">
          <div className="cap-stage__halo" aria-hidden="true" />
          <GraduationCap active={isActive} />
          <div className="cap-stage__shadow" aria-hidden="true" />
        </div>

        <div className="front-page__text">
          <p className="front-page__eyebrow">{intro.eyebrow}</p>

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

      <footer className="front-page__footer">
        {universityName}
      </footer>
    </section>
  );
}
