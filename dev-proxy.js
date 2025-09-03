const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const cors = require('cors');

const app = express();
const PORT = 5000; // Updated to match the new API_BASE_URL

// Enable CORS for all routes
app.use(cors({
  origin: ['http://localhost:8081', 'http://127.0.0.1:8081'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Origin', 'Accept']
}));

// Proxy middleware configuration for TikTok
const tiktokProxyOptions = {
  target: 'https://www.bitebit.hu',
  changeOrigin: true,
  secure: true,
  pathRewrite: {
    '^/tiktok-recipe': '/api/v1/tiktok-recipe-upload' // Map new endpoint to old one
  },
  onProxyReq: (proxyReq, req, res) => {
    console.log(`Proxying ${req.method} ${req.path} to ${tiktokProxyOptions.target}${req.path}`);
  },
  onProxyRes: (proxyRes, req, res) => {
    console.log(`Received ${proxyRes.statusCode} for ${req.path}`);
  },
  onError: (err, req, res) => {
    console.error('Proxy error:', err);
    res.status(500).json({ error: 'Proxy error', message: err.message });
  }
};

// Proxy middleware configuration for YouTube
const youtubeProxyOptions = {
  target: 'https://www.bitebit.hu',
  changeOrigin: true,
  secure: true,
  pathRewrite: {
    '^/youtube-recipe': '/api/v1/youtube-recipe-upload' // Map new endpoint to old one
  },
  onProxyReq: (proxyReq, req, res) => {
    console.log(`Proxying ${req.method} ${req.path} to ${youtubeProxyOptions.target}${req.path}`);
  },
  onProxyRes: (proxyRes, req, res) => {
    console.log(`Received ${proxyRes.statusCode} for ${req.path}`);
  },
  onError: (err, req, res) => {
    console.error('Proxy error:', err);
    res.status(500).json({ error: 'Proxy error', message: err.message });
  }
};

// Apply proxy to the new endpoint structure
app.use('/tiktok-recipe', createProxyMiddleware(tiktokProxyOptions));
app.use('/youtube-recipe', createProxyMiddleware(youtubeProxyOptions));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'CORS Proxy Server Running', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 CORS Proxy Server running on http://localhost:${PORT}`);
  console.log(`📡 Proxying API requests to https://www.bitebit.hu`);
  console.log(`🔒 CORS enabled for localhost:8081`);
  console.log(`💡 Use http://localhost:${PORT}/tiktok-recipe for TikTok`);
  console.log(`💡 Use http://localhost:${PORT}/youtube-recipe for YouTube`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down CORS Proxy Server...');
  process.exit(0);
});
