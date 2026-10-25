import { createRequire } from 'node:module';
const projectRequire = createRequire(import.meta.url);
const nextRequire = createRequire(projectRequire.resolve('next/package.json'));
const sharp = nextRequire('sharp');
for (const [name, width] of [['mark',512],['logo',1260],['logo-reversed',1260],['social-avatar',1080],['social-cover',1500],['brand-overview',1600]]) {
  await sharp(`public/brand/${name}.svg`).resize({width}).png().toFile(`public/brand/${name}.png`);
}
console.log('Exported six PNG brand assets.');
