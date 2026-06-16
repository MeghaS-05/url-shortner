import { useState, useEffect } from 'react';
import UrlForm from './components/UrlForm';
import UrlList from './components/UrlList';
import { getAllUrls, deleteUrl } from './api/urlApi';
import './App.css';

function App() {
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUrls();
  }, []);

  const fetchUrls = async () => {
  try {
    const data = await getAllUrls();
    console.log('API DATA:', data);   // temporary debug log
    setUrls(data.urls || []);          // 👈 fallback prevents undefined
  } catch (err) {
    console.error('Failed to fetch URLs', err);
    setUrls([]);                       // 👈 fallback here too
  } finally {
    setLoading(false);
  }
};

  const handleNewUrl = () => {
    fetchUrls();
  };

  const handleDelete = async (code) => {
    try {
      await deleteUrl(code);
      fetchUrls();
    } catch (err) {
      console.error('Failed to delete', err);
    }
  };

  return (
    <div className="page">
      <div className="container">
        <header className="header">
          <div className="header-mark">//</div>
          <h1 className="header-title">snipit</h1>
          <p className="header-sub">paste a long link, take a number, get a short one</p>
        </header>

        <UrlForm onNewUrl={handleNewUrl} />

        <UrlList urls={urls} loading={loading} onDelete={handleDelete} />
      </div>
    </div>
  );
}

export default App;
