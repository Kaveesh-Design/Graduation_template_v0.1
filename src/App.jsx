import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import FrontPage from './components/FrontPage';
import graduationMusic from './utils/graduationMusic';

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
  const [replayKey, setReplayKey] = useState(0);
  const [musicPlaying, setMusicPlaying] = useState(false);

  // Stop audio cleanly if the app unmounts
  useEffect(() => {
    return () => {
      graduationMusic.stop();
    };
  }, []);

  // Scroll smoothly to top when transitioning between intro and invitation
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [isOpened]);

  const handleOpenInvitation = useCallback(async () => {
    setIsOpened(true);
    // Start matching ambient graduation music on this genuine user interaction
    const started = await graduationMusic.start();
    if (started) setMusicPlaying(true);
  }, []);

  const handleReplaySurprise = useCallback(async () => {
    setIsOpened(false);
    setReplayKey((prev) => prev + 1);
    // Gently restart the graduation music from the beginning for the surprise replay
    graduationMusic.stop();
    const started = await graduationMusic.start();
    setMusicPlaying(Boolean(started));
  }, []);

  const handleToggleMusic = useCallback(async () => {
    const playing = await graduationMusic.toggle();
    setMusicPlaying(playing);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        {!isOpened ? (
          <motion.div
            key={`front-page-${replayKey}`}
            initial={{ opacity: 1 }}
            exit={{
              opacity: 0,
              scale: 1.035,
              filter: 'blur(4px)',
              transition: pageTransition,
            }}
          >
            <FrontPage
              isActive={!isOpened}
              onOpenInvitation={handleOpenInvitation}
              musicPlaying={musicPlaying}
              onToggleMusic={handleToggleMusic}
            />
          </motion.div>
        ) : (
          <motion.div
            key="invitation-page"
            initial={{ opacity: 0, scale: 0.98, y: 16 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              transition: { duration: 0.82, ease: [0.22, 1, 0.36, 1] },
            }}
            exit={{
              opacity: 0,
              scale: 0.985,
              transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
            }}
          >
            <Suspense fallback={<InvitationFallback />}>
              <InvitationPage
                onReplaySurprise={handleReplaySurprise}
                musicPlaying={musicPlaying}
                onToggleMusic={handleToggleMusic}
              />
            </Suspense>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
