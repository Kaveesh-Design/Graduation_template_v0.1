import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import FrontPage from './components/FrontPage';

// Lazy load the formal invitation page for faster initial opening experience
const InvitationPage = lazy(() => import('./components/InvitationPage'));

const pageTransition = {
  duration: 0.72,
  ease: [0.22, 1, 0.36, 1],
};

function InvitationFallback() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'var(--font-academic)',
        fontSize: '1.15rem',
        letterSpacing: '0.16em',
        textTransform: 'uppercase',
        color: 'var(--gold-antique)',
      }}
      role="status"
    >
      Preparing Your Invitation…
    </div>
  );
}

export default function App() {
  const [isOpened, setIsOpened] = useState(false);

  // Scroll smoothly to top when transitioning into the invitation card
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [isOpened]);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        {!isOpened ? (
          <motion.div
            key="front-page"
            initial={{ opacity: 1 }}
            exit={{
              opacity: 0,
              scale: 1.03,
              filter: 'blur(4px)',
              transition: pageTransition,
            }}
          >
            <FrontPage
              isActive={!isOpened}
              onOpenInvitation={() => setIsOpened(true)}
            />
          </motion.div>
        ) : (
          <motion.div
            key="invitation-page"
            initial={{ opacity: 0, scale: 0.985, y: 12 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              transition: { duration: 0.78, ease: [0.22, 1, 0.36, 1] },
            }}
            exit={{
              opacity: 0,
              scale: 0.985,
              transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
            }}
          >
            <Suspense fallback={<InvitationFallback />}>
              <InvitationPage onBackToIntro={() => setIsOpened(false)} />
            </Suspense>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
