import { Users } from 'lucide-react';
import invitationData from '../data/invitationData';

/**
 * Visually distinct section communicating the common two parent/guardian pass policy.
 * Intentionally displays no individual student or parent names.
 */
export default function ParentPasses() {
  const { parentPolicy } = invitationData;

  return (
    <section className="inv-section" aria-labelledby="parent-passes-heading">
      <div className="parent-passes-box">
        <span className="parent-passes__badge">
          <Users size={13} strokeWidth={1.8} aria-hidden="true" />
          <span>Accompanying Guests</span>
        </span>

        <h2 id="parent-passes-heading" className="parent-passes__heading">
          {parentPolicy.heading}
        </h2>

        <p className="parent-passes__desc">{parentPolicy.description}</p>

        <div className="parent-passes__grid" role="list" aria-label="Included guest passes">
          {parentPolicy.passes.map((pass) => (
            <div key={pass.number} className="guest-pass-card" role="listitem">
              <span className="guest-pass-card__seal" aria-hidden="true">
                {pass.number}
              </span>
              <span className="guest-pass-card__label">
                {pass.number} – {pass.label}
              </span>
              <span className="guest-pass-card__meta">Admit One • Gallery Seating</span>
            </div>
          ))}
        </div>

        <p className="parent-passes__limit">{parentPolicy.limitNote}</p>
        {parentPolicy.footerNote && (
          <p className="parent-passes__note">{parentPolicy.footerNote}</p>
        )}
      </div>
    </section>
  );
}
