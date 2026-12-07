/* 오늘의 띠별 운세 카드뉴스 (인스타·페이스북 4:5, 1080×1350, 9장)
   사용: node tools/cardnews.js 2026-12-08      (날짜를 비우면 내일, KST)
   결과: cardnews/2026-12-08/01.jpg ~ 09.jpg, caption_instagram.txt, caption_facebook.txt, index.html

   구성: 1 표지(일진) → 2 오늘은 어떤 날 → 3~8 띠별 운세(2띠씩) → 9 신년운세·궁합 안내
   - 띠별 총운·행운의 색·할 일은 사이트(app.js)와 같은 계산이라 카드와 사이트가 항상 일치합니다.
   - tools/art/ 에 그림을 넣으면 상단 그림으로 씁니다 (없으면 자동으로 그린 산수 그림):
       cover.jpg (표지, 1080×800) · day.jpg (2장, 1080×380) · pair1.jpg ~ pair6.jpg (1080×300, 쥐·소 / 호랑이·토끼 …) · cta.jpg (1080×250)
*/
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const CFG_SRC = fs.readFileSync(path.join(ROOT, 'config.js'), 'utf8');
const SITE = (CFG_SRC.match(/siteUrl:\s*'([^']*)'/) || [])[1] || 'https://ayofrenz-dev.github.io/unse-daily/';
const BRAND = (CFG_SRC.match(/siteName:\s*'([^']*)'/) || [])[1] || '운세';
const CHANNEL = (CFG_SRC.match(/kakaoChannelName:\s*'([^']*)'/) || [])[1] || BRAND;

function nextDayKST() {
  return new Date(Date.now() + 9 * 3600e3 + 24 * 3600e3).toISOString().slice(0, 10);
}
const DATE = /^\d{4}-\d{2}-\d{2}$/.test(process.argv[2] || '') ? process.argv[2] : nextDayKST();
const OUT = path.join(ROOT, 'cardnews', DATE);

/* ---------------- 간지(干支) 계산 ---------------- */
const STEM = ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계'];
const STEM_H = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
const BR = ['자', '축', '인', '묘', '진', '사', '오', '미', '신', '유', '술', '해'];
const BR_H = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
const STEM_EL = ['목', '목', '화', '화', '토', '토', '금', '금', '수', '수'];
const BR_EL = ['수', '토', '목', '목', '토', '화', '화', '토', '금', '금', '토', '수'];
/* 절기 시작일(근삿값, ±1일): 소한 1/6 · 입춘 2/4 · 경칩 3/6 · 청명 4/5 · 입하 5/6 · 망종 6/6 · 소서 7/7 · 입추 8/8 · 백로 9/8 · 한로 10/8 · 입동 11/7 · 대설 12/7 */
const TERM = [[1, 6], [2, 4], [3, 6], [4, 5], [5, 6], [6, 6], [7, 7], [8, 8], [9, 8], [10, 8], [11, 7], [12, 7]];

function ganji(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  // 기준: 2000-01-01 = 무오일(戊午, 60갑자 54번째)
  const days = Math.round((Date.UTC(y, m - 1, d) - Date.UTC(2000, 0, 1)) / 86400e3);
  const di = ((54 + days) % 60 + 60) % 60;
  const before = (mm, dd) => m < mm || (m === mm && d < dd);
  const sy = before(2, 4) ? y - 1 : y; // 입춘 기준 해
  const ys = ((sy - 4) % 10 + 10) % 10, yb = ((sy - 4) % 12 + 12) % 12;
  let ti = 11; // 1/6 이전은 자월
  for (let k = 0; k < TERM.length; k++) if (!before(TERM[k][0], TERM[k][1])) ti = k;
  const mb = (ti + 1) % 12; // 소한→축, 입춘→인 …, 대설→자
  const mNo = (mb - 2 + 12) % 12; // 인월=0
  const ms = (((ys % 5) * 2 + 2) + mNo) % 10;
  return {
    year: { s: ys, b: yb, name: STEM[ys] + BR[yb] },
    month: { s: ms, b: mb, name: STEM[ms] + BR[mb] },
    day: { s: di % 10, b: di % 12, name: STEM[di % 10] + BR[di % 12] }
  };
}

