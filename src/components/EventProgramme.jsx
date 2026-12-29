import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ScrollText } from 'lucide-react';
import invitationData from '../data/invitationData';

/**
 * Collapsible Order of Proceedings timeline powered by central invitationData.
 */
export default function EventProgramme() {
  const [isOpen, setIsOpen] = useState(false);
  const { eventProgramme } = invitationData;

  if (!eventProgramme || eventProgramme.length === 0) return null;

  return (
    <section className="inv-section" aria-label="Order of Proceedings">
      <button
        type="button"
        className="programme-toggle"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="order-of-proceedings-panel"
      >
        <span className="programme-toggle__left">
          <ScrollText size={18} strokeWidth={1.6} className="programme-toggle__icon" aria-hidden="true" />
          <span>
            <span className="programme-toggle__title">Order of Proceedings</span>
            <span className="programme-toggle__meta">
              {isOpen ? 'Hide ceremony schedule' : 'View ceremony schedule'} • {eventProgramme.length} sessions
            </span>
          </span>
        </span>
        <ChevronDown
          size={18}
          strokeWidth={1.7}
          className={`programme-toggle__chevron ${isOpen ? 'programme-toggle__chevron--open' : ''}`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id="order-of-proceedings-panel"
            className="programme-list-wrap"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            <ol className="programme-list">
              {eventProgramme.map((item, idx) => (
                <li key={`${item.time}-${idx}`} className="programme-row">
                  <span className="programme-row__time">{item.time}</span>
                  <span className="programme-row__title">{item.title}</span>
                  {item.description && (
                    <span className="programme-row__desc">{item.description}</span>
                  )}
                </li>
              ))}
            </ol>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
