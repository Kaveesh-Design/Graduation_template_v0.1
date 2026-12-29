import { Award, Clock, GraduationCap, Shirt } from 'lucide-react';
import invitationData from '../data/invitationData';

const iconMap = {
  gown: Shirt,
  hood: GraduationCap,
  footwear: Award,
  collection: Clock,
};

/**
 * Configurable academic dress code guidelines.
 */
export default function DressCode() {
  const { academicDress } = invitationData;

  return (
    <section className="inv-section" aria-labelledby="dress-code-heading">
      <h2 id="dress-code-heading" className="inv-section-heading">
        {academicDress.heading}
      </h2>
      <p className="inv-section-subtitle">{academicDress.subtitle}</p>

      <div className="dress-code-grid">
        {academicDress.items.map((item) => {
          const Icon = iconMap[item.id] || GraduationCap;
          return (
            <article key={item.id} className="dress-code-item">
              <span className="dress-code-item__icon" aria-hidden="true">
                <Icon size={16} strokeWidth={1.65} />
              </span>
              <div>
                <h3 className="dress-code-item__title">{item.title}</h3>
                <p className="dress-code-item__detail">{item.detail}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
