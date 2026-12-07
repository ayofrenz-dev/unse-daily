/* 오늘의 띠별 운세 카드뉴스 (인스타·페이스북 4:5, 1080×1350, 15장)
   사용: node tools/cardnews.js 2026-12-08      (날짜를 비우면 내일, KST)
   결과: cardnews/2026-12-08/01.jpg ~ 15.jpg, caption_instagram.txt, caption_facebook.txt, index.html

   구성: 1 표지 → 2 오늘은 어떤 날 + 띠 순위(1~12위) → 3~14 띠별 운세(1장에 1띠) → 15 신년운세·궁합 안내
   - 띠별 총운·행운의 색·할 일은 사이트(app.js)와 같은 계산이라 카드와 사이트가 항상 일치합니다.
   - 그림: tools/art/cover.jpg (표지 1080×1350, 아래쪽 날짜 칸은 매일 새로 씀)
           tools/art/zodiac/00.jpg ~ 11.jpg (띠별 상단 배너 3:1, 쥐=00 … 돼지=11)
   - 글자는 인스타 안전지대 안에 둡니다: 오른쪽 140px(하트·댓글·공유·저장), 아래 200px(아이디·캡션), 위 110px(장 번호).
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
const OUT = process.env.OUT_DIR ? path.resolve(process.env.OUT_DIR) : path.join(ROOT, 'cardnews', DATE);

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
    `오늘은 '${f.doIt}' 하나만 챙겨도 흐름이 좋아집니다.`].filter(Boolean).join(' ');
  const evening = pick(EVENING, r);
  const used = new Set();
  const tips = z.years.split('·').map((yy) => {
    let t; do { t = pick(TIPS, r); } while (used.has(t)); used.add(t);
    return { y: yy.slice(2), t };
  });
  return { head, body: body + ' ' + evening, cardBody: body, tips };
}

/* ---------------- 디자인: 노란 크레용 스티커 ---------------- */
const ZART = (i) => 'file://' + path.join(__dirname, 'art', 'zodiac', String(i).padStart(2, '0') + '.jpg');
const ZFACE = (i) => 'file://' + path.join(__dirname, 'art', 'zodiac', 'face_' + String(i).padStart(2, '0') + '.jpg'); // 표지에서 잘라 낸 얼굴
const INK = '#3d2b1f', YEL = '#fcde7f', CREAM = '#fffaea', ORG = '#ef7f3a';
/* 카드 바탕색 (배너의 노랑과 구분되게). 표지는 그림 그대로 */
const THEMES = {
  yellow: { bg: YEL, fg: INK, pillBg: INK, pillFg: YEL, dot: '#fff' },
  cream: { bg: '#fbf4e2', fg: INK, pillBg: INK, pillFg: YEL, dot: '#f2cf6b' },
  peach: { bg: '#fbe3d2', fg: INK, pillBg: INK, pillFg: YEL, dot: '#fff' },
  choco: { bg: '#4a3426', fg: '#fff1cf', pillBg: YEL, pillFg: INK, dot: YEL }
};
const TH = THEMES[process.env.THEME] || THEMES.cream;
const MEDAL = ['#f2b51f', '#b9c1cc', '#d08a4e'];
/* 인스타 안전지대: 오른쪽(하트·댓글·공유·저장 버튼), 아래(아이디·캡션), 위 오른쪽(장 번호)을 피해 글자를 둡니다 */
const SAFE = { top: 110, bottom: 200, left: 64, right: 140 };
const PAD = `padding-left:${SAFE.left}px;padding-right:${SAFE.right}px`;