/* ---------------- 일진 풀이 ---------------- */
const STEM_IMG = ['하늘로 곧게 뻗은 큰 나무', '바람에 휘어도 꺾이지 않는 풀과 덩굴', '하늘의 태양', '어둠을 밝히는 등불',
  '든든한 큰 산', '곡식을 기르는 논밭의 흙', '단단한 바위와 쇠', '빛나는 보석', '멀리 흐르는 큰 강', '조용히 스며드는 비와 이슬'];
const BR_IMG = ['한겨울 깊은 물이자 쥐', '얼어붙은 들판이자 소', '이른 봄 숲이자 호랑이', '새싹 돋는 풀밭이자 토끼',
  '물기를 머금은 땅이자 용', '달아오르는 초여름 불이자 뱀', '한낮의 뜨거운 불이자 말', '여름 끝 마른 흙이자 양',
  '가을 초입의 쇠이자 원숭이', '잘 익은 가을 열매이자 닭', '늦가을 마른 산이자 개', '초겨울 큰물이자 돼지'];
const SEASON = { 12: '겨울', 1: '겨울', 2: '겨울', 3: '봄', 4: '봄', 5: '봄', 6: '여름', 7: '여름', 8: '여름', 9: '가을', 10: '가을', 11: '가을' };
const GEN = { 목: '화', 화: '토', 토: '금', 금: '수', 수: '목' };
const CTRL = { 목: '토', 토: '수', 수: '화', 화: '금', 금: '목' };
const REL = {
  same: { sub: '같은 기운이 한 방향으로 모이는 날',
    flow: '<mark>마음먹은 일에 힘이 한곳으로 모이는 날입니다.</mark> 하던 일을 밀고 나가면 속도가 붙고, 미뤄 둔 결정도 깔끔하게 내릴 수 있습니다.',
    care: '같은 기운이 겹치면 고집도 세집니다. <mark>내 방식만 옳다고 밀어붙이지 마세요.</mark> 주변의 다른 의견을 한 번은 들어 보세요.' },
  out: { sub: '가진 것을 밖으로 드러내는 날',
    flow: '<mark>준비해 온 것을 사람들 앞에 내보이기 좋은 날입니다.</mark> 발표·제안·연락처럼 먼저 꺼내는 쪽에 기회가 옵니다.',
    care: '내보내는 날은 기운도 함께 빠집니다. <mark>약속을 너무 많이 잡지 마세요.</mark> 저녁에는 일찍 쉬어 다음 날을 지키세요.' },
  inn: { sub: '도움과 지원이 들어오는 날',
    flow: '<mark>주변에서 도움의 손길이 먼저 다가오는 날입니다.</mark> 혼자 끌어안던 일을 나누면 생각보다 쉽게 풀립니다.',
    care: '받는 날일수록 고마움을 바로 표현해야 복이 이어집니다. <mark>도움을 당연하게 여기지 마세요.</mark>' },
  lead: { sub: '스스로 판을 이끌어 가는 날',
    flow: '<mark>내가 주도권을 쥐고 일을 정리하기 좋은 날입니다.</mark> 미뤄 둔 정산과 정리, 결단이 필요한 일을 오늘 끝내 보세요.',
    care: '이끄는 힘이 강해 말이 날카로워질 수 있습니다. <mark>지시보다 부탁의 말투를 쓰세요.</mark>' },
  test: { sub: '바깥 조건이 나를 시험하는 날',
    flow: '<mark>계획대로 되지 않는 일이 생겨도 흔들리지 않는 것이 핵심입니다.</mark> 기본을 지키면 오히려 신뢰를 얻는 날이 됩니다.',
    care: '조급하게 결과를 내려 하면 꼬입니다. <mark>결정은 한 번 더 확인한 뒤에 하세요.</mark> 몸이 지치기 쉬우니 따뜻하게 챙기세요.' }
};
function relation(g) {
  const a = STEM_EL[g.day.s], b = BR_EL[g.day.b];
  if (a === b) return 'same';
  if (GEN[a] === b) return 'out';
  if (GEN[b] === a) return 'inn';
  if (CTRL[a] === b) return 'lead';
  return 'test';
}

