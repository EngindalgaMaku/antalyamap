const fs = require('fs');
const path = require('path');
const express = require('express');

const app = express();

app.disable('x-powered-by');

// CORS middleware for cross-device access
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

app.use(express.json({ limit: '256kb' }));

if (process.env.ENABLE_CSP === '1') {
  app.use((req, res, next) => {
    res.setHeader(
      'Content-Security-Policy',
      "default-src 'self'; base-uri 'self'; object-src 'none'; " +
        "img-src 'self' https: data:; " +
        "font-src 'self' https: data:; " +
        "style-src 'self' https: 'unsafe-inline'; " +
        "script-src 'self' https: 'unsafe-inline' 'unsafe-eval'; " +
        "connect-src 'self' https:;"
    );
    next();
  });
}

const configPath = path.join(__dirname, 'config.json');

function loadConfig() {
  const raw = fs.readFileSync(configPath, 'utf8');
  const cfg = JSON.parse(raw);

  const geminiApiKey = (cfg.geminiApiKey || '').trim();
  const geminiModel = (cfg.geminiModel || 'gemini-1.5-flash').trim();

  if (!geminiApiKey || geminiApiKey === 'PASTE_YOUR_GEMINI_API_KEY_HERE') {
    throw new Error('Missing Gemini API key in config.json (geminiApiKey).');
  }

  return { geminiApiKey, geminiModel };
}

// Block secret config from ever being served
app.get(['/config.json', '/config', '/.env'], (req, res) => {
  res.status(404).send('Not found');
});

// Avoid noisy 404 in browser console if no favicon is present
app.get('/favicon.ico', (req, res) => {
  res.status(204).end();
});

// Serve existing static site
app.use(express.static(__dirname, {
  index: 'index.html',
  setHeaders(res, filePath) {
    // Security: never serve config.json
    if (filePath.endsWith('config.json')) {
      return res.status(404).end();
    }
  }
}));

function normalizePort(value, fallback) {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

function startServer(startPort) {
  const server = app.listen(startPort, '0.0.0.0', () => {
    console.log(`Server running at http://localhost:${startPort}`);
    console.log(`Local network access: http://YOUR_IP:${startPort}`);
  });

  server.on('error', (err) => {
    if (err && err.code === 'EADDRINUSE') {
      const nextPort = startPort + 1;
      console.warn(`Port ${startPort} is in use. Trying ${nextPort}...`);
      startServer(nextPort);
      return;
    }
    throw err;
  });
}

const port = normalizePort(process.env.PORT, 5173);
startServer(port);
