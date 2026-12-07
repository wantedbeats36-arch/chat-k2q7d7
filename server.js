
const http = require('http');
const fs = require('fs');
const path = require('path');
const PORT = process.env.PORT || 3000;
const STARTER = "<!DOCTYPE html>\n<html lang=\"en\">\n<head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<meta name=\"vibekit-starter\" content=\"empty\">\n<title>VibeKit</title>\n<link rel=\"icon\" href=\"/.vibekit/pwa/app-icon\">\n<style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#0e0e13;color:#f0f0f3;font-family:\"Golos Text\",ui-sans-serif,-apple-system,sans-serif;text-align:center;padding:24px}</style>\n</head>\n<body><p>No code yet. Ask the agent to build something.</p></body>\n</html>\n";
http.createServer((req, res) => {
  let html = STARTER;
  try { html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8'); } catch (e) { /* not written yet */ }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(html);
}).listen(PORT, () => console.log('Starter ready on port ' + PORT));
