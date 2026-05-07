import sharp from 'sharp';

// SVG de bola de futebol com fundo azul (cor do app)
function makeSvg(size) {
  const cx = size / 2;
  const r = size * 0.42;
  const pad = size * 0.08;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <defs>
    <clipPath id="circle-clip">
      <circle cx="${cx}" cy="${cx}" r="${cx}"/>
    </clipPath>
  </defs>

  <!-- Fundo azul -->
  <rect width="${size}" height="${size}" fill="#1d4ed8" rx="${size * 0.22}"/>

  <!-- Bola branca -->
  <circle cx="${cx}" cy="${cx}" r="${r}" fill="white" stroke="#e5e7eb" stroke-width="${size * 0.01}"/>

  <!-- Pentagono central (preto) -->
  <polygon
    points="${pentagon(cx, cx, r * 0.22, -90)}"
    fill="#111827"
  />

  <!-- 5 pentágonos ao redor -->
  ${[0,1,2,3,4].map(i => {
    const angle = -90 + i * 72;
    const rad = angle * Math.PI / 180;
    const px = cx + Math.cos(rad) * r * 0.42;
    const py = cx + Math.sin(rad) * r * 0.42;
    return `<polygon points="${pentagon(px, py, r * 0.22, angle - 90)}" fill="#111827"/>`;
  }).join('\n  ')}

  <!-- Linhas de costura (brancas finas conectando pentágonos) -->
  ${[0,1,2,3,4].map(i => {
    const angle = (-90 + i * 72) * Math.PI / 180;
    const px = cx + Math.cos(angle) * r * 0.42;
    const py = cx + Math.sin(angle) * r * 0.42;
    return `<line x1="${cx}" y1="${cx}" x2="${px}" y2="${py}" stroke="white" stroke-width="${size * 0.018}" stroke-linecap="round"/>`;
  }).join('\n  ')}
</svg>`;
}

function pentagon(cx, cy, r, startAngle) {
  return [0,1,2,3,4].map(i => {
    const angle = (startAngle + i * 72) * Math.PI / 180;
    return `${cx + Math.cos(angle) * r},${cy + Math.sin(angle) * r}`;
  }).join(' ');
}

async function generate() {
  for (const size of [192, 512]) {
    const svg = Buffer.from(makeSvg(size));
    await sharp(svg)
      .png()
      .toFile(`public/icon-${size}.png`);
    console.log(`✓ public/icon-${size}.png`);
  }

  // apple-touch-icon (180x180)
  const svgApple = Buffer.from(makeSvg(180));
  await sharp(svgApple).png().toFile('public/apple-icon.png');
  console.log('✓ public/apple-icon.png');

  // favicon 32x32
  const svgFav = Buffer.from(makeSvg(32));
  await sharp(svgFav).png().toFile('public/favicon.png');
  console.log('✓ public/favicon.png');
}

generate().catch(console.error);
