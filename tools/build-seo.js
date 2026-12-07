/* 검색용 띠별 2027 신년운세 정적 페이지 + sitemap.xml 생성
   사용: node tools/build-seo.js   (playwright 필요)
   app.js / config.js 의 운세 문구나 상품을 바꾼 뒤 다시 실행하세요. */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://ayofrenz-dev.github.io/unse-daily/';
const SLUGS = ['rat', 'ox', 'tiger', 'rabbit', 'dragon', 'snake', 'horse', 'sheep', 'monkey', 'rooster', 'dog', 'pig'];
const NAMES = ['쥐', '소', '호랑이', '토끼', '용', '뱀', '말', '양', '원숭이', '닭', '개', '돼지'];

const appSrc = fs.readFileSync(path.join(ROOT, 'app.js'), 'utf8');
const years = NAMES.map((n) => {
  const m = appSrc.match(new RegExp("name: '" + n + "'[\\s\\S]*?years: '([^']+)'"));
  return m ? m[1] : '';
});
const cfgSrc = fs.readFileSync(path.join(ROOT, 'config.js'), 'utf8');
const kakao = (cfgSrc.match(/kakaoChannelUrl:\s*'([^']*)'/) || [])[1] || '';
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + path.join(ROOT, 'index.html'));
  fs.mkdirSync(path.join(ROOT, '2027'), { recursive: true });

  for (let i = 0; i < 12; i++) {
    await page.click('.tab[data-tab="y2027"]');
    await page.click('#zodiac-grid-2027 .zodiac[data-i="' + i + '"]');
    await page.waitForTimeout(150);
    const r = await page.evaluate(() => {
      const root = document.getElementById('y2027-result').cloneNode(true);
      root.querySelectorAll('.actions, .news-inline').forEach((e) => e.remove());
      const first = root.querySelector('.prose p');
      return { html: root.innerHTML, lead: first ? first.textContent : '' };
    });
    const name = NAMES[i], slug = SLUGS[i];
    const yrs = years[i].split('·').filter(Boolean);
    const yrsShort = yrs.slice(2, 5).join('·');
    const url = SITE + '2027/' + slug + '.html';
    const title = `2027 ${name}띠 신년운세 · 정미년 ${yrsShort}년생 월별 운세 (무료)`;
    const desc = r.lead.replace(/\s+/g, ' ').slice(0, 150);
    const others = SLUGS.map((s, k) => k === i ? '' : `<a href="${s}.html">${NAMES[k]}띠</a>`).join('');
    const body = r.html.replace(/(src|href)="assets\//g, '$1="../assets/');

    const html = `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="keywords" content="2027 ${name}띠 운세, ${name}띠 신년운세, 2027 신년운세, 정미년 ${name}띠, ${yrs.map((y) => y + '년생 운세').join(', ')}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:title" content="${esc('2027 ' + name + '띠 신년운세 (정미년) 무료')}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}assets/og.png">
<meta property="og:locale" content="ko_KR">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0e1015">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='.9em' font-size='90'%3E%F0%9F%94%AE%3C/text%3E%3C/svg%3E">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="../style.css">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: '2027 ' + name + '띠 신년운세', description: desc, inLanguage: 'ko', mainEntityOfPage: url, image: SITE + 'assets/og.png' })}</script>
</head>
<body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f7e4ad"/><stop offset="55%" stop-color="#e6c675"/><stop offset="100%" stop-color="#a98b3f"/></linearGradient></defs></svg>
<div class="app">
  <header class="topbar">
    <a class="brand" href="../" style="text-decoration:none;color:inherit">
      <span class="brand-mark">🔮</span>
      <span class="brand-text"><strong>운세</strong><em>매일 무료 · 생일 입력 없이</em></span>
    </a>
  </header>
  <main>
    <div class="hero">
      <p class="hero-kicker">2027 정미년 · 붉은 양의 해</p>
      <h1 class="hero-title">2027 ${name}띠 신년운세</h1>
      <p class="hero-sub"><b>${esc(yrs.join('·'))}년생</b> ${name}띠의 2027년 총운, 분기별 흐름, 1월부터 12월까지 월별 운세를 무료로 정리했어요.</p>
    </div>
    <div class="results">${body}</div>
    <div class="actions">
      <a class="btn btn-gold" href="../#today-${slug}">☀️ 오늘의 ${name}띠 운세 보기</a>
      <a class="btn btn-outline" href="../#match-${slug}">💞 ${name}띠 궁합 보기</a>
      ${kakao ? `<a class="btn btn-kakao" href="${esc(kakao)}" target="_blank" rel="noopener">💬 카톡 채널로 매일 운세 받기</a>` : ''}
    </div>
    <nav class="seo-links" aria-label="다른 띠 2027 신년운세">
      <p class="picker-label">다른 띠 2027 신년운세</p>
      <div class="seo-link-grid">${others}</div>
    </nav>
  </main>
  <footer class="site-footer">
    <p class="footer-brand">🔮 운세</p>
    <p class="footer-note">모든 운세는 <b>결제·회원가입 없이 무료</b>입니다. 오락과 참고를 위한 내용이며, 중요한 결정의 근거로 삼지는 마세요.</p>
    <p class="footer-copy">© 2026 운세</p>
  </footer>
</div>
</body>
</html>
`;
    fs.writeFileSync(path.join(ROOT, '2027', slug + '.html'), html);
  }
  await browser.close();

  const today = new Date().toISOString().slice(0, 10);
  const urls = [SITE].concat(SLUGS.map((s) => SITE + '2027/' + s + '.html'));
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'),
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join('\n') + '\n</urlset>\n');
  fs.writeFileSync(path.join(ROOT, 'robots.txt'), 'User-agent: *\nAllow: /\n\nSitemap: ' + SITE + 'sitemap.xml\n');
  console.log('built', urls.length - 1, 'pages');
})();
