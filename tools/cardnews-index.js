/* cardnews/index.html (날짜 목록) 만들고, 14일 지난 카드뉴스 폴더는 지웁니다. */
const fs = require('fs');
const path = require('path');
const DIR = path.resolve(__dirname, '..', 'cardnews');
const KEEP = 14;
const dates = fs.readdirSync(DIR).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)).sort().reverse();
dates.slice(KEEP).forEach((d) => fs.rmSync(path.join(DIR, d), { recursive: true, force: true }));
const keep = dates.slice(0, KEEP);
const WD = ['일', '월', '화', '수', '목', '금', '토'];
const label = (d) => { const [y, m, dd] = d.split('-').map(Number); return `${m}월 ${dd}일 (${WD[new Date(Date.UTC(y, m - 1, dd)).getUTCDay()]})`; };
fs.writeFileSync(path.join(DIR, 'index.html'), `<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>카드뉴스</title>
<style>body{margin:0;background:#111;color:#eee;font:16px/1.6 system-ui,sans-serif}main{max-width:540px;margin:0 auto;padding:16px}
a{display:flex;align-items:center;gap:12px;color:#eee;text-decoration:none;background:#1d1d1d;border-radius:12px;padding:10px;margin:0 0 10px}
img{width:72px;height:90px;object-fit:cover;border-radius:8px}b{font-size:17px}</style></head><body><main>
<h1 style="font-size:20px">📅 오늘의 운세 카드뉴스</h1><p>날짜를 눌러 사진 저장 · 캡션 복사</p>
${keep.map((d) => `<a href="${d}/"><img src="${d}/01.jpg" alt=""><b>${label(d)}</b></a>`).join('\n')}
</main></body></html>`);
console.log('목록', keep.length, '개');
