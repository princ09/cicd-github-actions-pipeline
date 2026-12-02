import http from 'node:http';
export const version = process.env.APP_VERSION || 'dev';
export const server = http.createServer((req, res) => { if (req.url === '/health') { res.writeHead(200); return res.end('ok'); } res.writeHead(200, { 'content-type': 'application/json' }); res.end(JSON.stringify({ app: 'cicd-demo', version })); });
if (process.argv[1].endsWith('app.js')) server.listen(process.env.PORT || 3000);
