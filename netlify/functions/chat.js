const https = require('https');

exports.handler = async (event, context) => {
  // Only allow POST
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const body = event.body;
    const authorization = event.headers.authorization;

    // We'll use a Promise to handle the https request
    return new Promise((resolve, reject) => {
      const options = {
        hostname: 'integrate.api.nvidia.com',
        path: '/v1/chat/completions',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': authorization
        }
      };

      const proxyReq = https.request(options, (proxyRes) => {
        let responseBody = '';
        
        proxyRes.on('data', (chunk) => {
          responseBody += chunk;
        });
        
        proxyRes.on('end', () => {
          resolve({
            statusCode: proxyRes.statusCode,
            headers: {
              'Content-Type': proxyRes.headers['content-type'] || 'application/json',
              'Access-Control-Allow-Origin': '*',
            },
            body: responseBody
          });
        });
      });

      proxyReq.on('error', (e) => {
        resolve({
          statusCode: 500,
          body: JSON.stringify({ error: 'Proxy Error', details: e.message })
        });
      });

      proxyReq.write(body);
      proxyReq.end();
    });
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Internal Server Error', details: error.message })
    };
  }
};
