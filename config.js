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
        badge: '생활', emoji: '🍠', tone: 'gold',
        thumb: 'assets/news/steamed-sweet-potato.jpg',
        title: "[위키꿀팁] '찐고구마' 보관, 2시간 안에 냉장하면 오래 둘 땐 냉동",
        source: '위키트리', time: '12월 21일',
        query: '찐고구마 보관법', link: 'https://im.newspic.kr/y31W3YG'
      },
      {
        badge: '이슈', emoji: '🎟️', tone: 'mint',
        thumb: 'assets/news/lotto-1st-14.jpg',
        title: "로또 1등 14명 나왔다…각자 손에 쥐는 당첨금 무려",
        source: '위키트리', time: '12월 20일',
        query: '로또 1등 14명 당첨금', link: 'https://im.newspic.kr/9ktH2yu'
      }
    ],
    /* 운세 풀이 사이사이에 들어가는 뉴스·클릭형 카드 */
    inline: [
      {
        badge: '유머', emoji: '🏠', tone: 'violet',
        thumb: 'assets/news/floor-noise-revenge.jpg',
        title: '월셋방 얻어 층간소음 복수한 썰.txt',
        source: '유머픽', time: '12월 19일',
        query: '층간소음 복수 썰', link: 'https://im.newspic.kr/gX0i7Lp'
      },
      {
        badge: '연예', emoji: '💐', tone: 'rose',
        thumb: 'assets/news/cha-jungwon-wedding.jpg',
        title: '배우 차정원, 결혼 후 첫 웨딩 화보 공개',
        source: '문화저널코리아', time: '12월 20일',
        query: '차정원 웨딩 화보', link: 'https://im.newspic.kr/JqhGVw9'
      },
      {
        badge: '연예', emoji: '💑', tone: 'gold',
        thumb: 'assets/news/stephanie-bf.jpg',
        title: '스테파니, 23살 연상 남자친구 브래디 앤더슨 누구?',
        source: '국제뉴스', time: '12월 20일',
        query: '스테파니 브래디 앤더슨', link: 'https://im.newspic.kr/waqsIDy'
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
     (2026-12-21 갱신: 네이버+ 스토어 베스트홈 트렌드 기준, 가격대 무관) */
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
      allUrl: 'https://link.coupang.com/a/jD76R02oFw',
      items: [
        { image: 'assets/products/hanil-mini-heater.jpg', emoji: '🔥', reason: '찬 기운 걷고 하루의 열을 올리는', name: '한일 PTC 미니 온풍기 HEF-1000UE', desc: '오늘 네이버쇼핑 TODAY ITEM 1~2위 온풍기. 방의 찬 기운을 걷어야 기회도 들어옵니다', price: '47,500원', keyword: '한일 미니 온풍기', link: 'https://link.coupang.com/a/jD76R02oFw' },
        { image: 'assets/products/paperplane-padding-shoes.jpg', emoji: '🥾', reason: '발끝부터 따뜻하게 발걸음을 세우는', name: '페이퍼플레인 보아털 패딩 방한화 PP1568', desc: '오늘 네이버쇼핑 패딩 슈즈 상위 브랜드. 발이 따뜻해야 바깥일도 흔들림 없이 풀립니다', price: '21,900원', keyword: '페이퍼플레인 방한화', link: 'https://link.coupang.com/a/jD8bngl0kC' },
        { image: 'assets/products/ckd-vitac-1000.jpg', emoji: '🍊', reason: '하루의 활력과 맑은 기운을 채우는', name: '종근당건강 프리미엄 비타C 1000플러스 100정', desc: '오늘 네이버쇼핑 N배송 베스트 비타민C 계열. 몸의 활력이 곧 하루 운의 바탕입니다', price: '10,970원', keyword: '비타민C 1000', link: 'https://link.coupang.com/a/jD79yyzzm8' }
      ]
    },

    /* 운세 풀이 사이사이 문맥 카드 -------------------------
       total: 총운 풀이 뒤 / money: 재물운 뒤 / work: 일·건강운 뒤 / love: 연애·관계 뒤
       해당 자리에 맞는 상품 하나가 골라져 나옵니다. 여러 개 넣으면 띠마다 바뀝니다. */
    picks: {
      total: [
        { image: 'assets/products/hanil-mini-heater.jpg', emoji: '🔥', reason: '찬 기운 걷고 하루의 열을 올리는', name: '한일 PTC 미니 온풍기 HEF-1000UE', desc: '오늘의 총운을 데워 주는 인기 온풍기. 따뜻한 기운이 하루를 든든하게 받칩니다', price: '47,500원', keyword: '한일 미니 온풍기', link: 'https://link.coupang.com/a/jD76R02oFw' },
        { image: 'assets/products/jeju-bangeo-fillet.jpg', emoji: '🐟', reason: '한 해를 마무리하는 바다의 기운', name: '자연산 대방어 필렛 제주산 통영 500g', desc: '겨울 바다의 기운이 하루의 흐름을 든든하게 받칩니다', price: '38,950원', keyword: '대방어 필렛', link: 'https://link.coupang.com/a/jvP3ZM9YGG' }
      ],
      money: [
        { image: 'assets/products/bisulsan-rice-10kg.jpg', emoji: '🍚', reason: '곳간을 채우는 든든한 한 포대', name: '비슬산 2026년 햅쌀 천년지기 백미 10kg', desc: '재물운의 기본은 곳간입니다. 든든한 쌀 한 포대로 채우세요', price: '30,800원', keyword: '햅쌀 10kg', link: 'https://link.coupang.com/a/jvP6rWU2Sq' },
        { image: 'assets/products/jeju-tangerine.jpg', emoji: '🍊', reason: '겨울 햇살을 닮은 열매의 기운', name: '제주 고당도 타이벡 감귤 5kg', desc: '새콤달콤한 기운으로 막힌 재물 흐름을 틔웁니다', price: '13,400원', keyword: '제주 타이벡 감귤', link: 'https://link.coupang.com/a/jua98bGJgW' }
      ],
      work: [
        { image: 'assets/products/ckd-vitac-1000.jpg', emoji: '🍊', reason: '하루의 활력과 맑은 기운을 채우는', name: '종근당건강 프리미엄 비타C 1000플러스 100정', desc: '일운과 건강운의 바탕은 컨디션입니다. 상큼한 비타민으로 기운을 세우세요', price: '10,970원', keyword: '비타민C 1000', link: 'https://link.coupang.com/a/jD79yyzzm8' },
        { image: 'assets/products/paperplane-padding-shoes.jpg', emoji: '🥾', reason: '발끝부터 따뜻하게 발걸음을 세우는', name: '페이퍼플레인 보아털 패딩 방한화 PP1568', desc: '오늘의 바깥일과 이동운을 단단히 받쳐 주는 겨울 방한화입니다', price: '21,900원', keyword: '페이퍼플레인 방한화', link: 'https://link.coupang.com/a/jD8bngl0kC' }
      ],
      love: [
        { image: 'assets/products/nonsan-strawberry.jpg', emoji: '🍓', reason: '겨울 첫 열매로 마음을 여는', name: '논산 고당도 설향딸기 750g', desc: '달콤한 한 알이 굳은 대화를 풉니다', price: '21,900원', keyword: '설향 딸기', link: 'https://link.coupang.com/a/jvQbyov40q' },
        { image: 'assets/products/cheongsong-apple.jpg', emoji: '🍎', reason: '동글게 여무는 마음의 결실', name: '훈이네 경북 청송 꿀사과 5kg', desc: '사과처럼 단단하고 붉은 마음이 관계를 데웁니다', price: '32,900원', keyword: '청송 사과', link: 'https://link.coupang.com/a/jvQmPhNIwm' }
      ]
    },

    /* 결과 화면 오행별 추천템 ------------------------------- */
    items: {
      '수': [
        { image: 'assets/products/jeju-bangeo-fillet.jpg', emoji: '🐟', reason: '한 해를 마무리하는 바다의 기운', name: '자연산 대방어 필렛 제주산 통영 500g', desc: '수(水)의 기운은 겨울 바다에서 옵니다. 오늘 가장 많이 본 1위 대방어로 한 해의 흐름을 다잡아 보세요.', price: '38,950원', keyword: '대방어 필렛', link: 'https://link.coupang.com/a/jvP3ZM9YGG' },
        { image: 'assets/products/tongyeong-oyster.jpg', emoji: '🦪', reason: '겨울 바다가 건네는 짭조름한 기운', name: '통영 산지직송 당일경매 최상급 생굴 1kg', desc: '많이 본 4·21·24위. 겨울 바다 기운을 그대로 담은 제철 별미입니다.', price: '15,400원', keyword: '통영 생굴', link: 'https://link.coupang.com/a/jvPTbyfuxM' },
        { image: 'assets/products/tongyeong-oyster.jpg', emoji: '🦪', reason: '바다가 골라 올린 신선한 기운', name: '바다의품격 통영 세척 깐 생굴 1kg', desc: '많이 본 10위 ‘바다의품격 통영 굴’과 같은 브랜드. 맑은 바다 기운으로 몸을 채워 보세요.', price: '12,770원', keyword: '통영 생굴', link: 'https://link.coupang.com/a/jua4TyF1Ii' },
        { image: 'assets/products/shinil-humidifier-25l.jpg', emoji: '💧', reason: '마른 기운을 눅여 하루의 흐름을', name: '신일 대용량 가습기 25L', desc: '많이 본 41위 대용량 가습기. 메마른 겨울 방의 기운을 물로 채웁니다.', price: '239,000원', keyword: '신일 대용량 가습기', link: 'https://link.coupang.com/a/jubsOieC6K' },
        { image: 'assets/products/hongge-crab.jpg', emoji: '🦀', reason: '붉은 껍질에 겨울 바다의 활기를', name: '속초 박달홍게 자숙 5kg', desc: '오늘 85위 박달 홍게와 같은 겨울 바다 별미. 붉은 기운으로 활력을 더해 보세요.', price: '59,900원', keyword: '박달홍게', link: 'https://link.coupang.com/a/jlSuumtZoO' },
        { image: 'assets/products/guryongpo-gwamegi-set.jpg', emoji: '🐟', reason: '찬바람에 말린 기운이 코를 트는', name: '포항 구룡포 과메기 야채세트', desc: '많이 본 89·90·96위 과메기. 겨울 바닷바람이 만든 제철 별미로 막힌 기운을 틔웁니다.', price: '33,900원', keyword: '포항 과메기', link: 'https://link.coupang.com/a/jsv7QZSaUm' }
      ],
      '목': [
        { image: 'assets/products/ckd-vitac-1000.jpg', emoji: '🍊', reason: '하루의 활력과 맑은 기운을 채우는', name: '종근당건강 프리미엄 비타C 1000플러스 100정', desc: '목(木)은 생동하는 기운입니다. 비타민C로 몸의 활력을 끌어올려 보세요.', price: '10,970원', keyword: '비타민C 1000', link: 'https://link.coupang.com/a/jD79yyzzm8' },
        { image: 'assets/products/jeju-tangerine.jpg', emoji: '🍊', reason: '겨울 햇살을 닮은 열매의 기운', name: '제주 고당도 타이벡 감귤 5kg', desc: '목(木)은 자라나는 기운입니다. 타이벡귤로 새 기운을 들이세요.', price: '13,400원', keyword: '제주 타이벡 감귤', link: 'https://link.coupang.com/a/jua98bGJgW' },
        { image: 'assets/products/jeju-tangerine.jpg', emoji: '🍊', reason: '상큼한 겨울 귤의 새 기운', name: '제주 조생감귤 타이벡 3kg', desc: '많이 본 37위 타이벡 감귤 3kg. 새콤달콤한 기운으로 막힌 흐름을 틔웁니다.', price: '13,400원', keyword: '제주 감귤', link: 'https://link.coupang.com/a/jsv2rUEthY' },
        { image: 'assets/products/nonsan-strawberry.jpg', emoji: '🍓', reason: '겨울 첫 열매로 기운을 밝히는', name: '논산 고당도 설향딸기 750g', desc: '많이 본 48·61위 논산 딸기. 붉은 열매 하나가 굳은 기운을 풉니다.', price: '21,900원', keyword: '설향 딸기', link: 'https://link.coupang.com/a/jvQbyov40q' },
        { image: 'assets/products/cheongsong-apple.jpg', emoji: '🍎', reason: '동글게 여무는 마음의 결실', name: '훈이네 경북 청송 꿀사과 5kg', desc: '많이 본 49·70·97위 사과. 사과처럼 단단하고 붉은 마음이 관계를 데웁니다.', price: '32,900원', keyword: '청송 사과', link: 'https://link.coupang.com/a/jvQmPhNIwm' }
      ],
      '화': [
        { image: 'assets/products/hanil-mini-heater.jpg', emoji: '🔥', reason: '찬 기운 걷고 하루의 열을 올리는', name: '한일 PTC 미니 온풍기 HEF-1000UE', desc: '화(火)의 기운을 채우는 가장 빠른 방법. 오늘 네이버쇼핑 인기 온풍기로 찬 기운을 걷어 내세요.', price: '47,500원', keyword: '한일 미니 온풍기', link: 'https://link.coupang.com/a/jD76R02oFw' },
        { image: 'assets/products/shinil-heater-2in1.jpg', emoji: '🔥', reason: '몸을 데워 하루의 열을 올리는', name: '신일 2in1 전기히터 SEH-CB7788FU', desc: '화(火)의 기운을 채우는 가장 확실한 방법은 몸을 데우는 일입니다.', price: '118,000원', keyword: '신일 전기히터', link: 'https://link.coupang.com/a/jvPZRjDId2' },
        { image: 'assets/products/shinil-carbon-heater.jpg', emoji: '♨️', reason: '오방의 온기를 한 몸에 모으는', name: '신일 카본 전기히터 히트타워', desc: '많이 본 39위 신일 오방난로와 같은 신일 히터 계열. 온기를 사방으로 돌립니다.', price: '128,000원', keyword: '신일 전기히터', link: 'https://link.coupang.com/a/jua7yKV78e' },
        { image: 'assets/products/eomgong-heater.jpg', emoji: '🔥', reason: '방 안의 찬 기운을 불로 눌러 이기는', name: '엄공 하이라이트 전기히터', desc: '많이 본 40·47위 카본 오방난로와 같은 히터 계열. 찬 기운을 불로 눌러 이깁니다.', price: '149,000원', keyword: '엄공 전기히터', link: 'https://link.coupang.com/a/jnxf3IlDqe' },
        { image: 'assets/products/hanil-carbonmat.jpg', emoji: '🛌', reason: '몸을 눕혀 온기를 까는', name: '일신한일의료기 웨이브 탄소매트 1인용', desc: '많이 본 80위 탄소매트와 같은 겨울 침대 난방. 잠자리의 온기가 다음 날의 열을 만듭니다.', price: '119,000원', keyword: '한일의료기 탄소매트', link: 'https://link.coupang.com/a/jvQiky7YOG' },
        { image: 'assets/products/homeplanet-convection-heater.jpg', emoji: '♨️', reason: '방의 온기를 고르게 채우는', name: '홈플래닛 리모컨 컨벡션 히터', desc: '겨울 방의 온기를 고르게 채우는 컨벡션 히터. 온기가 고르면 마음도 고르게 자리 잡습니다.', price: '49,990원', keyword: '컨벡션 히터', link: 'https://link.coupang.com/a/jvQg9dLNsG' }
      ],
      '토': [
        { image: 'assets/products/paperplane-padding-shoes.jpg', emoji: '🥾', reason: '발끝부터 따뜻하게 발걸음을 세우는', name: '페이퍼플레인 보아털 패딩 방한화 PP1568', desc: '땅을 딛는 발이 따뜻해야 토(土)의 기운이 단단해집니다. 겨울 인기 패딩 방한화입니다.', price: '21,900원', keyword: '페이퍼플레인 방한화', link: 'https://link.coupang.com/a/jD8bngl0kC' },
        { image: 'assets/products/bisulsan-rice-10kg.jpg', emoji: '🍚', reason: '한 해의 곳간을 채우는 첫 곡식', name: '비슬산 2026년 햅쌀 천년지기 백미 10kg', desc: '땅에서 난 것이 곳간을 채웁니다. 토(土)의 기운을 담아 보세요.', price: '30,800원', keyword: '햅쌀 10kg', link: 'https://link.coupang.com/a/jvP6rWU2Sq' },
        { image: 'assets/products/haenam-goguma.jpg', emoji: '🍠', reason: '땅속에서 여문 단맛의 기운', name: '똘순이네 해남 꿀고구마 베니하루카 2kg', desc: '많이 본 30·59·71위 꿀고구마와 같은 겨울 땅의 기운. 가장 진한 식재료입니다.', price: '8,890원', keyword: '해남 꿀고구마', link: 'https://link.coupang.com/a/jvP9bj1UxU' },
        { image: 'assets/products/angle-shelf-4tier.jpg', emoji: '🗄️', reason: '흩어진 것을 제자리에 세우는', name: '아이코지 철제 앵글 선반 4단', desc: '많이 본 57·72·95위 앵글 선반과 같은 철제 선반. 자리를 잡으면 기운도 잡힙니다.', price: '45,800원', keyword: '철제 앵글 선반', link: 'https://link.coupang.com/a/jvQeNw2JR6' },
        { image: 'assets/products/kirue-hanger.png', emoji: '🧥', reason: '흩어진 옷과 기운을 제자리에 세우는', name: '키루에 이동식 행거 철제 옷걸이행거', desc: '오늘 69위 요쿤 파워행거와 같은 이동식 행거. 옷과 기운을 제자리에 세우면 하루가 가벼워집니다.', price: '23,000원', keyword: '이동식 행거', link: 'https://link.coupang.com/a/jAOCmRhw0y' }
      ],
      '금': [
        { image: 'assets/products/tapo-cctv-c200c.jpg', emoji: '📹', reason: '집안의 기운을 지켜보는 든든한 눈', name: '타포 360도 회전형 FHD 스마트 Wi-Fi 홈 CCTV Tapo C200C', desc: '오늘 78위 현관 CCTV와 같은 홈캠. 집을 지키는 눈이 있어야 금(金)의 기운이 단단해집니다.', price: '30,900원', keyword: '타포 홈CCTV', link: 'https://link.coupang.com/a/jCtkWDBKZE' },
        { image: 'assets/products/toilet-paper-30rolls.jpg', emoji: '🧻', reason: '묵은 것을 말끔히 씻어 내는', name: '쿠팡 베이직 천연펄프 3겹 롤 화장지 30m 30개입', desc: '많이 본 50위 롤화장지(30롤)와 같은 30개입. 묵은 기운을 씻어 금(金)의 흐름을 트세요.', price: '10,890원', keyword: '롤화장지 30롤', link: 'https://link.coupang.com/a/jCtkdkSUVg' },
        { image: 'assets/products/boasnet-business-card.jpg', emoji: '💼', reason: '이름을 내미는 일이 기회를 부르는', name: '보아스넷 명함제작 200매', desc: '많이 본 22·81위. 이름을 다듬어 내미는 일이 일운을 엽니다.', price: '19,000원', keyword: '명함 제작', link: 'https://link.coupang.com/a/jswh4oCxl6' },
        { image: 'assets/products/klappa-mini-vacuum.jpg', emoji: '🧹', reason: '묵은 먼지를 걷어 흐름을 트는', name: '클래파 DC모터 무선 미니 청소기', desc: '금(金)은 다듬는 기운. 많이 본 25위 무선 미니 청소기로 틈새의 먼지를 걷어 내세요.', price: '29,500원', keyword: '무선 미니 청소기', link: 'https://link.coupang.com/a/jy9YnpQ3P2' },
        { image: 'assets/products/pgunicorn-gundam.jpg', emoji: '🤖', reason: '하나씩 맞춰 끝까지 세우는', name: 'PGU 뉴건담 프라모델', desc: '많이 본 66위. 손끝으로 집중을 세우는 날, 금(金)의 기운이 완성됩니다.', price: '140,600원', keyword: 'PGU 뉴건담', link: 'https://link.coupang.com/a/jkdAkMxxYG' },
        { image: 'assets/products/samsung-360-griptok.jpg', emoji: '📱', reason: '손안의 기운을 단단히 잡아주는', name: '삼성 360 스탠드 마그넷 그립톡', desc: '많이 본 84위. 손에 쥔 기운이 흔들리지 않게 잡아 줍니다.', price: '95,800원', keyword: '삼성 360 그립톡', link: 'https://link.coupang.com/a/jnxlXHO4zI' }
      ]
    }
  }

};
