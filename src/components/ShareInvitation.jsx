import { useState } from 'react';
import { Check, Link2, Share2 } from 'lucide-react';
import invitationData from '../data/invitationData';

/**
 * Native Web Share API trigger with copy-link fallback for sharing across
 * WhatsApp, Telegram, email, and social media.
 */
export default function ShareInvitation() {
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);

  const getUrl = () => (typeof window !== 'undefined' ? window.location.href : '');

  const showTempMessage = (message, isCopied = false) => {
    setFeedback(message);
    setCopied(isCopied);
    window.setTimeout(() => {
      setFeedback('');
      setCopied(false);
    }, 3200);
  };

  const handleCopyLink = async () => {
    const url = getUrl();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const tempInput = document.createElement('input');
        tempInput.value = url;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
      showTempMessage('Invitation link copied to clipboard.', true);
    } catch {
      showTempMessage('Unable to copy link automatically. Please copy the browser URL.');
    }
  };

  const handleShare = async () => {
    const url = getUrl();
    if (navigator.share) {
      try {
        await navigator.share({
          title: invitationData.share.title,
          text: invitationData.share.text,
          url,
        });
        showTempMessage('Thank you for sharing the invitation.');
      } catch (err) {
        if (err && err.name !== 'AbortError') {
          await handleCopyLink();
        }
      }
    } else {
      await handleCopyLink();
    }
  };

  return (
    <div className="share-bar">
      <button
        type="button"
        className="share-btn share-btn--primary"
        onClick={handleShare}
      >
        <Share2 size={15} strokeWidth={1.7} aria-hidden="true" />
        <span>Share Invitation</span>
      </button>

      <button type="button" className="share-btn" onClick={handleCopyLink}>
        {copied ? (
          <Check size={15} strokeWidth={1.8} aria-hidden="true" />
        ) : (
          <Link2 size={15} strokeWidth={1.7} aria-hidden="true" />
        )}
        <span>{copied ? 'Link Copied' : 'Copy Link'}</span>
      </button>

      {feedback && (
        <p className="share-feedback" role="status" aria-live="polite">
          {feedback}
        </p>
      )}
    </div>
  );
}
