import express from 'express';
import { createProxyMiddleware } from 'http-proxy-middleware';
import cors from 'cors';

const app = express();
const PORT = 5001;

// Enable CORS for all routes
app.use(cors({
  origin: '*',  // Allow all origins (dev only)
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Origin', 'Accept'],
  credentials: true,  // Note: credentials won't work with origin '*'
}));



// Parse JSON bodies
app.use(express.json());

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

// Manual route for POST with custom logic for tiktok
app.post('/tiktok-recipe', async (req, res) => {
  try {
    const response = await fetch('https://www.bitebit.hu/api/v1/tiktok-recipe-upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body)
    });
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});


// Apply proxy to the new endpoint structure, the proxy server will handle it automatically, as a fallback if the manual route is not working. 
app.use('/tiktok-recipe', createProxyMiddleware(tiktokProxyOptions));
app.use('/youtube-recipe', createProxyMiddleware(youtubeProxyOptions));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'CORS Proxy Server Running', timestamp: new Date().toISOString() });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'BiteBit Proxy Server is running!',
    endpoints: {
      'GET /health': 'Health check',
      'POST /tiktok-recipe': 'TikTok recipe extraction',
      'POST /youtube-recipe': 'YouTube recipe extraction'
    }
  });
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
