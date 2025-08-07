const express = require('express');
const path = require('path');
const fs = require('fs');
const mime = require('mime-types');

const app = express();
const PORT = 3000;

// Serve static files from the assets directory
app.use('/Perfumeria online _ Drogeria internetowa ≡ SEPHORA_files', express.static('Perfumeria online _ Drogeria internetowa ≡ SEPHORA_files'));

// Serve the main HTML file on root path
app.get('/', (req, res) => {
  const htmlPath = path.join(__dirname, 'Perfumeria online _ Drogeria internetowa ≡ SEPHORA.html');
  
  if (fs.existsSync(htmlPath)) {
    let htmlContent = fs.readFileSync(htmlPath, 'utf8');
    
    // Fix any relative paths if needed
    htmlContent = htmlContent.replace(/href="\.\/Perfumeria online _ Drogeria internetowa ≡ SEPHORA_files\//g, 'href="/Perfumeria online _ Drogeria internetowa ≡ SEPHORA_files/');
    htmlContent = htmlContent.replace(/src="\.\/Perfumeria online _ Drogeria internetowa ≡ SEPHORA_files\//g, 'src="/Perfumeria online _ Drogeria internetowa ≡ SEPHORA_files/');
    
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.send(htmlContent);
  } else {
    res.status(404).send('HTML file not found');
  }
});

// Handle any other requests by trying to serve files directly
app.get('*', (req, res) => {
  const filePath = path.join(__dirname, req.path);
  
  if (fs.existsSync(filePath)) {
    const mimeType = mime.lookup(filePath) || 'application/octet-stream';
    res.setHeader('Content-Type', mimeType);
    
    if (filePath.endsWith('.js')) {
      res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
    } else if (filePath.endsWith('.css')) {
      res.setHeader('Content-Type', 'text/css; charset=utf-8');
    }
    
    res.sendFile(filePath);
  } else {
    res.status(404).send('File not found');
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log('Serving your existing Sephora website...');
});
