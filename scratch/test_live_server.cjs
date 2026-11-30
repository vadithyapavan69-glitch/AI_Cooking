const http = require('http');

http.get('http://localhost:5173', (res) => {
  console.log('Frontend server status code:', res.statusCode);
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    console.log('HTML length:', data.length);
    console.log('Contains root element:', data.includes('id="root"'));
  });
}).on('error', (err) => {
  console.error('Error contacting frontend server:', err.message);
});
