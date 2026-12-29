import { motion } from 'framer-motion';
import { ArrowLeft, GraduationCap, RotateCcw } from 'lucide-react';
import UniversityLogo from './UniversityLogo';
import ConvocationDetails from './ConvocationDetails';
import ParentPasses from './ParentPasses';
import DressCode from './DressCode';
import Countdown from './Countdown';
import EventProgramme from './EventProgramme';
import MusicToggle from './MusicToggle';
import invitationData from '../data/invitationData';

/**
 * Minimalist geometric corner filigree SVG for the formal header card.
 */
function CornerOrnament({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M2 34 L2 2 L34 2" stroke="currentColor" strokeWidth="1.2" />
      <path d="M7 22 L7 7 L22 7" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.7" />
      <circle cx="7" cy="7" r="1.8" fill="currentColor" />
    </svg>
  );
}

/**
 * Decorative antique champagne-gold wax seal crest inspired by the reference photo.
 */
function WaxSealBadge() {
  return (
    <div className="wax-seal" aria-hidden="true">
      <div className="wax-seal__inner">
        <GraduationCap size={18} strokeWidth={1.6} />
      </div>
    </div>
  );
}

const sectionReveal = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
  },
};

/**
 * Inside Page — Official University Convocation Digital Invitation.
 * Each section floats as its own translucent ivory card directly over the
 * sunlit linen, books, papers, and diploma background so the imagery breathes
 * cleanly between and behind every card.
 */
export default function InvitationPage({
  onReplaySurprise,
  musicPlaying = false,
  onToggleMusic,
}) {
  const {
    brandName,
    headings,
    messageParagraphs,
    closing,
    replayButtonLabel,
    replayCaption,
  } = invitationData;

  return (
    <div className="invitation-page">
      {/* Matching photorealistic graduation background image */}
      <div className="invitation-page__bg-img" aria-hidden="true" />
      <div className="linen-light-overlay" aria-hidden="true" />

      <nav className="invitation-topbar" aria-label="Invitation navigation">
        <button
          type="button"
          className="invitation-back-btn"
          onClick={onReplaySurprise}
        >
          <ArrowLeft size={14} strokeWidth={1.7} aria-hidden="true" />
          <span>Back</span>
        </button>

        <span className="invitation-topbar__tag">{brandName}</span>

        <MusicToggle isPlaying={musicPlaying} onToggle={onToggleMusic} />
      </nav>

      <main className="invitation-stack">
        {/* Card 1 — University Identity, Wax Seal, Heading & Common Invitation Message */}
        <motion.header
          className="floating-card floating-card--header"
          initial="hidden"
          animate="visible"
          variants={sectionReveal}
        >
          <WaxSealBadge />
          <CornerOrnament className="corner-ornament corner-ornament--tl" />
          <CornerOrnament className="corner-ornament corner-ornament--tr" />
          <CornerOrnament className="corner-ornament corner-ornament--bl" />
          <CornerOrnament className="corner-ornament corner-ornament--br" />

          <UniversityLogo />

          <div className="gold-divider" aria-hidden="true">
            <span className="gold-divider__line gold-divider__line--left" />
            <span className="gold-divider__diamond" />
            <span className="gold-divider__line gold-divider__line--right" />
          </div>

          <div className="inv-header__title-wrap">
            <p className="inv-header__script" aria-hidden="true">
              {headings.scriptTitle}
            </p>
            <h1 className="inv-header__title">{headings.mainTitle}</h1>
            <p className="inv-header__subtitle">{headings.subtitle}</p>
            {headings.cohortLabel && (
              <p className="inv-header__cohort">{headings.cohortLabel}</p>
            )}
          </div>

          <div className="gold-divider" aria-hidden="true">
            <span className="gold-divider__line gold-divider__line--left" />
            <span className="gold-divider__diamond" />
            <span className="gold-divider__line gold-divider__line--right" />
          </div>

          <div className="inv-message">
            {messageParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </motion.header>

        {/* Card 2 — Countdown */}
        <motion.div
          className="floating-card"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionReveal}
        >
          <Countdown />
        </motion.div>

        {/* Card 3 — Ceremony Details + Venue Map Button */}
        <motion.div
          className="floating-card"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={sectionReveal}
        >
          <ConvocationDetails />
        </motion.div>

        {/* Card 4 — Accompanying Parents / Guardians Passes */}
        <motion.div
          className="floating-card floating-card--passes"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={sectionReveal}
        >
          <ParentPasses />
        </motion.div>

        {/* Card 5 — Academic Dress Code */}
        <motion.div
          className="floating-card"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={sectionReveal}
        >
          <DressCode />
        </motion.div>

        {/* Card 6 — Collapsible Order of Proceedings */}
        <motion.div
          className="floating-card floating-card--compact"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={sectionReveal}
        >
          <EventProgramme />
        </motion.div>

        {/* Card 7 — Closing Section & Replay Surprise Button */}
        <motion.footer
          className="floating-card inv-closing"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionReveal}
        >
          <p className="inv-closing__primary">{closing.primary}</p>
          <p className="inv-closing__secondary">{closing.secondary}</p>

          <div className="gold-divider" aria-hidden="true">
            <span className="gold-divider__line gold-divider__line--left" />
            <span className="gold-divider__diamond" />
            <span className="gold-divider__line gold-divider__line--right" />
          </div>

          <p className="inv-closing__regards">{closing.regards}</p>
          <p className="inv-closing__signoff">{closing.signOff}</p>

          <div className="replay-surprise-wrap">
            <button
              type="button"
              className="replay-surprise-btn"
              onClick={onReplaySurprise}
            >
              <RotateCcw
                size={15}
                strokeWidth={1.7}
                className="replay-surprise-btn__icon"
                aria-hidden="true"
              />
              <span>{replayButtonLabel || 'Replay Surprise'}</span>
            </button>
            {replayCaption && (
              <p className="replay-surprise-caption">{replayCaption}</p>
            )}
          </div>
        </motion.footer>
      </main>

      <footer className="invitation-footer">
        Crafted with elegance by {brandName}
      </footer>
    </div>
  );
}
