const { PrismaClient } = require('@prisma/client');
const { nanoid } = require('nanoid');

const prisma = new PrismaClient();
const BASE_URL = process.env.BASE_URL || 'http://localhost:5000';

// ─────────────────────────────────────────────
// POST /api/shorten
// Body: { longUrl: "https://example.com" }
// ─────────────────────────────────────────────
const shortenUrl = async (req, res) => {
  const { longUrl } = req.body;

  try {
    // Check if this longUrl already exists in DB
    const existing = await prisma.url.findFirst({
      where: { longUrl }
    });

    // If already shortened, return the existing one
    if (existing) {
      return res.status(200).json({
        message: 'URL already shortened',
        shortUrl: `${BASE_URL}/${existing.shortCode}`,
        shortCode: existing.shortCode,
        longUrl: existing.longUrl,
        clicks: existing.clicks,
        createdAt: existing.createdAt
      });
    }

    // Generate unique short code like "aB3xYz"
    const shortCode = nanoid(6);

    // Save to database
    const url = await prisma.url.create({
      data: { longUrl, shortCode }
    });

    res.status(201).json({
      message: 'URL shortened successfully',
      shortUrl: `${BASE_URL}/${url.shortCode}`,
      shortCode: url.shortCode,
      longUrl: url.longUrl,
      clicks: url.clicks,
      createdAt: url.createdAt
    });

  } catch (error) {
    console.error('shortenUrl error:', error);
    res.status(500).json({ error: 'Failed to shorten URL' });
  }
};

// ─────────────────────────────────────────────
// GET /:code
// Redirects to original URL
// ─────────────────────────────────────────────
const redirectUrl = async (req, res) => {
  const { code } = req.params;

  try {
    const url = await prisma.url.findUnique({
      where: { shortCode: code }
    });

    if (!url) {
      return res.status(404).json({ error: 'Short URL not found' });
    }

    // Increment click count
    await prisma.url.update({
      where: { shortCode: code },
      data: { clicks: { increment: 1 } }   // cleaner than clicks + 1
    });

    // 301 = permanent redirect (cached by browser)
    // 302 = temporary redirect (not cached) ← better for tracking clicks
    res.redirect(302, url.longUrl);

  } catch (error) {
    console.error('redirectUrl error:', error);
    res.status(500).json({ error: 'Failed to redirect' });
  }
};

// ─────────────────────────────────────────────
// GET /api/urls
// Returns all URLs (newest first)
// ─────────────────────────────────────────────
const getAllUrls = async (req, res) => {
  try {
    const urls = await prisma.url.findMany({
      orderBy: { createdAt: 'desc' }
    });

    res.status(200).json({
      count: urls.length,
      urls
    });

  } catch (error) {
    console.error('getAllUrls error:', error);
    res.status(500).json({ error: 'Failed to fetch URLs' });
  }
};

// ─────────────────────────────────────────────
// GET /api/urls/:code
// Returns stats for one short URL
// ─────────────────────────────────────────────
const getUrlStats = async (req, res) => {
  const { code } = req.params;

  try {
    const url = await prisma.url.findUnique({
      where: { shortCode: code }
    });

    if (!url) {
      return res.status(404).json({ error: 'URL not found' });
    }

    res.status(200).json({
      shortUrl: `${BASE_URL}/${url.shortCode}`,
      longUrl: url.longUrl,
      clicks: url.clicks,
      createdAt: url.createdAt,
      updatedAt: url.updatedAt
    });

  } catch (error) {
    console.error('getUrlStats error:', error);
    res.status(500).json({ error: 'Failed to fetch URL stats' });
  }
};

// ─────────────────────────────────────────────
// DELETE /api/urls/:code
// Deletes a short URL
// ─────────────────────────────────────────────
const deleteUrl = async (req, res) => {
  const { code } = req.params;

  try {
    const url = await prisma.url.findUnique({
      where: { shortCode: code }
    });

    if (!url) {
      return res.status(404).json({ error: 'URL not found' });
    }

    await prisma.url.delete({
      where: { shortCode: code }
    });

    res.status(200).json({ message: 'URL deleted successfully' });

  } catch (error) {
    console.error('deleteUrl error:', error);
    res.status(500).json({ error: 'Failed to delete URL' });
  }
};

module.exports = {
  shortenUrl,
  redirectUrl,
  getAllUrls,
  getUrlStats,
  deleteUrl
};