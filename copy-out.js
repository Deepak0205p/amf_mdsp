const fs = require('fs');
const path = require('path');

const src = path.join(__dirname, 'website', 'frontend', 'out');
const dest = path.join(__dirname, 'out');

if (fs.existsSync(src)) {
  fs.cpSync(src, dest, { recursive: true });
  console.log(`[build] Successfully copied static export from ${src} to ${dest}`);
} else {
  console.warn(`[build] Warning: ${src} not found`);
}
