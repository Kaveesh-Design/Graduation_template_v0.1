import { useState } from 'react';
import { GraduationCap } from 'lucide-react';
import invitationData from '../data/invitationData';

/**
 * Displays the configurable university crest/logo centred above the university name.
 * If `/public/assets/university-logo.png` is not available yet, renders an elegant
 * placeholder emblem with a subtle replacement instruction.
 */
export default function UniversityLogo() {
  const [logoError, setLogoError] = useState(false);
  const { universityLogo, universityName, universitySubtitle } = invitationData;

  const showPlaceholder = !universityLogo || logoError;

  return (
    <div className="university-logo">
      {showPlaceholder ? (
        <>
          <div className="university-logo__placeholder" aria-label="University crest placeholder">
            <GraduationCap size={32} strokeWidth={1.35} aria-hidden="true" />
          </div>
          <p className="university-logo__placeholder-note">
            Replace with logo at <code>public/assets/university-logo.png</code>
          </p>
        </>
      ) : (
        <div className="university-logo__frame">
          <img
            src={universityLogo}
            alt={`${universityName} logo`}
            className="university-logo__img"
            onError={() => setLogoError(true)}
          />
        </div>
      )}

      <p className="university-name">{universityName}</p>
      {universitySubtitle && (
        <p className="university-subtitle">{universitySubtitle}</p>
      )}
    </div>
  );
}
