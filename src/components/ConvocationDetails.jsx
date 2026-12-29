import {
  Building2,
  Calendar,
  Clock,
  ExternalLink,
  Hourglass,
  MapPin,
  Shirt,
} from 'lucide-react';
import invitationData from '../data/invitationData';

/**
 * Aligned two-column grid showcasing the six core ceremony details and the
 * configurable Google Maps venue location button.
 */
export default function ConvocationDetails() {
  const {
    graduationDate,
    reportingTime,
    ceremonyTime,
    hallName,
    venue,
    dressCode,
    mapUrl,
    mapButtonLabel,
  } = invitationData;

  const details = [
    {
      id: 'date',
      label: 'Graduation Date',
      value: graduationDate,
      Icon: Calendar,
    },
    {
      id: 'reporting',
      label: 'Reporting Time',
      value: reportingTime,
      Icon: Hourglass,
    },
    {
      id: 'ceremony-time',
      label: 'Ceremony Starting Time',
      value: ceremonyTime,
      Icon: Clock,
    },
    {
      id: 'hall',
      label: 'Hall Name',
      value: hallName,
      Icon: Building2,
    },
    {
      id: 'venue',
      label: 'Venue / University Location',
      value: venue,
      Icon: MapPin,
    },
    {
      id: 'dress',
      label: 'Academic Dress Code',
      value: dressCode,
      Icon: Shirt,
    },
  ];

  return (
    <section className="inv-section" aria-labelledby="ceremony-details-heading">
      <h2 id="ceremony-details-heading" className="inv-section-heading">
        Ceremony Details
      </h2>
      <p className="inv-section-subtitle">
        Please note the essential schedule and venue arrangements
      </p>

      <div className="details-grid">
        {details.map(({ id, label, value, Icon }) => (
          <div key={id} className="detail-item">
            <span className="detail-item__icon" aria-hidden="true">
              <Icon size={17} strokeWidth={1.6} />
            </span>
            <div className="detail-item__body">
              <span className="detail-item__label">{label}</span>
              <span className="detail-item__value">{value}</span>
            </div>
          </div>
        ))}
      </div>

      {mapUrl && (
        <div className="details-actions">
          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-outline-btn"
          >
            <MapPin size={15} strokeWidth={1.7} aria-hidden="true" />
            <span>{mapButtonLabel || 'View Venue Location'}</span>
            <ExternalLink size={13} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
      )}
    </section>
  );
}
