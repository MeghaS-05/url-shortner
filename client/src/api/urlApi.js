import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL + '/api'
});

// POST /api/shorten
export const shortenUrl = async (longUrl) => {
  const res = await API.post('/shorten', { longUrl });
  return res.data;
};

// GET /api/urls
export const getAllUrls = async () => {
  const res = await API.get('/urls');
  return res.data;
};

// DELETE /api/urls/:code
export const deleteUrl = async (code) => {
  const res = await API.delete(`/urls/${code}`);
  return res.data;
};
