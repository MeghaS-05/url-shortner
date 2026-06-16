import UrlCard from './UrlCard';

function UrlList({ urls, loading, onDelete }) {
  return (
    <div className="list-wrap">
      <div className="list-heading">
        <h2>your links</h2>
        {!loading && <span className="list-count">{urls.length} total</span>}
      </div>

      {loading && <div className="loading-state">loading...</div>}

      {!loading && urls.length === 0 && (
        <div className="empty-state">
          no links yet — paste one above to take the first ticket
        </div>
      )}

      {!loading &&
        urls.map((url, i) => (
          <UrlCard key={url.id} url={url} index={i} onDelete={onDelete} />
        ))}
    </div>
  );
}

export default UrlList;