/* ---------------- 띠별 문장 ---------------- */
const HEAD = {
  money: { high: ['작은 재물이 손에 붙는 날', '계산이 정확해지는 날', '지갑이 든든해지는 날'],
    mid: ['새는 돈을 막으면 남는 날', '비교하고 고르면 이득인 날', '정산을 끝내기 좋은 날'],
    low: ['지갑을 닫아 두면 편한 날', '큰돈은 내일로 미루는 날', '지출을 한 번 더 따져 보는 날'] },
  love: { high: ['사람 사이 온도가 오르는 날', '먼저 건넨 말이 복이 되는 날', '반가운 인연이 닿는 날'],
    mid: ['안부 한마디가 통하는 날', '솔직함이 통하는 날', '가까운 사람을 챙기는 날'],
    low: ['말을 아끼면 편해지는 날', '서운함은 하루 묵히는 날', '오해를 미리 푸는 날'] },
  work: { high: ['하는 일마다 속도가 붙는 날', '실력이 드러나는 날', '어려운 일부터 풀리는 날'],
    mid: ['차근차근 쌓이는 날', '정리와 보고가 잘 먹히는 날', '기본을 지키면 충분한 날'],
    low: ['한 박자 늦춰 가는 날', '몸부터 챙겨야 하는 날', '확인 또 확인하는 날'] }
};
const EVENING = ['저녁에는 따뜻한 차 한 잔으로 하루를 정리하세요.', '저녁에는 가까운 사람과 편안한 식사를 즐기세요.',
  '저녁에는 가벼운 산책으로 머리를 비우세요.', '저녁에는 일찍 쉬며 내일의 기운을 아끼세요.',
  '저녁에는 좋아하는 음악으로 기분을 바꾸세요.', '저녁에는 반신욕으로 피로를 푸세요.',
  '저녁에는 내일 할 일 세 가지만 적어 두세요.', '저녁에는 고마운 사람에게 짧은 메시지를 보내세요.'];
const TIPS = ['먼저 연락하기', '지갑 단속', '칭찬 받는 날', '아이디어 메모', '서류 한 번 더', '느긋하게 대처', '반가운 소식',
  '약속은 여유 있게', '말보다 행동', '정리정돈 행운', '귀인 만남', '건강 먼저', '작은 지출 주의', '배움에 좋은 날',
  '가족과 대화', '결정은 내일로', '협력하면 이득', '쉬어 가기', '자신감 상승', '오해 바로 풀기', '새 일 첫 단추',
  '양보가 이득', '집중력 최고', '따뜻하게 입기', '산책이 보약', '감사 표현', '계획 다시 보기', '인기 상승',
  '마음 편히 쉬기', '선물 받는 날', '한발 물러서기', '꾸준함이 무기', '정산하기 좋은 날', '실수해도 괜찮아'];
const YUKHAP = { 0: 1, 1: 0, 2: 11, 11: 2, 3: 10, 10: 3, 4: 9, 9: 4, 5: 8, 8: 5, 6: 7, 7: 6 };
const SAMHAP = [[8, 0, 4], [11, 3, 7], [2, 6, 10], [5, 9, 1]];

