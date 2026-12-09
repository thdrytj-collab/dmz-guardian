// 빌드할 때 npm으로 받은 폰트를 www/fonts 로 복사 (앱이 인터넷 없이도 같은 글꼴로 보이게)
import fs from 'node:fs';
const base = 'node_modules/@fontsource';
const out = 'www/fonts';
const sets = [
  ['black-han-sans', ['400']],
  ['ibm-plex-sans-kr', ['400', '500', '600', '700']],
  ['ibm-plex-mono', ['500', '600']],
];
fs.mkdirSync(out, { recursive: true });
const css = [];
for (const [pkg, weights] of sets) {
  for (const w of weights) {
    let c = fs.readFileSync(`${base}/${pkg}/${w}.css`, 'utf8');
    c = c.replace(/, url\(\.\/files\/[^)]+\.woff\) format\('woff'\)/g, '');
    for (const m of c.matchAll(/url\(\.\/files\/([^)]+\.woff2)\)/g)) {
      fs.copyFileSync(`${base}/${pkg}/files/${m[1]}`, `${out}/${m[1]}`);
    }
    css.push(c.replaceAll('url(./files/', 'url(./'));
  }
}
fs.writeFileSync(`${out}/fonts.css`, css.join('\n'));
console.log('fonts copied');
