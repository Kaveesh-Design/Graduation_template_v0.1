import { useEffect, useState } from 'react';
import invitationData from '../data/invitationData';

function computeTimeLeft(targetISO) {
  const targetMs = new Date(targetISO).getTime();
  if (Number.isNaN(targetMs)) {
    return { isPast: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { isPast: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    isPast: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function pad(num) {
  return String(num).padStart(2, '0');
}

/**
 * Live countdown to the configured ceremony date/time.
 * Displays a graceful completed-event message if the date has passed.
 */
export default function Countdown() {
  const { eventDateISO, countdown } = invitationData;
  const [timeLeft, setTimeLeft] = useState(() => computeTimeLeft(eventDateISO));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(eventDateISO));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [eventDateISO]);

  return (
    <section className="inv-section" aria-labelledby="countdown-heading">
      <h2 id="countdown-heading" className="inv-section-heading">
        {countdown.heading}
      </h2>
      <p className="inv-section-subtitle">
        {timeLeft.isPast ? 'Thank you for celebrating with us' : invitationData.graduationDate}
      </p>

      {timeLeft.isPast ? (
        <div className="countdown-completed" role="status">
          <p className="countdown-completed__title">{countdown.completedTitle}</p>
          <p className="countdown-completed__text">{countdown.completedMessage}</p>
        </div>
      ) : (
        <div className="countdown-grid" aria-live="polite">
          <div className="countdown-tile">
            <span className="countdown-tile__value">{pad(timeLeft.days)}</span>
            <span className="countdown-tile__label">Days</span>
          </div>
          <div className="countdown-tile">
            <span className="countdown-tile__value">{pad(timeLeft.hours)}</span>
            <span className="countdown-tile__label">Hours</span>
          </div>
          <div className="countdown-tile">
            <span className="countdown-tile__value">{pad(timeLeft.minutes)}</span>
            <span className="countdown-tile__label">Minutes</span>
          </div>
          <div className="countdown-tile">
            <span className="countdown-tile__value">{pad(timeLeft.seconds)}</span>
            <span className="countdown-tile__label">Seconds</span>
          </div>
        </div>
      )}
    </section>
  );
}