function avatar(i, size, ring = '#fff') {
  return `<div style="width:${size}px;height:${size}px;border-radius:50%;flex:0 0 ${size}px;background:url(${ZFACE(i)}) center/112% no-repeat ${YEL};border:${Math.max(4, size * .045)}px solid ${ring};box-shadow:0 ${size * .05}px 0 rgba(61,43,31,.18)"></div>`;
}
function rankTag(rank, big) {
  const top = rank <= 3, fs = big ? 40 : 26;
  return `<span style="display:inline-block;font-family:J;font-size:${fs}px;line-height:1;padding:${big ? '14px 26px' : '8px 16px'};border-radius:999px;background:${top ? MEDAL[rank - 1] : '#fff'};color:${top ? '#fff' : INK};border:3px solid ${INK};box-shadow:0 4px 0 ${INK}">${rank === 1 ? '👑 ' : ''}오늘 ${rank}위</span>`;
}
const bar = (v, col, w) => `<div style="height:16px;width:${w}px;border-radius:9px;background:#efe6cc;overflow:hidden"><div style="height:100%;width:${v}%;background:${col};border-radius:9px"></div></div>`;
function doodles(seedKey) { // 배경 낙서 별·반짝이
  const r = rng(hash32('doodle|' + seedKey)); let s = '';
  for (let k = 0; k < 26; k++) {
    const x = (r() * 1080).toFixed(0), y = (r() * 1350).toFixed(0), sz = 10 + r() * 16, rot = (r() * 90).toFixed(0);
    s += r() < .5
      ? `<path transform="translate(${x} ${y}) rotate(${rot}) scale(${(sz / 20).toFixed(2)})" d="M0-10 Q2-2 10 0 Q2 2 0 10 Q-2 2-10 0 Q-2-2 0-10Z" fill="${TH.dot}" opacity=".55"/>`
      : `<circle cx="${x}" cy="${y}" r="${(sz / 5).toFixed(1)}" fill="${TH.dot}" opacity=".45"/>`;
  }
  return `<svg style="position:absolute;inset:0;z-index:0" width="1080" height="1350">${s}</svg>`;
}

