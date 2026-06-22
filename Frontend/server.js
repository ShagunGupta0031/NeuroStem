const express = require('express');
const path = require('path');
const app = express();

// Use Render's PORT or default to 5173 for local development
const PORT = process.env.PORT || 5173;
const API_BASE_URL = process.env.API_BASE_URL || '';

app.use(express.static(path.join(__dirname)));

// Serve a dynamic config.js that injects the API base URL
app.get('/config.js', (req, res) => {
    res.type('application/javascript');
    res.charset = 'utf-8';
    const configScript = `window.__API_BASE__="${API_BASE_URL}";console.log('API_BASE set to:', window.__API_BASE__);`;
    console.log(`[Config] Serving API_BASE_URL: ${API_BASE_URL}`);
    res.send(configScript);
});

// Handle all other routes by serving index.html (for client-side routing)
app.use((req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

const server = app.listen(PORT, () => {
    console.log(`🎨 Frontend running on http://localhost:${PORT}`);
    if (API_BASE_URL) {
        console.log(`🔌 Backend API: ${API_BASE_URL}`);
    } else {
        console.log(`⚠️  WARNING: API_BASE_URL not set! Using localhost fallback.`);
    }
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('SIGTERM signal received: closing HTTP server');
    server.close(() => {
        console.log('HTTP server closed');
    });
});
