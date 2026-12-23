const express = require('express');

const hostname = '127.0.0.1';
const port = 3000;

const app = express();
// Set the header natively, not through res.set/res.send: express 5 appends "; charset=utf-8" to Content-Type.
app.get('/', (req, res) => res.setHeader('Content-Type', 'text/plain').end('Hello, World!\n'));
app.get('/good-evening', (req, res) => res.setHeader('Content-Type', 'text/plain').end('Good evening\n'));

app.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
