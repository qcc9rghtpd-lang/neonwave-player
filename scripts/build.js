#!/usr/bin/env node
/**
 * Build script — copia index.html a dist/
 */
const fs = require('fs');
const path = require('path');

const distDir = path.join(__dirname, '..', 'dist');
if (!fs.existsSync(distDir)) fs.mkdirSync(distDir, { recursive: true });

// Copy main app
fs.copyFileSync(
  path.join(__dirname, '..', 'index.html'),
  path.join(distDir, 'index.html')
);

// Copy manifest
const manifestSrc = path.join(__dirname, '..', 'manifest.json');
if (fs.existsSync(manifestSrc)) {
  fs.copyFileSync(manifestSrc, path.join(distDir, 'manifest.json'));
}

console.log('✅ Build completado — dist/ listo');
