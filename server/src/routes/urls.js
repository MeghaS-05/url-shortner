const express = require('express');
const router = express.Router();
const {
  shortenUrl,
  getAllUrls,
  getUrlStats,
  deleteUrl
} = require('../controllers/urlController');
const validate = require('../middleware/validate');

// POST   /api/shorten        → create short URL
router.post('/shorten', validate, shortenUrl);

// GET    /api/urls            → get all URLs
router.get('/urls', getAllUrls);

// GET    /api/urls/:code      → get stats for one URL
router.get('/urls/:code', getUrlStats);

// DELETE /api/urls/:code      → delete a URL
router.delete('/urls/:code', deleteUrl);

module.exports = router;