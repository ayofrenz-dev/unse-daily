/* =========================================================
   🔮 운세 사이트 설정 파일
   ---------------------------------------------------------
   이 파일 하나만 고치면 사이트 전체가 바뀝니다.
   (index.html / style.css / app.js 는 건드리지 않아도 됩니다.)
   1) 카카오톡 채널 주소
   2) 애드센스(또는 제휴 배너) 코드
   3) 메인 화면 '오늘의 이슈' 뉴스·클릭형 광고 카드
   4) 쿠팡 파트너스 - 메인 '오늘의 인기 개운 아이템' + 결과 '오행별 개운 아이템'
   ========================================================= */
window.UNSE_CONFIG = {

  /* 사이트 기본 정보 --------------------------------------- */
  siteUrl: 'https://ayofrenz-dev.github.io/unse-daily/',
  siteName: '운세',

  /* 1) 카카오톡 채널 --------------------------------------
     카카오톡 채널 관리자센터 > 채널 홈 URL 에 있는 주소를
     아래 따옴표 안에 그대로 넣으면 '채널 소식 받기' 버튼이
     바로 그 채널로 연결됩니다.
     예) kakaoChannelUrl: 'http://pf.kakao.com/_xjAbCdEf/123456' */
  kakaoChannelUrl: 'http://pf.kakao.com/_xmxnxlxib',
  kakaoChannelName: '운세',

  /* 방문 통계 (Google Analytics 4) -----------------------
     analytics.google.com 에서 '측정 ID'(G-로 시작)를 만들어 넣으면
     방문자 수와 쿠팡·뉴스·카톡 버튼 클릭 수를 볼 수 있습니다.
     예) ga4Id: 'G-ABCD123456' */
  analytics: {
    ga4Id: ''
  },

  /* 2) 광고(애드센스 / 제휴 배너) -------------------------
     [방법 A] 애드센스 승인 후
        - enabled: true
        - client: 'ca-pub-0000000000000000'
        - slots.mid / slots.bottom: 광고 단위 슬롯 번호
     [방법 B] 애드센스 없이 클릭형 뉴스·제휴 배너 HTML을 직접 넣을 때
        - customMidHtml / customBottomHtml 에 배너 HTML 을 그대로 붙여넣기
     아무것도 넣지 않으면 '광고 영역' 미리보기 카드가 표시됩니다. */
  adsense: {
    enabled: false,
    client: '',
    slots: {
      mid: '',      // 결과 중간 광고 슬롯 번호
      bottom: ''    // 결과 하단 광고 슬롯 번호
    },
    customMidHtml: '',
    customBottomHtml: ''
  },

  /* 3) 메인 화면 '오늘의 이슈' — 뉴스 · 클릭형 광고 ----------
     띠 선택 그리드 바로 아래(결과 보기 전)에 나오는 카드입니다.
     - items: 카드 2~4개. title / source / time 만 바꿔도 새 카드처럼 보입니다.
         badge : 카드 썸네일 위 작은 이름표 (운세·생활·이슈 등)
         thumb : 기사 썸네일 사진 (assets/news/ 안의 파일). 비우면 emoji 그림.
         emoji : thumb 가 없거나 사진이 안 뜰 때만 쓰는 대체 그림
         tone  : 썸네일 색 — 'gold' | 'mint' | 'violet' | 'rose' (사진이 없을 때)
         query : link 가 비어 있을 때 눌러서 갈 뉴스 검색어
     - link: 실제 기사·광고 랜딩 주소. 비우면 query(없으면 제목)로 뉴스 검색이 열립니다.
     - nativeHtml: 애드핏·데이블·타불라·애드센스 같은 '클릭하면 돈이 되는'
       광고 스크립트를 여기에 붙여넣으면, 위 미리보기 카드 대신 그 광고가
       이 자리에 바로 나옵니다. (스크립트 실행되도록 app.js가 처리합니다)
       예) 애드핏 반응형:
         '<ins class="kakao_ad_area" style="display:none;" data-ad-unit="DAN-xxxx" data-ad-width="320" data-ad-height="100"></ins>'
         '<script src="//t1.daumcdn.net/kas/static/ba.min.js" async></script>' */
  news: {
    enabled: true,
    title: '오늘의 이슈',
    subtitle: '많이 보는 소식 · 생활 꿀팁',
    adLabel: 'AD · 제휴',
    nativeHtml: '',
    items: [
      {
        badge: '생활', emoji: '🧄', tone: 'mint',
        thumb: 'assets/news/garlic-sugar-tip.jpg',
        title: '다진 마늘에 설탕 넣어보세요… 끝까지 신선하게 보관하는 법',
        source: '위키푸디', time: '12월 18일',
        query: '다진 마늘 보관법 설탕', link: 'https://im.newspic.kr/5aB70eP'
      },
      {
        badge: '이슈', emoji: '🎹', tone: 'gold',
        thumb: 'assets/news/chosungjin-airport.jpg',
        title: '세계적인 피아니스트 조성진도 당했다…독일 공항서 겪은 황당한 인종차별',
        source: '위키트리', time: '12월 18일',
        query: '조성진 독일 공항 인종차별', link: 'https://im.newspic.kr/vdLSkqO'
      }
    ],
    /* 운세 풀이 사이사이에 들어가는 뉴스·클릭형 카드 */
    inline: [
      {
        badge: '생활', emoji: '🥩', tone: 'mint',
        thumb: 'assets/news/jeyuk-mixcoffee.jpg',
        title: "제육볶음 만들 때 '믹스커피' 한 봉 꺼내 보세요… 돼지고기 잡내 줄이는 양념법",
        source: '위키푸디', time: '12월 18일',
        query: '제육볶음 믹스커피 잡내', link: 'https://im.newspic.kr/mVbEdy0'
      },
      {
        badge: '유머', emoji: '📷', tone: 'violet',
        thumb: 'assets/news/used-memorycard.jpg',
        title: '중고 메모리카드를 샀는데 나온 사진.jpg',
        source: '엠봉', time: '12월 19일',
        query: '중고 메모리카드 사진', link: 'https://im.newspic.kr/6Zw65cL'
      },
      {
        badge: '감동', emoji: '🐱', tone: 'rose',
        thumb: 'assets/news/stray-cat-letter.jpg',
        title: '길냥이 입양하고 이웃들에게 편지 돌렸더니',
        source: '엠봉', time: '12월 19일',
        query: '길냥이 입양 편지', link: 'https://im.newspic.kr/dnNRfcK'
      }
    ]
  },

  /* 4) 쿠팡 파트너스 --------------------------------------
     [main] 메인 화면(띠 선택 전)에 바로 보이는 '오늘의 인기 개운 아이템'
        - items 3개를 가로 카드로 보여 줍니다 (카드를 누르면 그 상품으로 이동).
        - allText / allUrl: 지금은 화면에 쓰지 않습니다 (버튼 없앰).
     [items] 띠를 고른 뒤 결과 화면의 '오행별 개운 아이템'
        - 오행(수/목/화/토/금)별로 묶여 있고, 그날 띠의 오행에 맞는 아이템이 나옵니다.
     - 각 상품의 link 에 파트너스 단축 링크(https://link.coupang.com/a/...)를 넣으세요.
       비워 두면 그 상품 keyword 로 쿠팡 검색이 열립니다.
     - image : assets/products/ 안의 실제 상품 사진 (1:1 정사각). 비면 emoji 로 대체됩니다.
     - reason: 상품 사진 아래에 나오는 운세·개운 한 줄 코멘트 (15~25자).
     - price : 참고용으로만 남겨 둡니다. 화면에는 표시되지 않습니다.
     (2026-12-19 갱신: 네이버+ 스토어 '많이 본 BEST' 1~95위 기준, 가격대 무관) */
  coupang: {
    enabled: true,
    partnersId: '',   // 쿠팡 파트너스 ID (참고용, 링크에 자동 반영되지는 않습니다)
    disclosure: '이 페이지는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.',

    /* 메인 화면 추천템 ------------------------------------
       네이버쇼핑 베스트에서 가장 많이 본·구매한 상위템과 같은 상품 */
    main: {
      enabled: true,
      title: '오늘의 인기 개운 아이템',
      subtitle: '지금 네이버쇼핑에서 가장 많이 보는 행운템',
      allText: '쿠팡에서 확인하기',
      allUrl: 'https://link.coupang.com/a/jvPTbyfuxM',
      items: [
        { image: 'assets/products/shinil-humidifier-25l.jpg', emoji: '💧', reason: '마른 기운을 눅여 하루의 흐름을', name: '신일 대용량 가습기 25L', desc: '오늘 네이버에서 가장 많이 본 4위 상품. 메마른 기운을 물로 채웁니다', price: '239,000원', keyword: '신일 대용량 가습기', link: 'https://link.coupang.com/a/jubsOieC6K' },
        { image: 'assets/products/tongyeong-oyster.jpg', emoji: '🦪', reason: '겨울 바다가 건네는 짭조름한 기운', name: '통영 산지직송 당일경매 최상급 생굴 1kg', desc: '많이 본 5·6위 상품. 겨울 바다의 기운으로 속을 채웁니다', price: '15,400원', keyword: '통영 생굴', link: 'https://link.coupang.com/a/jvPTbyfuxM' },
        { image: 'assets/products/shinil-heater-2in1.jpg', emoji: '🔥', reason: '몸을 데워 하루의 열을 올리는', name: '신일 2in1 전기히터 SEH-CB7788FU', desc: '많이 본 7위. 방의 찬 기운을 걷어야 사람도 기회도 들어옵니다', price: '118,000원', keyword: '신일 전기히터', link: 'https://link.coupang.com/a/jvPZRjDId2' }
      ]
    },

    /* 운세 풀이 사이사이 문맥 카드 -------------------------
       total: 총운 풀이 뒤 / money: 재물운 뒤 / work: 일·건강운 뒤 / love: 연애·관계 뒤
       해당 자리에 맞는 상품 하나가 골라져 나옵니다. 여러 개 넣으면 띠마다 바뀝니다. */
    picks: {
      total: [
        { image: 'assets/products/shinil-humidifier-25l.jpg', emoji: '💧', reason: '마른 기운을 눅여 하루의 흐름을', name: '신일 대용량 가습기 25L', desc: '오늘의 총운을 받쳐 주는 4위 상품. 물기운이 하루를 고르게 합니다', price: '239,000원', keyword: '신일 대용량 가습기', link: 'https://link.coupang.com/a/jubsOieC6K' },
        { image: 'assets/products/jeju-bangeo-fillet.jpg', emoji: '🐟', reason: '한 해를 마무리하는 바다의 기운', name: '자연산 대방어 필렛 제주산 통영 500g', desc: '많이 본 8·10위. 겨울 바다 기운을 그대로 담은 제철 별미입니다', price: '38,950원', keyword: '대방어 필렛', link: 'https://link.coupang.com/a/jvP3ZM9YGG' }
      ],
      money: [
        { image: 'assets/products/bisulsan-rice-10kg.jpg', emoji: '🍚', reason: '곳간을 채우는 든든한 한 포대', name: '비슬산 2026년 햅쌀 천년지기 백미 10kg', desc: '재물운의 기본은 곳간입니다. 오늘 많이 본 26위 쌀로 채우세요', price: '30,800원', keyword: '햅쌀 10kg', link: 'https://link.coupang.com/a/jvP6rWU2Sq' },
        { image: 'assets/products/jeju-tangerine.jpg', emoji: '🍊', reason: '겨울 햇살을 닮은 열매의 기운', name: '제주 고당도 타이벡 감귤 5kg', desc: '많이 본 11위 타이벡귤. 새콤달콤한 기운으로 막힌 흐름을 틔웁니다', price: '13,400원', keyword: '제주 타이벡 감귤', link: 'https://link.coupang.com/a/jua98bGJgW' }
      ],
      work: [
        { image: 'assets/products/boasnet-business-card.jpg', emoji: '💼', reason: '이름을 내미는 일이 기회를 부르는', name: '보아스넷 명함제작 200매', desc: '많이 본 14위. 이름을 다듬어 내미는 일이 일운을 엽니다', price: '19,000원', keyword: '명함 제작', link: 'https://link.coupang.com/a/jswh4oCxl6' },
        { image: 'assets/products/kirue-hanger.png', emoji: '🧥', reason: '흩어진 옷과 일을 제자리에 세우는', name: '키루에 이동식 행거 철제 옷걸이행거', desc: '오늘 86위 이동식 행거와 같은 계열. 옷장 속 흐름이 트이면 일도 트입니다', price: '23,000원', keyword: '이동식 행거', link: 'https://link.coupang.com/a/jAOCmRhw0y' }
      ],
      love: [
        { image: 'assets/products/rocketfresh-strawberry.jpg', emoji: '🍓', reason: '겨울 첫 열매로 마음을 여는', name: '쿠팡 로켓프레시 설향 딸기 500g', desc: '많이 본 18위 딸기. 달콤한 한 알이 굳은 대화를 풉니다', price: '9,990원', keyword: '설향 딸기', link: 'https://link.coupang.com/a/jy91rCwcIm' },
        { image: 'assets/products/cheongsong-apple.jpg', emoji: '🍎', reason: '동글게 여무는 마음의 결실', name: '훈이네 경북 청송 꿀사과 5kg', desc: '사과처럼 단단하고 붉은 마음이 관계를 데웁니다', price: '32,900원', keyword: '청송 사과', link: 'https://link.coupang.com/a/jvQmPhNIwm' }
      ]
    },

    /* 결과 화면 오행별 추천템 ------------------------------- */
    items: {
      '수': [
        { image: 'assets/products/shinil-humidifier-25l.jpg', emoji: '💧', reason: '마른 공기에 물기운을 돌리는', name: '신일 대용량 가습기 25L', desc: '수(水)의 기운은 겨울 물에서 옵니다. 오늘 많이 본 4위 대용량 가습기로 방의 마른 기운을 채워 보세요.', price: '239,000원', keyword: '신일 대용량 가습기', link: 'https://link.coupang.com/a/jubsOieC6K' },
        { image: 'assets/products/tongyeong-oyster.jpg', emoji: '🦪', reason: '겨울 바다가 건네는 짭조름한 기운', name: '통영 산지직송 당일경매 최상급 생굴 1kg', desc: '겨울 바다 기운을 그대로 담은 제철 별미. 오늘 5·6위 생굴입니다.', price: '15,400원', keyword: '통영 생굴', link: 'https://link.coupang.com/a/jvPTbyfuxM' },
        { image: 'assets/products/jeju-bangeo-fillet.jpg', emoji: '🐟', reason: '한 해를 마무리하는 바다의 기운', name: '자연산 대방어 필렛 제주산 통영 500g', desc: '많이 본 8·10위 대방어. 겨울 바다 기운을 그대로 담은 제철 별미입니다.', price: '38,950원', keyword: '대방어 필렛', link: 'https://link.coupang.com/a/jvP3ZM9YGG' },
        { image: 'assets/products/hongge-crab.jpg', emoji: '🦀', reason: '붉은 껍질에 겨울 바다의 활기를', name: '속초 박달홍게 자숙 5kg', desc: '오늘 56·77위 홍게와 같은 겨울 바다 별미. 붉은 기운으로 활력을 더해 보세요.', price: '59,900원', keyword: '박달홍게', link: 'https://link.coupang.com/a/jlSuumtZoO' }
      ],
      '목': [
        { image: 'assets/products/jeju-tangerine.jpg', emoji: '🍊', reason: '겨울 햇살을 닮은 열매의 기운', name: '제주 고당도 타이벡 감귤 5kg', desc: '목(木)은 자라나는 기운입니다. 많이 본 11위 타이벡귤로 새 기운을 들이세요.', price: '13,400원', keyword: '제주 타이벡 감귤', link: 'https://link.coupang.com/a/jua98bGJgW' },
        { image: 'assets/products/rocketfresh-strawberry.jpg', emoji: '🍓', reason: '겨울 첫 열매로 기운을 밝히는', name: '쿠팡 로켓프레시 설향 딸기 500g', desc: '많이 본 18위. 붉은 열매 하나가 굳은 기운을 풉니다.', price: '9,990원', keyword: '설향 딸기', link: 'https://link.coupang.com/a/jy91rCwcIm' },
        { image: 'assets/products/cheongsong-apple.jpg', emoji: '🍎', reason: '동글게 여무는 마음의 결실', name: '훈이네 경북 청송 꿀사과 5kg', desc: '많이 본 32위 사과. 사과처럼 단단하고 붉은 마음이 관계를 데웁니다.', price: '32,900원', keyword: '청송 사과', link: 'https://link.coupang.com/a/jvQmPhNIwm' },
        { image: 'assets/products/gyultam-tangerine-2kg.jpg', emoji: '🍊', reason: '당도 고른 열매로 맛을 다스리는', name: '귤탐 당도선별 11Brix 감귤 2kg', desc: '많이 본 49·70위 감귤과 같은 겨울 귤. 로켓프레시로 바로 받습니다.', price: '11,200원', keyword: '귤탐 감귤', link: 'https://link.coupang.com/a/jy90rEURNs' }
      ],
      '화': [
        { image: 'assets/products/shinil-heater-2in1.jpg', emoji: '🔥', reason: '몸을 데워 하루의 열을 올리는', name: '신일 2in1 전기히터 SEH-CB7788FU', desc: '화(火)의 기운을 채우는 가장 확실한 방법은 몸을 데우는 일. 많이 본 7위 난로입니다.', price: '118,000원', keyword: '신일 전기히터', link: 'https://link.coupang.com/a/jvPZRjDId2' },
        { image: 'assets/products/shinil-carbon-heater.jpg', emoji: '♨️', reason: '오방의 온기를 한 몸에 모으는', name: '신일 카본 전기히터 히트타워', desc: '많이 본 38·62위 신일 히터와 같은 계열. 온기를 사방으로 돌립니다.', price: '128,000원', keyword: '신일 전기히터', link: 'https://link.coupang.com/a/jua7yKV78e' },
        { image: 'assets/products/homeplanet-convection-heater.jpg', emoji: '♨️', reason: '방의 온기를 고르게 채우는', name: '홈플래닛 리모컨 컨벡션 히터', desc: '겨울 방의 온기를 고르게 채우는 컨벡션 히터. 온기가 고르면 마음도 고르게 자리 잡습니다.', price: '49,990원', keyword: '컨벡션 히터', link: 'https://link.coupang.com/a/jvQg9dLNsG' },
        { image: 'assets/products/hanil-carbonmat.jpg', emoji: '🛌', reason: '몸을 눕혀 온기를 까는', name: '일신한일의료기 웨이브 탄소매트 1인용', desc: '겨울 밤 잠자리의 온기가 다음 날의 열을 만듭니다.', price: '119,000원', keyword: '한일의료기 탄소매트', link: 'https://link.coupang.com/a/jvQiky7YOG' }
      ],
      '토': [
        { image: 'assets/products/haenam-goguma.jpg', emoji: '🍠', reason: '땅속에서 여문 단맛의 기운', name: '똘순이네 해남 꿀고구마 베니하루카 2kg', desc: '많이 본 12위. 겨울 땅의 기운이 가장 진한 식재료입니다.', price: '8,890원', keyword: '해남 꿀고구마', link: 'https://link.coupang.com/a/jvP9bj1UxU' },
        { image: 'assets/products/bisulsan-rice-10kg.jpg', emoji: '🍚', reason: '한 해의 곳간을 채우는 첫 곡식', name: '비슬산 2026년 햅쌀 천년지기 백미 10kg', desc: '땅에서 난 것이 곳간을 채웁니다. 많이 본 26위 쌀로 토(土)의 기운을 담아 보세요.', price: '30,800원', keyword: '햅쌀 10kg', link: 'https://link.coupang.com/a/jvP6rWU2Sq' },
        { image: 'assets/products/kirue-hanger.png', emoji: '🧥', reason: '흩어진 옷과 기운을 제자리에 세우는', name: '키루에 이동식 행거 철제 옷걸이행거', desc: '오늘 86위 이동식 행거와 같은 계열. 옷과 기운을 제자리에 세우면 하루가 가벼워집니다.', price: '23,000원', keyword: '이동식 행거', link: 'https://link.coupang.com/a/jAOCmRhw0y' },
        { image: 'assets/products/angle-shelf-4tier.jpg', emoji: '🗄️', reason: '흩어진 것을 제자리에 세우는', name: '아이코지 철제 앵글 선반 4단', desc: '많이 본 28·59·65위 앵글 선반과 같은 철제 선반. 자리를 잡으면 기운도 잡힙니다.', price: '45,800원', keyword: '철제 앵글 선반', link: 'https://link.coupang.com/a/jvQeNw2JR6' }
      ],
      '금': [
        { image: 'assets/products/blooming-bidet.jpg', emoji: '🚿', reason: '묵은 것을 씻어 새 기운을 들이는', name: '블루밍 안심세척 방수비데 IPX500A PLUS', desc: '오늘 79위 비데와 같은 위생 가전. 몸과 집을 말끔히 씻어 금(金)의 기운을 다듬으세요.', price: '166,900원', keyword: '블루밍 비데', link: 'https://link.coupang.com/a/jAODjUjWoK' },
        { image: 'assets/products/klappa-mini-vacuum.jpg', emoji: '🧹', reason: '묵은 먼지를 걷어 흐름을 트는', name: '클래파 DC모터 무선 미니 청소기', desc: '금(金)은 다듬는 기운. 많이 본 17위 무선 미니 청소기로 틈새의 먼지를 걷어 내세요.', price: '29,500원', keyword: '무선 미니 청소기', link: 'https://link.coupang.com/a/jy9YnpQ3P2' },
        { image: 'assets/products/pgunicorn-gundam.jpg', emoji: '🤖', reason: '하나씩 맞춰 끝까지 세우는', name: 'PGU 뉴건담 프라모델', desc: '많이 본 43위. 손끝으로 집중을 세우는 날, 금(金)의 기운이 완성됩니다.', price: '140,600원', keyword: 'PGU 뉴건담', link: 'https://link.coupang.com/a/jkdAkMxxYG' },
        { image: 'assets/products/boasnet-business-card.jpg', emoji: '💼', reason: '이름을 내미는 일이 기회를 부르는', name: '보아스넷 명함제작 200매', desc: '많이 본 14위. 이름을 다듬어 내미는 일이 일운을 엽니다.', price: '19,000원', keyword: '명함 제작', link: 'https://link.coupang.com/a/jswh4oCxl6' },
        { image: 'assets/products/samsung-360-griptok.jpg', emoji: '📱', reason: '손안의 기운을 단단히 잡아주는', name: '삼성 360 스탠드 마그넷 그립톡', desc: '많이 본 69위. 손에 쥔 기운이 흔들리지 않게 잡아 줍니다.', price: '95,800원', keyword: '삼성 360 그립톡', link: 'https://link.coupang.com/a/jnxlXHO4zI' }
      ]
    }
  }

};
