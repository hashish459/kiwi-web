const fs = require('fs');
const path = require('path');

const logoPath = path.join(__dirname, '../src/assets/logo.png');
const logoBuffer = fs.readFileSync(logoPath);
const logoBase64 = logoBuffer.toString('base64');

// Generate SVG favicon with a solid rounded white background
const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect width="64" height="64" rx="16" fill="#ffffff" />
  <image href="data:image/png;base64,${logoBase64}" x="4" y="4" width="56" height="56" preserveAspectRatio="xMidYMid meet" />
</svg>`;

const targets = [
  path.join(__dirname, '../public/favicon.svg'),
  path.join(__dirname, '../public/icon.svg'),
  path.join(__dirname, '../src/app/icon.svg'),
];

targets.forEach((target) => {
  const dir = path.dirname(target);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(target, svgContent, 'utf8');
  console.log('Saved white-bg favicon SVG to:', target);
});