function hash32(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed) { let a = seed; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const pick = (arr, r) => arr[Math.floor(r() * arr.length) % arr.length];

function dayLink(zi, g) {
  const b = g.day.b, dn = g.day.name + '일';
  if (Math.abs(zi - b) === 6) return `${dn}은 ${BR[zi]}(${BR_H[zi]})와 정면으로 부딪히는 날이라 <mark>급한 결정과 언쟁은 피하는 편이 좋습니다.</mark>`;
  if (YUKHAP[zi] === b) return `${dn}과 짝을 이루는 띠라 <mark>도와주는 사람이 가까이 있습니다.</mark>`;
  if (zi !== b && SAMHAP.some((s) => s.includes(zi) && s.includes(b))) return `${dn}과 같은 기운으로 뭉치는 띠라 <mark>함께하는 일에 힘이 실립니다.</mark>`;
  return '';
}

const usedHeads = new Set();
function zodiacText(f, g) {
  const z = f.z, r = rng(hash32('card|' + DATE + '|' + z.i));
  const ALL = Object.keys(HEAD).reduce((a, k) => a.concat(HEAD[k][f.band]), []);
  const pool = HEAD[f.dominant][f.band].concat(HEAD[f.dominant].mid, ALL);
  let head = pool.find((h, k) => !usedHeads.has(h) && k >= Math.floor(r() * 3)) || pool.find((h) => !usedHeads.has(h)) || pool[0];
  usedHeads.add(head);
  const link = dayLink(z.i, g);
  const body = [f.openLine, link ? f.bodyLine : `<mark>${f.bodyLine}</mark>`, link,
    `오늘은 '${f.doIt}' 하나만 챙겨도 흐름이 좋아집니다.`, pick(EVENING, r)].filter(Boolean).join(' ');
  const used = new Set();
  const tips = z.years.split('·').map((yy) => {
    let t; do { t = pick(TIPS, r); } while (used.has(t)); used.add(t);
    return { y: yy.slice(2), t };
  });
  return { head, body, tips };
}

/* ---------------- 그림 (tools/art 가 없을 때 자동 산수화) ---------------- */
const ART = path.join(__dirname, 'art');
const artImg = (name) => (fs.existsSync(path.join(ART, name)) ? 'file://' + path.join(ART, name) : '');
const EL_COL = { 목: '#4f7a4a', 화: '#a8452f', 토: '#a07c3a', 금: '#6d6f73', 수: '#2f4f7a' };

function scene(seedKey, h, month, extra = '') {
  const r = rng(hash32('scene|' + seedKey));
  const winter = [12, 1, 2].includes(month), autumn = [9, 10, 11].includes(month), spring = [3, 4, 5].includes(month);
  const sky = winter ? ['#ece6d9', '#d6cdbb'] : autumn ? ['#f1e2c6', '#e7c99c'] : spring ? ['#eef0dc', '#f3dfe0'] : ['#e3eee6', '#cfe3dc'];
  const ridge = winter ? ['#9aa5a6', '#66787a', '#3f5254'] : autumn ? ['#b98a5a', '#8a5f3c', '#5c3f2a'] : spring ? ['#9fb58c', '#6f8e66', '#456348'] : ['#7fa58f', '#557f69', '#355a49'];
  const W = 1080, sunX = 160 + r() * 760, sunY = h * (0.2 + r() * 0.12);
  const mtn = (base, amp, k, col, snow) => {
    const ph = r() * 6; let d = `M0 ${h} L0 ${base}`; const pts = [];
    for (let x = 0; x <= W; x += 24) {
      const y = base - Math.abs(Math.sin(x / (120 + k * 50) + ph)) * amp - Math.sin(x / 41 + ph * 2) * amp * 0.12;
      pts.push([x, y]); d += ` L${x} ${y.toFixed(1)}`;
    }
    let s = `<path d="${d} L${W} ${h} Z" fill="${col}"/>`;
    if (snow) pts.forEach(([x, y], i) => { if (i % 2 === 0 && y < base - amp * 0.55) s += `<path d="M${x - 20} ${y + 15} L${x} ${y} L${x + 20} ${y + 15} Q${x} ${y + 8} ${x - 20} ${y + 15}Z" fill="#f8f5ee" opacity=".92"/>`; });
    return s;
  };
  const cloud = (cx, cy, s) => `<g transform="translate(${cx} ${cy}) scale(${s})" stroke="#b08a52" stroke-width="3" opacity=".6">
    <path d="M-60 0 q10 -26 36 -16 q10 -24 38 -10 q28 -8 30 18 q22 4 16 22 h-118 q-18 -4 -2 -14z" fill="#faf5ea"/>
    <path d="M-20 -4 q8 -8 16 0 q8 8 -4 10" fill="none"/></g>`;
  const pine = (x, base, s) => `<g transform="translate(${x} ${base}) scale(${s})"><path d="M0 0 C6 -60 -10 -120 4 -190" stroke="#5a3b26" stroke-width="16" fill="none"/>
    ${[[-70, -170], [40, -140], [-50, -110], [60, -80]].map(([dx, dy]) => `<ellipse cx="${dx}" cy="${dy}" rx="62" ry="18" fill="#2f5a46"/><ellipse cx="${dx}" cy="${dy - 9}" rx="54" ry="8" fill="${winter ? '#f4f1ea' : '#4c7a5f'}"/>`).join('')}</g>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${h}" viewBox="0 0 ${W} ${h}">
    <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient>
    <radialGradient id="sun"><stop offset="0" stop-color="#ffd27a"/><stop offset=".5" stop-color="#f0a646" stop-opacity=".7"/><stop offset="1" stop-color="#f0a646" stop-opacity="0"/></radialGradient>
    <pattern id="cloth" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 3h6M3 0v6" stroke="#000" stroke-opacity=".04"/></pattern></defs>
    <rect width="${W}" height="${h}" fill="url(#sk)"/>
    <circle cx="${sunX}" cy="${sunY}" r="${h * 0.3}" fill="url(#sun)"/><circle cx="${sunX}" cy="${sunY}" r="${h * 0.085}" fill="#f4b350"/>
    ${cloud(140 + r() * 260, h * 0.16, h / 420)}${cloud(620 + r() * 340, h * 0.1, h / 520)}
    ${mtn(h * 0.6, h * 0.32, 1, ridge[0], winter)}${mtn(h * 0.78, h * 0.25, 2, ridge[1], winter)}${mtn(h * 0.94, h * 0.16, 3, ridge[2], false)}
    <path d="M0 ${h * 0.92} Q270 ${h * 0.86} 540 ${h * 0.91} T1080 ${h * 0.89} V${h} H0Z" fill="${winter ? '#f1f1ec' : '#d8c9a6'}" opacity=".9"/>
    ${extra}
    <rect width="${W}" height="${h}" fill="url(#cloth)"/></svg>`;
  return 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64');
}
function seal(ch, x, y, col, size = 1) {
  return `<g transform="translate(${x} ${y}) scale(${size})"><rect x="-74" y="-74" width="148" height="148" rx="22" fill="${col}" stroke="#f3e6c8" stroke-width="5"/>
  <rect x="-62" y="-62" width="124" height="124" rx="14" fill="none" stroke="#f3e6c8" stroke-opacity=".6" stroke-width="2"/>
  <text x="0" y="31" text-anchor="middle" font-family="S" font-weight="900" font-size="92" fill="#fbf3df">${ch}</text></g>`;
}

/* ---------------- 공통 스타일 ---------------- */
const font = (f) => 'file://' + path.join(__dirname, 'fonts', f);
const CSS = `
@font-face{font-family:K;font-weight:500;src:url(${font('noto-sans-kr-latin-500-normal.woff2')});unicode-range:U+0000-024F,U+2000-206F}
@font-face{font-family:K;font-weight:500;src:url(${font('noto-sans-kr-korean-500-normal.woff2')});unicode-range:U+1100-11FF,U+3000-303F,U+3130-318F,U+AC00-D7A3,U+4E00-9FFF}
@font-face{font-family:K;font-weight:900;src:url(${font('noto-sans-kr-latin-900-normal.woff2')});unicode-range:U+0000-024F,U+2000-206F}
@font-face{font-family:K;font-weight:900;src:url(${font('noto-sans-kr-korean-900-normal.woff2')});unicode-range:U+1100-11FF,U+3000-303F,U+3130-318F,U+AC00-D7A3,U+4E00-9FFF}
@font-face{font-family:S;font-weight:900;src:url(${font('noto-serif-kr-latin-900-normal.woff2')});unicode-range:U+0000-024F,U+2000-206F}
@font-face{font-family:S;font-weight:900;src:url(${font('noto-serif-kr-korean-900-normal.woff2')});unicode-range:U+1100-11FF,U+3000-303F,U+3130-318F,U+AC00-D7A3,U+4E00-9FFF}
*{margin:0;box-sizing:border-box}
body{position:relative;width:1080px;height:1350px;overflow:hidden;background:#f6f1e6;color:#222;font-family:K,"Noto Color Emoji",sans-serif;letter-spacing:-.015em;word-break:keep-all}
.band{position:absolute;left:0;right:0;height:14px;background:#2f5d4e;z-index:2}
.art{display:block;width:1080px;object-fit:cover}
mark{background:linear-gradient(transparent 58%,#f6d77c 58%);color:#1d1d1d;font-weight:900}
.meta{display:flex;justify-content:space-between;align-items:baseline;padding:28px 0 18px;border-bottom:2px solid #d9d0bd;font-size:30px}
.meta b{font-weight:900}.meta span{color:#555}
.badge{display:inline-block;background:#2f5d4e;color:#fff;font-weight:900;font-size:32px;padding:10px 34px;border-radius:999px}
.chip{display:inline-block;font-size:23px;font-weight:900;padding:5px 16px;border-radius:999px;background:#e3efe6;color:#2f5d4e;margin-left:10px;vertical-align:middle}
.chip.g{background:#ece7dc;color:#666}
.num{font-family:S;font-weight:900;font-size:64px;color:#2f5d4e;margin-right:18px;vertical-align:-6px}
`;
const page = (inner) => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body><div class="band" style="top:0"></div>${inner}<div class="band" style="bottom:0"></div></body></html>`;

/* ---------------- 슬라이드 ---------------- */
function slideCover(T, g, M) {
  const img = artImg('cover.jpg') || scene('cover|' + DATE, 800, M);
  return page(`<img class="art" src="${img}" style="height:800px;margin-top:14px">
  <div style="text-align:center;padding-top:44px">
    <span class="badge">${BRAND}</span>
    <div style="font-weight:900;font-size:100px;line-height:1.15;margin-top:28px;color:#b8833a">${T.md} ${T.wd}</div>
    <div style="font-weight:900;font-size:118px;line-height:1.1">오늘의 운세</div>
    <div style="font-weight:900;font-size:40px;color:#2f5d4e;margin-top:22px">${g.year.name}년 · ${g.month.name}월 · ${g.day.name}일</div>
  </div>`);
}

function slideDay(T, g, M) {
  const rel = REL[relation(g)];
  const dn = g.day.name + '일';
  const img = artImg('day.jpg') || scene('day|' + DATE, 320, M,
    seal(STEM_H[g.day.s], 450, 165, EL_COL[STEM_EL[g.day.s]], 0.9) + seal(BR_H[g.day.b], 630, 165, EL_COL[BR_EL[g.day.b]], 0.9));
  const sec = (n, t, body, last) => `<div style="padding:22px 0;${last ? '' : 'border-bottom:2px solid #e2dacb'}">
    <div style="font-weight:900;font-size:42px"><span class="num">${n}</span>${t}</div>
    <p style="font-size:30px;line-height:1.58;color:#444;margin-top:8px">${body}</p></div>`;
  return page(`<img class="art" src="${img}" style="height:320px;margin-top:14px">
  <div style="padding:0 70px">
    <div class="meta"><b>${T.md} (${T.wd1}) · ${dn}</b><span>오늘의 일진</span></div>
    <div style="font-weight:900;font-size:58px;margin-top:22px">${dn}은 어떤 날일까요?</div>
    <div style="font-weight:900;font-size:36px;color:#b8833a;margin-top:4px">${rel.sub}</div>
    ${sec('01', dn + '의 물상', `${STEM[g.day.s]}(${STEM_H[g.day.s]})은 ${STEM_IMG[g.day.s]}, ${BR[g.day.b]}(${BR_H[g.day.b]})는 ${BR_IMG[g.day.b]}입니다. ${SEASON[M]}의 ${g.month.name}월 기운 위에 오늘의 ${dn}이 놓였습니다.`)}
    ${sec('02', '오늘의 흐름', rel.flow)}
    ${sec('03', '주의사항', rel.care, true)}
  </div>`);
}

function slidePair(T, g, M, pair, idx) {
  const a = pair[0].f.z.i, b = pair[1].f.z.i;
  const img = artImg('pair' + idx + '.jpg') || scene('pair|' + idx + '|' + M, 290, M,
    seal(BR_H[a], 450, 140, EL_COL[BR_EL[a]], 0.95) + seal(BR_H[b], 630, 140, EL_COL[BR_EL[b]], 0.95));
  const block = ({ f, t }, last) => {
    const z = f.z;
    return `<div style="padding:24px 0 22px;${last ? '' : 'border-bottom:2px solid #e2dacb'}">
      <div style="display:flex;gap:24px;align-items:center">
        <div style="flex:0 0 104px;height:104px;border-radius:18px;background:${EL_COL[BR_EL[z.i]]};color:#fbf3df;display:flex;flex-direction:column;align-items:center;justify-content:center;border:4px solid #e9dcbc">
          <span style="font-family:S;font-weight:900;font-size:56px;line-height:1">${BR_H[z.i]}</span><span style="font-size:18px;font-weight:900;margin-top:4px">${z.name}띠</span></div>
        <div style="flex:1">
          <div><span style="font-weight:900;font-size:52px;vertical-align:middle">${z.name}띠</span><span class="chip">행운 색 · ${f.color.name}</span><span class="chip g">총운 ${f.total}</span></div>
          <div style="font-weight:900;font-size:33px;color:#b8833a;margin-top:2px">${t.head}</div>
        </div></div>
      <p style="font-size:28px;line-height:1.58;color:#333;margin-top:14px">${t.body}</p>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px 14px;background:#ece6d8;border-radius:14px;padding:12px 18px;margin-top:12px;font-size:22px;color:#555">
        ${t.tips.map((x) => `<span><b style="color:#2f5d4e">${x.y}년생</b> ${x.t}</span>`).join('')}
      </div></div>`;
  };
  return page(`<img class="art" src="${img}" style="height:290px;margin-top:14px">
  <div style="padding:0 70px">
    <div class="meta"><b>${T.md} (${T.wd1}) · ${g.day.name}일</b><span>오늘의 띠별 운세 · ${String(idx).padStart(2, '0')} / 06</span></div>
    ${block(pair[0], false)}${block(pair[1], true)}
  </div>`);
}

function slideCta(T, M, shots) {
  const img = artImg('cta.jpg') || scene('cta|' + M, 170, M);
  const phone = (src, label) => `<div style="flex:1;background:#fff;border-radius:28px;padding:14px;box-shadow:0 14px 34px rgba(0,0,0,.12);border:2px solid #e2dacb">
    <div style="height:470px;border-radius:18px;overflow:hidden;background:#0e1015"><img src="${src}" style="width:100%;display:block"></div>
    <div style="text-align:center;font-weight:900;font-size:26px;margin-top:10px;color:#2f5d4e">${label}</div></div>`;
  return page(`<div style="text-align:center;padding:52px 70px 0">
    <span class="badge">${BRAND}</span>
    <div style="font-weight:900;font-size:74px;line-height:1.2;margin-top:24px">2027 <span style="color:#b8833a">신년운세</span>,<br>내 띠로 확인하세요</div>
    <div style="font-size:31px;color:#555;margin-top:12px">태어난 해만 넣으면 월별 흐름 · 띠 궁합까지 무료</div>
    <div style="display:flex;gap:26px;margin-top:30px">${phone(shots[0], '2027 신년운세')}${phone(shots[1], '띠 궁합')}</div>
    <div style="display:inline-block;margin-top:26px;background:#b8833a;color:#fff;font-weight:900;font-size:40px;padding:20px 54px;border-radius:999px">프로필 링크에서 무료로 보기 →</div>
    <div style="font-size:26px;color:#666;margin-top:12px">카톡에서 '${CHANNEL}' 채널 추가하면 매일 아침 받아요</div>
  </div>
  <img class="art" src="${img}" style="height:170px;position:absolute;bottom:14px">`);
}

/* ---------------- 캡션 · 다운로드 페이지 ---------------- */
function captions(T, g, list, texts) {
  const rel = REL[relation(g)];
  const lines = list.map((f, i) => `${f.z.emoji} ${f.z.name}띠 — ${texts[i].head}`).join('\n');
  const head = `🍀${T.y}년 ${T.md}(${T.wd}) 오늘의 운세🍀\n${g.year.name}년 · ${g.month.name}월 · ${g.day.name}일\n\n` +
    `📜 ${g.day.name}일은 '${rel.sub}'입니다.\n\n${lines}\n\n`;
  const tags = `#오늘의운세 #띠별운세 #오늘운세 #운세 #일진 #${g.day.name}일 #무료운세 #2027신년운세 #신년운세 #정미년 #띠궁합 #${T.md.replace(/\s/g, '')}운세`;
  return {
    insta: head + '👉 내 띠 자세한 풀이 · 2027 신년운세 · 띠 궁합은 프로필 링크에서 (무료)\n' +
      `💬 카톡 '${CHANNEL}' 채널 추가하면 매일 아침 받아요\n\n※ 재미로 보는 콘텐츠입니다\n\n` + tags + '\n',
    fb: head + `👉 내 띠 자세한 풀이 · 2027 신년운세 · 띠 궁합 (무료)\n${SITE}\n\n` +
      `💬 카톡 '${CHANNEL}' 채널 추가하면 매일 아침 받아요\n\n※ 재미로 보는 콘텐츠입니다\n`
  };
}

