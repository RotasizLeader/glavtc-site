import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = '/home/leader-code/projeler/glavtc-site';
const publicDir = path.join(root, 'public');
const sourceDir = path.join(root, 'assets-source');

const ensureDir = async (dir) => {
  await fs.mkdir(dir, { recursive: true });
};

const optimizeWebp = async ({ input, output, width, quality = 82 }) => {
  await ensureDir(path.dirname(output));
  await sharp(input)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality })
    .toFile(output);
};

const resizePng = async ({ input, output, width, height }) => {
  await ensureDir(path.dirname(output));
  await sharp(input)
    .resize(width, height, { fit: 'contain', withoutEnlargement: true })
    .png()
    .toFile(output);
};

const createOgImage = async ({ logoInput, output }) => {
  await ensureDir(path.dirname(output));

  const width = 1200;
  const height = 630;
  const logoBuffer = await sharp(logoInput)
    .resize(300, 300, { fit: 'contain' })
    .png()
    .toBuffer();

  const svgOverlay = Buffer.from(`
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#10161d"/>
          <stop offset="100%" stop-color="#1b2430"/>
        </linearGradient>
        <linearGradient id="accent" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#00c4e5" stop-opacity="0.35"/>
          <stop offset="100%" stop-color="#00a3dc" stop-opacity="0.14"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="630" fill="url(#bg)"/>
      <polygon points="0,0 420,0 130,630 0,630" fill="url(#accent)"/>
      <polygon points="880,0 1200,0 1200,260" fill="rgba(228,232,235,0.06)"/>
      <text x="430" y="238" fill="#e4e8eb" font-size="72" font-family="Arial, Helvetica, sans-serif" font-weight="800">GLA Logistics</text>
      <text x="430" y="320" fill="#8ea0af" font-size="34" font-family="Arial, Helvetica, sans-serif" font-weight="500">TruckersMP konvoy ve topluluk sitesi</text>
      <text x="430" y="390" fill="#00c4e5" font-size="28" font-family="Arial, Helvetica, sans-serif" font-weight="700">glavtc.com</text>
    </svg>
  `);

  await sharp({
    create: {
      width,
      height,
      channels: 4,
      background: '#11161d',
    },
  })
    .composite([
      { input: svgOverlay, top: 0, left: 0 },
      { input: logoBuffer, top: 165, left: 90 },
    ])
    .png()
    .toFile(output);
};

const run = async () => {
  const heroSourceDir = path.join(sourceDir, 'images', 'hero');
  const gallerySourceDir = path.join(sourceDir, 'images', 'gallery');
  const teamSourceDir = path.join(sourceDir, 'images', 'team');
  const brandingSourceDir = path.join(sourceDir, 'images', 'branding');
  const heroPublicDir = path.join(publicDir, 'images', 'hero');
  const galleryPublicDir = path.join(publicDir, 'images', 'gallery');
  const teamPublicDir = path.join(publicDir, 'images', 'team');
  const brandingPublicDir = path.join(publicDir, 'images', 'branding');

  await optimizeWebp({
    input: path.join(heroSourceDir, 'hero1.png'),
    output: path.join(heroPublicDir, 'hero1.webp'),
    width: 1920,
    quality: 82,
  });
  await optimizeWebp({
    input: path.join(heroSourceDir, 'hero2.png'),
    output: path.join(heroPublicDir, 'hero2.webp'),
    width: 1920,
    quality: 82,
  });
  await optimizeWebp({
    input: path.join(heroSourceDir, 'hero3.png'),
    output: path.join(heroPublicDir, 'hero3.webp'),
    width: 1920,
    quality: 82,
  });

  await optimizeWebp({
    input: path.join(gallerySourceDir, 'galeri1.png'),
    output: path.join(galleryPublicDir, 'galeri1.webp'),
    width: 1800,
    quality: 82,
  });
  await optimizeWebp({
    input: path.join(gallerySourceDir, 'galeri2.png'),
    output: path.join(galleryPublicDir, 'galeri2.webp'),
    width: 1800,
    quality: 82,
  });

  await optimizeWebp({
    input: path.join(teamSourceDir, 'rotasizleader.jpeg'),
    output: path.join(teamPublicDir, 'rotasizleader.webp'),
    width: 512,
    quality: 84,
  });
  await optimizeWebp({
    input: path.join(teamSourceDir, 'ivan_kalasov.png'),
    output: path.join(teamPublicDir, 'ivan_kalasov.webp'),
    width: 512,
    quality: 84,
  });
  await optimizeWebp({
    input: path.join(teamSourceDir, 'crawlbucky.png'),
    output: path.join(teamPublicDir, 'crawlbucky.webp'),
    width: 512,
    quality: 84,
  });
  await optimizeWebp({
    input: path.join(teamSourceDir, 'hackcard.jpeg'),
    output: path.join(teamPublicDir, 'hackcard.webp'),
    width: 512,
    quality: 84,
  });
  await optimizeWebp({
    input: path.join(teamSourceDir, 'drfarid.jpg'),
    output: path.join(teamPublicDir, 'drfarid.webp'),
    width: 512,
    quality: 84,
  });

  const logoInput = path.join(brandingSourceDir, 'logo.png');
  await resizePng({
    input: logoInput,
    output: path.join(brandingPublicDir, 'logo-512.png'),
    width: 512,
    height: 512,
  });
  await resizePng({
    input: logoInput,
    output: path.join(brandingPublicDir, 'favicon-32.png'),
    width: 32,
    height: 32,
  });
  await resizePng({
    input: logoInput,
    output: path.join(brandingPublicDir, 'apple-touch-icon.png'),
    width: 180,
    height: 180,
  });
  await createOgImage({
    logoInput,
    output: path.join(brandingPublicDir, 'og-image.png'),
  });
};

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
