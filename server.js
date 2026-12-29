const express = require('express');
const http = require('http');
const { ExpressPeerServer } = require('peer');
const path = require('path');

const app = express();
const server = http.createServer(app);
const peerServer = ExpressPeerServer(server, {
  path: '/',
  allow_discovery: true,
  proxied: true
});

app.use('/peerjs', peerServer);
app.use(express.static(path.join(__dirname)));
app.get('/health', (_req, res) => res.json({ ok: true }));

const port = process.env.PORT || 3000;
server.listen(port, '0.0.0.0', () => {
  console.log(`Bryak server listening on ${port}`);
});