function galleryHtml(T, n, cap) {
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const btn = (id, label) => `<button onclick="var b=this;navigator.clipboard.writeText(document.getElementById('${id}').textContent).then(function(){b.textContent='복사됨 ✓'})">${label}</button>`;
  return `<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>${T.md} 카드뉴스</title>
<style>body{margin:0;background:#111;color:#eee;font:15px/1.6 system-ui,sans-serif}main{max-width:540px;margin:0 auto;padding:16px}
img{width:100%;display:block;border-radius:10px;margin:0 0 12px}pre{white-space:pre-wrap;background:#1d1d1d;padding:14px;border-radius:10px}
button{width:100%;padding:14px;border:0;border-radius:10px;font-weight:800;font-size:16px;margin:6px 0;background:#e6c675;color:#1a1508}</style></head>
<body><main><h1 style="font-size:20px">${T.md} ${T.wd} 카드뉴스 (${n}장)</h1>
<p>사진을 길게 눌러 저장한 뒤, 인스타에서 여러 장 올리기로 순서대로 고르세요.</p>
${Array.from({ length: n }, (_, k) => `<img src="${String(k + 1).padStart(2, '0')}.jpg" alt="${k + 1}">`).join('\n')}
${btn('ci', '인스타 캡션 복사')}<pre id="ci">${esc(cap.insta)}</pre>
${btn('cf', '페이스북 캡션 복사')}<pre id="cf">${esc(cap.fb)}</pre></main></body></html>`;
}

