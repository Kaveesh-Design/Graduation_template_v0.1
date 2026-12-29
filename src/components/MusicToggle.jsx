import { Volume2, VolumeX } from 'lucide-react';

/**
 * Refined champagne-gold audio toggle button for the ambient graduation music.
 */
export default function MusicToggle({ isPlaying, onToggle }) {
  return (
    <button
      type="button"
      className={`music-toggle-btn ${isPlaying ? 'music-toggle-btn--playing' : ''}`}
      onClick={onToggle}
      aria-label={isPlaying ? 'Mute graduation music' : 'Play graduation music'}
      aria-pressed={isPlaying}
    >
      {isPlaying ? (
        <span className="music-eq" aria-hidden="true">
          <span className="music-eq__bar" />
          <span className="music-eq__bar" />
          <span className="music-eq__bar" />
        </span>
      ) : (
        <VolumeX size={14} strokeWidth={1.7} aria-hidden="true" />
      )}
      <span className="music-toggle-btn__label">
        {isPlaying ? 'Music On' : 'Music Off'}
      </span>
      {isPlaying && <Volume2 size={13} strokeWidth={1.6} aria-hidden="true" className="music-toggle-btn__icon-hide-sm" />}
    </button>
  );
}