/* ---------------- 공통 스타일 ---------------- */
const font = (f) => 'file://' + path.join(__dirname, 'fonts', f);
const CSS = `
@font-face{font-family:K;font-weight:500;src:url(${font('noto-sans-kr-latin-500-normal.woff2')});unicode-range:U+0000-024F,U+2000-206F}
@font-face{font-family:K;font-weight:500;src:url(${font('noto-sans-kr-korean-500-normal.woff2')});unicode-range:U+1100-11FF,U+3000-303F,U+3130-318F,U+AC00-D7A3,U+4E00-9FFF}
@font-face{font-family:K;font-weight:900;src:url(${font('noto-sans-kr-latin-900-normal.woff2')});unicode-range:U+0000-024F,U+2000-206F}
@font-face{font-family:K;font-weight:900;src:url(${font('noto-sans-kr-korean-900-normal.woff2')});unicode-range:U+1100-11FF,U+3000-303F,U+3130-318F,U+AC00-D7A3,U+4E00-9FFF}
@font-face{font-family:J;src:url(${font('jua-latin-400-normal.woff2')});unicode-range:U+0000-024F,U+2000-206F}
@font-face{font-family:J;src:url(${font('jua-korean-400-normal.woff2')});unicode-range:U+1100-11FF,U+3000-303F,U+3130-318F,U+AC00-D7A3,U+4E00-9FFF}
*{margin:0;box-sizing:border-box}
body{position:relative;width:1080px;height:1350px;overflow:hidden;background:${TH.bg};color:${TH.fg};font-family:K,"Noto Color Emoji",sans-serif;letter-spacing:-.015em;word-break:keep-all}
.wrap{position:relative;z-index:1}
.paper{background:${CREAM};color:${INK};border:4px solid ${INK};border-radius:36px;box-shadow:0 10px 0 rgba(61,43,31,.22)}
.j{font-family:J,K,sans-serif;font-weight:400;letter-spacing:0}
mark{background:linear-gradient(transparent 55%,#ffe27a 55%);color:${INK};font-weight:900}
.pill{display:inline-block;font-family:J;font-size:30px;padding:10px 26px;border-radius:999px;background:${TH.pillBg};color:${TH.pillFg}}
.chip{display:flex;align-items:center;gap:12px;background:#fff;color:${INK};border:3px solid ${INK};border-radius:20px;padding:10px 16px;font-weight:900;font-size:31px}
.chip small{display:block;font-size:22px;color:#8a7560;font-weight:500}
`;
const page = (inner, seed) => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>${doodles(seed || DATE)}<div class="wrap">${inner}</div></body></html>`;

/* ---------------- 슬라이드 ---------------- */
function slideCover(T, g) {
  // tools/art/cover.jpg 의 아래쪽 날짜 글씨를 덮고 매일 날짜를 새로 씁니다
  return page(`<img src="${'file://' + path.join(__dirname, 'art', 'cover.jpg')}" style="position:absolute;left:0;top:0;width:1080px;height:1350px">
  <div style="position:absolute;left:0;top:1062px;width:1080px;height:288px;background:${YEL}"></div>
  <div style="position:absolute;left:0;right:0;top:22px;text-align:center"><span class="pill" style="background:${INK};color:${YEL};font-size:34px">${T.y}년 ${T.md} ${T.wd} · ${g.day.name}일</span></div>
  <div class="j" style="position:absolute;left:0;right:0;top:1060px;text-align:center;font-size:80px;line-height:1.05;color:${INK}">오늘의 띠별 운세 <span style="font-size:66px">👉</span></div>`, 'cover' + DATE);
}

function slideRank(T, g, list, rank) {
  const rel = REL[relation(g)];
  const ord = list.map((f) => f.z.i).sort((a, b) => rank[a] - rank[b]);
  const row = (i) => { const f = list[i], r = rank[i]; return `<div style="display:flex;align-items:center;gap:12px;height:68px">
      <span class="j" style="width:46px;text-align:center;font-size:38px;color:${r <= 3 ? MEDAL[r - 1] : INK};${r <= 3 ? `-webkit-text-stroke:2px ${INK}` : ''}">${r}</span>
      ${avatar(i, 58)}<span class="j" style="flex:1;font-size:35px">${f.z.name}띠</span>
      <b style="font-size:31px;color:${r <= 3 ? ORG : INK}">${f.total}점</b></div>`; };
  return page(`<div style="padding-top:${SAFE.top - 20}px;${PAD}">
    <div style="display:flex;justify-content:space-between;align-items:center"><span class="pill">${T.md} (${T.wd1}) · ${g.day.name}일</span><span class="j" style="font-size:30px">저장해 두고 보기 📌</span></div>
    <div class="paper" style="margin-top:20px;padding:24px 32px">
      <div class="j" style="font-size:50px">${g.day.name}일은 어떤 날?</div>
      <div style="font-weight:900;font-size:32px;color:${ORG};margin-top:4px">${rel.sub}</div>
      <p style="font-size:29px;line-height:1.5;margin-top:10px">${rel.flow}</p>
      <p style="font-size:29px;line-height:1.5;margin-top:10px;padding-top:10px;border-top:3px dashed #e6d9b5">⚠️ ${rel.care}</p>
    </div>
    <div class="paper" style="margin-top:20px;padding:18px 28px 14px">
      <div class="j" style="font-size:42px;text-align:center;margin-bottom:4px">🏆 오늘의 띠 순위</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;column-gap:34px">
        <div>${ord.slice(0, 6).map(row).join('')}</div><div>${ord.slice(6).map(row).join('')}</div></div>
    </div></div>`, 'rank' + DATE);
}

function slideZodiac(T, g, f, t, r, n) {
  const z = f.z;
  const score = (label, v, col) => `<div style="flex:1"><div style="display:flex;justify-content:space-between;font-weight:900;font-size:30px;margin-bottom:6px"><span>${label}</span><span>${v}</span></div>${bar(v, col, 168)}</div>`;
  const lucky = (icon, label, val) => `<div style="flex:1;display:flex;align-items:center;gap:10px;padding:0 14px"><span style="flex:0 0 auto">${icon}</span><span><small style="display:block;font-size:24px;color:#8a7560;font-weight:500">${label}</small>${val}</span></div>`;
  return page(`<img src="${ZART(z.i)}" style="display:block;width:1080px;height:202px;object-fit:cover;border-bottom:5px solid ${INK}">
  <div style="position:absolute;left:${SAFE.left}px;right:${SAFE.right}px;top:178px;display:flex;justify-content:space-between;align-items:center">
    <span class="pill" style="font-size:30px;border:4px solid ${TH.bg}">${T.md} (${T.wd1}) ${g.day.name}일 · ${z.name}띠 ${n}/12</span></div>
  <div style="padding-top:34px;${PAD}">
    <div class="paper" style="margin-top:28px;padding:44px 32px 24px;position:relative">
      <div style="position:absolute;right:24px;top:-34px;transform:rotate(3deg)">${rankTag(r, true)}</div>
      <div class="j" style="font-size:${t.head.length > 12 ? 60 : 68}px;line-height:1.15;white-space:nowrap">${t.head}</div>
      <div style="display:flex;gap:20px;align-items:center;margin-top:14px;padding:12px 20px;background:#fff6d6;border-radius:22px">
        <div style="text-align:center;flex:0 0 104px"><div style="font-weight:900;font-size:28px">총운</div><div class="j" style="font-size:80px;line-height:1;color:${ORG}">${f.total}</div></div>
        ${score('💰 재물', f.money, '#e9a92c')}${score('💗 애정', f.love, '#ef8aa6')}${score('💼 일', f.work, '#6aa57a')}
      </div>
      <p class="fit" style="font-size:38px;line-height:1.5;margin-top:14px">${t.cardBody}</p>
    </div>
    <div style="display:flex;margin-top:16px;background:#fff;color:${INK};border:3px solid ${INK};border-radius:22px;padding:12px 4px;font-weight:900;font-size:33px">
      ${lucky(`<span style="display:inline-block;width:38px;height:38px;border-radius:50%;background:${f.color.hex};border:3px solid ${INK};vertical-align:middle"></span>`, '행운 색', f.color.name)}
      ${lucky('<span style="font-size:34px">🍀</span>', '행운 숫자', f.num)}
      ${lucky('<span style="font-size:34px">⏰</span>', '좋은 시간', f.time.replace(/:00/g, '').replace(/^0/, '') + '시')}
    </div>
    <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px 20px;margin-top:16px;font-size:33px">
      ${t.tips.map((x) => `<span><b class="j" style="font-size:35px;color:${ORG}">${x.y}년생</b> ${x.t}</span>`).join('')}
    </div>
  </div>`, 'z' + z.i + DATE);
}

function slideCta(T, shots) {
  const phone = (src, label) => `<div style="flex:1"><div style="background:#fff;border:4px solid ${INK};border-radius:30px;padding:12px;box-shadow:0 8px 0 rgba(61,43,31,.22)">
    <div style="height:380px;border-radius:20px;overflow:hidden;background:#0e1015"><img src="${src}" style="width:100%;display:block"></div></div>
    <div class="j" style="text-align:center;font-size:32px;margin-top:12px">${label}</div></div>`;
  return page(`<div style="text-align:center;padding-top:${SAFE.top - 30}px;${PAD}">
    <span class="pill">${BRAND}</span>
    <div class="j" style="font-size:76px;line-height:1.15;margin-top:18px">2027 신년운세,<br><span style="color:#fff;-webkit-text-stroke:5px ${INK};paint-order:stroke">내 띠로 확인!</span></div>
    <div style="font-weight:900;font-size:30px;margin-top:12px">태어난 해만 넣으면 월별 흐름 · 띠 궁합까지 무료</div>
    <div style="display:flex;gap:26px;margin-top:28px">${phone(shots[0], '2027 신년운세')}${phone(shots[1], '띠 궁합')}</div>
    <div class="j" style="display:inline-block;margin-top:24px;background:${ORG};color:#fff;font-size:40px;padding:18px 44px;border-radius:999px;border:4px solid ${INK};box-shadow:0 6px 0 ${INK}">프로필 링크에서 무료로 보기 →</div>
    <div style="font-weight:900;font-size:28px;margin-top:20px">💬 내 띠는 몇 위? 댓글로 남겨 주세요<br>🔖 저장 · 👫 친구 태그</div>
    <div style="font-size:24px;margin-top:6px">카톡에서 '${CHANNEL}' 채널 추가하면 매일 아침 받아요</div>
  </div>`, 'cta' + DATE);
}

/* ---------------- 캡션 · 다운로드 페이지 ---------------- */
function captions(T, g, list, texts, rank) {
  const rel = REL[relation(g)];
  const top = list.map((f) => f.z.i).sort((a, b) => rank[a] - rank[b]).slice(0, 3);
  const lines = list.map((f, i) => `${f.z.emoji} ${f.z.name}띠 (${rank[i]}위) — ${texts[i].head}`).join('\n');
  const head = `🍀${T.y}년 ${T.md}(${T.wd}) 오늘의 띠별 운세🍀\n${g.year.name}년 · ${g.month.name}월 · ${g.day.name}일\n\n` +
    `🏆 오늘의 TOP3: 🥇${list[top[0]].z.name}띠 🥈${list[top[1]].z.name}띠 🥉${list[top[2]].z.name}띠\n` +
    `📜 ${g.day.name}일은 '${rel.sub}'입니다.\n\n${lines}\n\n💬 내 띠는 몇 위였나요? 댓글로 알려주세요!\n\n`;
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

  // 순위: 총운 → 세 운의 합 → 띠 순서
  const sum = (f) => f.money + f.love + f.work;
  const rank = [];
  list.map((f) => f.z.i).sort((a, b) => list[b].total - list[a].total || sum(list[b]) - sum(list[a]) || a - b)
    .forEach((zi, k) => { rank[zi] = k + 1; });

  const slides = [slideCover(T, g), slideRank(T, g, list, rank)];
  list.forEach((f, k) => slides.push(slideZodiac(T, g, f, texts[k], rank[k], k + 1)));
  slides.push(slideCta(T, shots));

  const pg = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  const tmp = path.join(OUT, '.slide.html');
  for (let k = 0; k < slides.length; k++) {
    fs.writeFileSync(tmp, slides[k]);
    await pg.goto('file://' + tmp);
    await pg.evaluate(() => document.fonts.ready);
    await pg.waitForTimeout(200);
    if (k > 0) { // 안전지대: 넘치면 본문 글자를 1px씩 줄여 맞추고, 그래도 넘치면 알림
      const bottom = await pg.evaluate((limit) => {
        const low = () => Math.max(...[...document.querySelectorAll('.wrap *:not(img)')].map((e) => e.getBoundingClientRect().bottom));
        const p = document.querySelector('.fit');
        while (p && low() > limit && parseFloat(p.style.fontSize) > 31) p.style.fontSize = (parseFloat(p.style.fontSize) - 1) + 'px';
        const rs = [...document.querySelectorAll('.wrap .paper, .wrap .pill')].map((e) => e.getBoundingClientRect().right);
        const tw = document.createTreeWalker(document.querySelector('.wrap'), NodeFilter.SHOW_TEXT);
        for (let n; (n = tw.nextNode());) { if (!n.textContent.trim()) continue; const rg = document.createRange(); rg.selectNodeContents(n); for (const b of rg.getClientRects()) rs.push(b.right); }
        const right = Math.max(...rs);
        return [low(), right];
      }, 1350 - SAFE.bottom);
      if (bottom[0] > 1350 - SAFE.bottom) console.warn(`! ${k + 1}장: 내용이 아래 안전지대를 ${Math.round(bottom[0] - (1350 - SAFE.bottom))}px 넘었습니다`);
      if (bottom[1] > 1080 - SAFE.right + 2) console.warn(`! ${k + 1}장: 내용이 오른쪽 버튼 자리를 ${Math.round(bottom[1] - (1080 - SAFE.right))}px 넘었습니다`);
    }
    await pg.screenshot({ path: path.join(OUT, String(k + 1).padStart(2, '0') + '.jpg'), type: 'jpeg', quality: 88 });
  }
  await browser.close();
  ['.slide.html', '.s1.jpg', '.s2.jpg'].forEach((f) => fs.rmSync(path.join(OUT, f), { force: true }));

  const cap = captions(T, g, list, texts, rank);
  fs.writeFileSync(path.join(OUT, 'caption_instagram.txt'), cap.insta);
  fs.writeFileSync(path.join(OUT, 'caption_facebook.txt'), cap.fb);
  fs.writeFileSync(path.join(OUT, 'index.html'), galleryHtml(T, slides.length, cap));
  console.log(`${DATE} · ${g.year.name}년 ${g.month.name}월 ${g.day.name}일 → ${slides.length}장 · ${OUT}`);
})();
