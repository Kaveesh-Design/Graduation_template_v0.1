import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import UniversityLogo from './UniversityLogo';
import ConvocationDetails from './ConvocationDetails';
import ParentPasses from './ParentPasses';
import DressCode from './DressCode';
import Countdown from './Countdown';
import EventProgramme from './EventProgramme';
import ShareInvitation from './ShareInvitation';
import invitationData from '../data/invitationData';

/**
 * Minimalist geometric corner filigree SVG for the formal invitation card.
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

const sectionReveal = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

/**
 * Inside Page — Official University Convocation Digital Invitation.
 */
export default function InvitationPage({ onBackToIntro }) {
  const { brandName, headings, messageParagraphs, closing } = invitationData;

  return (
    <div className="invitation-page">
      <div className="linen-light-overlay" aria-hidden="true" />

      <nav className="invitation-topbar" aria-label="Invitation navigation">
        <button
          type="button"
          className="invitation-back-btn"
          onClick={onBackToIntro}
        >
          <ArrowLeft size={14} strokeWidth={1.7} aria-hidden="true" />
          <span>Replay Intro</span>
        </button>

        <span className="invitation-topbar__tag">{brandName}</span>
      </nav>

      <main className="invitation-card">
        <CornerOrnament className="corner-ornament corner-ornament--tl" />
        <CornerOrnament className="corner-ornament corner-ornament--tr" />
        <CornerOrnament className="corner-ornament corner-ornament--bl" />
        <CornerOrnament className="corner-ornament corner-ornament--br" />

        <div className="invitation-card__content">
          {/* Top Section — Logo, University Name, Heading & Common Invitation Message */}
          <motion.header
            className="inv-section inv-section--header"
            initial="hidden"
            animate="visible"
            variants={sectionReveal}
          >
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

          {/* Countdown */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={sectionReveal}
          >
            <Countdown />
          </motion.div>

          {/* Ceremony Details + Venue Map Button */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={sectionReveal}
          >
            <ConvocationDetails />
          </motion.div>

          {/* Accompanying Parents / Guardians Passes */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={sectionReveal}
          >
            <ParentPasses />
          </motion.div>

          {/* Academic Dress Code */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={sectionReveal}
          >
            <DressCode />
          </motion.div>

          {/* Collapsible Order of Proceedings */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={sectionReveal}
          >
            <EventProgramme />
          </motion.div>

          {/* Closing Section & Share Controls */}
          <motion.footer
            className="inv-section inv-closing"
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

            <ShareInvitation />
          </motion.footer>
        </div>
      </main>

      <footer className="invitation-footer">
        Crafted with elegance by {brandName}
      </footer>
    </div>
  );
}
