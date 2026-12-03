'use strict';

const http = require('node:http');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

const html = { type: 'text/html', body: readFileSync(join(__dirname, 'index.html')) };
const pages = new Map([
  ['/', html],
  ['/index.html', html],
  ['/theme.css', { type: 'text/css', body: readFileSync(join(__dirname, 'theme.css')) }],
  ['/theme.js', { type: 'text/javascript', body: readFileSync(join(__dirname, 'theme.js')) }],
  ['/api/health', { type: 'application/json', body: '{"status":"ok"}' }]
]);

const server = http.createServer((request, response) => {
  response.setHeader('X-Content-Type-Options', 'nosniff');
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }

  const path = request.url.split('?', 1)[0];
  const page = pages.get(path);
  if (!page) {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end(
      request.method === 'HEAD' ? undefined : 'Página não encontrada.'
    );
    return;
  }
  response.writeHead(200, {
    'Content-Type': page.type + '; charset=utf-8',
    'Cache-Control': 'no-cache'
  }).end(request.method === 'HEAD' ? undefined : page.body);
});

const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || '127.0.0.1';
server.listen(port, host, () => console.log('Base disponível na porta ' + server.address().port));
