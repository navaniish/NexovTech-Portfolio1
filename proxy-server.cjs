const http = require('http');
const https = require('https');

const PORT = 3001;

const server = http.createServer((req, res) => {
  // Add CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method === 'POST') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      const options = {
        hostname: 'integrate.api.nvidia.com',
        path: '/v1/chat/completions',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': req.headers.authorization
        }
      };

      const proxyReq = https.request(options, (proxyRes) => {
        console.log(`NVIDIA Response: ${proxyRes.statusCode}`);
        res.statusCode = proxyRes.statusCode;
        
        // Forward streaming headers if present
        if (proxyRes.headers['content-type']) {
          res.setHeader('Content-Type', proxyRes.headers['content-type']);
        }
        
        proxyRes.on('data', (chunk) => {
          res.write(chunk);
        });
        
        proxyRes.on('end', () => {
          res.end();
        });
      });

      proxyReq.on('error', (e) => {
        console.error('NVIDIA Request Error:', e);
        res.statusCode = 500;
        res.end('Proxy Error');
      });

      console.log('Sending Streaming Request to NVIDIA...');
      proxyReq.write(body);
      proxyReq.end();
    });
  } else {
    console.log(`Unhandled request: ${req.method} ${req.url}`);
    res.statusCode = 404;
    res.end('Not Found');
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`NEXOV AI Proxy running at http://localhost:${PORT}`);
});
