import { useState } from 'react';
import { shortenUrl } from '../api/urlApi';

function UrlForm({ onNewUrl }) {
  const [longUrl, setLongUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = await shortenUrl(longUrl);
      setLongUrl('');
      onNewUrl(data);
    } catch (err) {
      setError(err.response?.data?.error || 'something went wrong, try again');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-wrap">
      <form onSubmit={handleSubmit} className="form-row">
        <input
          type="text"
          placeholder="paste a long url..."
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
          className="form-input"
          required
        />
        <button type="submit" disabled={loading} className="form-btn">
          {loading ? 'snipping...' : 'snip it'}
        </button>
      </form>

      {error && <p className="form-error">{error}</p>}
    </div>
  );
}

export default UrlForm;
