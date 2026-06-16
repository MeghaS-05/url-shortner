import { useState } from 'react';

function UrlCard({ url, index, onDelete }) {
  const [copied, setCopied] = useState(false);
  const shortUrl = `${import.meta.env.VITE_API_URL}/${url.shortCode}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="ticket">
      <span className="ticket-num">{String(index + 1).padStart(3, '0')}</span>
      <div className="ticket-divider" />

      <div className="ticket-body">
        <a
          href={url.longUrl}
          target="_blank"
          rel="noreferrer"
          className="ticket-long"
        >
          {url.longUrl}
        </a>
        <a
          href={shortUrl}
          target="_blank"
          rel="noreferrer"
          className="ticket-short"
        >
          {shortUrl.replace(/^https?:\/\//, '')}
        </a>
      </div>

      <span className="ticket-clicks">{url.clicks} clicks</span>

      <div className="ticket-actions">
        <button onClick={handleCopy} className={`ticket-btn ${copied ? 'copied' : ''}`}>
          {copied ? 'copied' : 'copy'}
        </button>
        <button onClick={() => onDelete(url.shortCode)} className="ticket-btn danger">
          delete
        </button>
      </div>
    </div>
  );
}

export default UrlCard;