/* ---------------- 실행 ---------------- */
(async () => {
  const browser = await chromium.launch();
  const site = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const base = 'file://' + path.join(ROOT, 'index.html') + '?date=' + DATE;
  await site.goto(base);
  const list = await site.evaluate(() => window.UNSE_API.ZODIACS.map((z) => window.UNSE_API.todayFortune(z)));

  // 마지막 장에 넣을 실제 사이트 화면
  fs.mkdirSync(OUT, { recursive: true });
  const shot = async (hash, file) => {
    await site.goto('about:blank');
    await site.goto(base + hash);
    await site.waitForTimeout(900);
    await site.addStyleTag({ content: '.tabs{display:none!important}' });
    await site.evaluate(() => window.scrollTo(0, 0));
    const p = path.join(OUT, file);
    await (await site.$('.results:not([hidden]) .card')).screenshot({ path: p, type: 'jpeg', quality: 80 });
    return 'file://' + p;
  };
  const shots = [await shot('#2027-sheep', '.s1.jpg'), await shot('#match-rabbit-pig', '.s2.jpg')];

  const [y, m, d] = DATE.split('-').map(Number);
  const WD = ['일', '월', '화', '수', '목', '금', '토'];
  const wi = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  const T = { y, md: `${m}월 ${d}일`, wd: WD[wi] + '요일', wd1: WD[wi] };
  const g = ganji(DATE);
  const texts = list.map((f) => zodiacText(f, g));

  const slides = [slideCover(T, g, m), slideDay(T, g, m)];
  for (let k = 0; k < 6; k++) slides.push(slidePair(T, g, m, [0, 1].map((j) => ({ f: list[k * 2 + j], t: texts[k * 2 + j] })), k + 1));
  slides.push(slideCta(T, m, shots));

  const pg = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  const tmp = path.join(OUT, '.slide.html');
  for (let k = 0; k < slides.length; k++) {
    fs.writeFileSync(tmp, slides[k]);
    await pg.goto('file://' + tmp);
    await pg.evaluate(() => document.fonts.ready);
    await pg.waitForTimeout(200);
    await pg.screenshot({ path: path.join(OUT, String(k + 1).padStart(2, '0') + '.jpg'), type: 'jpeg', quality: 88 });
  }
  await browser.close();
  ['.slide.html', '.s1.jpg', '.s2.jpg'].forEach((f) => fs.rmSync(path.join(OUT, f), { force: true }));

  const cap = captions(T, g, list, texts);
  fs.writeFileSync(path.join(OUT, 'caption_instagram.txt'), cap.insta);
  fs.writeFileSync(path.join(OUT, 'caption_facebook.txt'), cap.fb);
  fs.writeFileSync(path.join(OUT, 'index.html'), galleryHtml(T, slides.length, cap));
  console.log(`${DATE} · ${g.year.name}년 ${g.month.name}월 ${g.day.name}일 → ${slides.length}장 · ${OUT}`);
})();
