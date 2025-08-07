const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Disable caching for development
app.use((req, res, next) => {
  res.set('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.set('Pragma', 'no-cache');
  res.set('Expires', '0');
  next();
});

// Serve static files from the assets directory with proper headers
app.use('/Perfumeria online _ Drogeria internetowa ≡ SEPHORA_files',
  express.static(path.join(__dirname, 'Perfumeria online _ Drogeria internetowa ≡ SEPHORA_files'), {
    setHeaders: (res, filePath) => {
      if (filePath.endsWith('.js') || filePath.includes('.js.')) {
        res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
      } else if (filePath.endsWith('.css')) {
        res.setHeader('Content-Type', 'text/css; charset=utf-8');
      } else if (filePath.endsWith('.jpg') || filePath.endsWith('.jpeg')) {
        res.setHeader('Content-Type', 'image/jpeg');
      } else if (filePath.endsWith('.png')) {
        res.setHeader('Content-Type', 'image/png');
      } else if (filePath.endsWith('.svg')) {
        res.setHeader('Content-Type', 'image/svg+xml');
      }
    }
  })
);

// Serve the main HTML file on root path
app.get('/', (req, res) => {
  try {
    const htmlPath = path.join(__dirname, 'Perfumeria online _ Drogeria internetowa ≡ SEPHORA.html');

    if (!fs.existsSync(htmlPath)) {
      return res.status(404).send('HTML file not found');
    }

    let htmlContent = fs.readFileSync(htmlPath, 'utf8');

    // Fix paths to use absolute URLs
    htmlContent = htmlContent.replace(/src="\.\/Perfumeria online _ Drogeria internetowa ≡ SEPHORA_files\//g, 'src="/Perfumeria online _ Drogeria internetowa ≡ SEPHORA_files/');
    htmlContent = htmlContent.replace(/href="\.\/Perfumeria online _ Drogeria internetowa ≡ SEPHORA_files\//g, 'href="/Perfumeria online _ Drogeria internetowa ≡ SEPHORA_files/');

    // Remove any problematic external URLs that might cause issues
    htmlContent = htmlContent.replace(/https:\/\/www\.sephora\.pl\//g, '/');

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.send(htmlContent);

    console.log('✅ Successfully served main page');
  } catch (error) {
    console.error('❌ Error serving main page:', error);
    res.status(500).send('Error loading page');
  }
});

// Handle favicon requests
app.get('/favicon.ico', (req, res) => {
  res.status(204).end();
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
  console.log('📁 Serving your existing Sephora website...');
  console.log('🔗 Click the preview button to view your site!');
});
