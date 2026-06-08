// Intentionally vulnerable sample app for CodeQL test corpus (degiple-commerce).
// DO NOT deploy. Deliberate findings to validate the vuln-management pipeline.
const express = require('express');
const fs = require('fs');

const app = express();

// js/path-injection
app.get('/download', (req, res) => {
  const file = req.query.file;
  res.send(fs.readFileSync('/var/data/' + file));
});

// js/code-injection
app.get('/eval', (req, res) => {
  // eslint-disable-next-line no-eval
  res.json(eval('(' + req.query.payload + ')'));
});

// js/reflected-xss
app.get('/hello', (req, res) => {
  res.send('<h1>Hello ' + req.query.name + '</h1>');
});

app.listen(8080);
