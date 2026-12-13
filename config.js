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
        badge: '운세', emoji: '🔮', tone: 'violet',
        thumb: 'assets/news/ttangbyeol-unse.jpg',
        title: "12월 14~20일 띠별 운세…쥐띠만 '주의'",
        source: '위키트리', time: '12월 14일',
        query: '12월 14일 띠별 운세', link: 'https://im.newspic.kr/OSh1m8C'
      },
      {
        badge: '날씨', emoji: '🌨️', tone: 'mint',
        thumb: 'assets/news/tomorrow-weather.jpg',
        title: '월요일 출근길 흐림…강원 산지 최대 10㎝ 눈',
        source: '아주경제', time: '12월 14일',
        query: '월요일 출근길 날씨 눈', link: 'https://im.newspic.kr/Ujk3Xiw'
      }
    ],
    /* 운세 풀이 사이사이에 들어가는 뉴스·클릭형 카드 */
    inline: [
      {
        badge: '생활', emoji: '🥤', tone: 'gold',
        thumb: 'assets/news/cola-hack.jpg',
        title: '콜라를 키친타월에 부어보세요…활용법 4가지',
        source: '위키푸디', time: '12월 13일',
        query: '콜라 활용법 키친타월', link: 'https://im.newspic.kr/oigW5KA'
      },
      {
        badge: '먹거리', emoji: '🍠', tone: 'rose',
        thumb: 'assets/news/goguma-nurungji.jpg',
        title: '에어프라이어 고구마누룽지, 재료 3개 겨울 간식',
        source: '코코네 생활정보', time: '12월 13일',
        query: '고구마누룽지 만들기', link: 'https://im.newspic.kr/R1Lj6EY'
      },
      {
        badge: '요리', emoji: '🦪', tone: 'mint',
        thumb: 'assets/news/oyster-wash.jpg',
        title: "굴전 부치기 전 굴 씻는 법…'소금물' 농도와 시간",
        source: '위키트리', time: '12월 14일',
        query: '굴 씻는 법 소금물', link: 'https://im.newspic.kr/7x8HeF7'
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
     (2026-12-14 갱신: 네이버+ 스토어 많이 본 BEST·베스트 키워드 상위템 기준, 가격대 무관) */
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
      allUrl: 'https://link.coupang.com/a/jsvVvgVBXU',
      items: [
        { image: 'assets/products/heungyang-rice-10kg.jpg', emoji: '🍚', reason: '한 해의 곳간을 채우는 첫 곡식', name: '흥양농협 26년 햅쌀 10kg', desc: '오늘 네이버에서 가장 많이 본 쌀. 곳간이 차면 마음도 단단해집니다', price: '38,900원', keyword: '햅쌀 10kg', link: 'https://link.coupang.com/a/jsvVvgVBXU' },
        { image: 'assets/products/tongyeong-oyster.jpg', emoji: '🦪', reason: '겨울 바다가 건네는 짭조름한 기운', name: '통영 산지직송 세척 생굴 1kg', desc: '오늘 많이 본 6·10·12위를 모두 차지한 통영 제철 굴', price: '27,120원', keyword: '통영 생굴', link: 'https://link.coupang.com/a/jsvYaZxZdc' },
        { image: 'assets/products/nonsan-strawberry.jpg', emoji: '🍓', reason: '겨울 첫 열매로 기운을 밝히는', name: '논산 고당도 설향딸기 750g', desc: '많이 본 15위. 새콤한 기운이 막힌 흐름을 뚫습니다', price: '21,900원', keyword: '설향 딸기', link: 'https://link.coupang.com/a/jsvZ1L1jgG' }
      ]
    },

    /* 운세 풀이 사이사이 문맥 카드 -------------------------
       total: 총운 풀이 뒤 / money: 재물운 뒤 / work: 일·건강운 뒤 / love: 연애·관계 뒤
       해당 자리에 맞는 상품 하나가 골라져 나옵니다. 여러 개 넣으면 띠마다 바뀝니다. */
    picks: {
      total: [
        { image: 'assets/products/xmas-tree-fullset.jpg', emoji: '🎄', reason: '한 해의 끝에 빛을 세우는', name: '크리스마스트리 풀세트 전나무 특대', desc: '연말 집안에 불을 들이면 묵은 기운이 물러납니다', price: '98,000원', keyword: '크리스마스트리', link: 'https://link.coupang.com/a/jsv4bW0EKq' },
        { image: 'assets/products/heungyang-rice-10kg.jpg', emoji: '🍚', reason: '한 해의 곳간을 채우는 첫 곡식', name: '흥양농협 26년 햅쌀 10kg', desc: '오늘의 총운을 받쳐 주는 가장 든든한 한 포대', price: '38,900원', keyword: '햅쌀 10kg', link: 'https://link.coupang.com/a/jsvVvgVBXU' }
      ],
      money: [
        { image: 'assets/products/joliette-necklace.jpg', emoji: '🌙', reason: '목에 거는 한 해의 반짝이는 복', name: '주리에떼 14K 18K 루나 목걸이', desc: '금(金)은 쥐고 지키는 기운, 작은 금 하나가 재물운을 밝힙니다', price: '288,800원', keyword: '14k 목걸이', link: 'https://link.coupang.com/a/jswgT3KmcK' },
        { image: 'assets/products/chondroitin-1200.jpg', emoji: '🦴', reason: '재물의 그릇인 몸을 세우는', name: '관절엔 콘드로이친 1200 60정', desc: '오늘 N배송 1위. 몸이 버텨야 돈도 버팁니다', price: '124,000원', keyword: '관절엔 콘드로이친', link: 'https://link.coupang.com/a/jswkmSfUxE' }
      ],
      work: [
        { image: 'assets/products/boasnet-business-card.jpg', emoji: '💼', reason: '이름을 내미는 일이 기회를 부르는', name: '보아스넷 명함제작 200매', desc: '일운은 만남에서 옵니다. 오늘 많이 본 명함 제작', price: '19,000원', keyword: '명함 제작', link: 'https://link.coupang.com/a/jswh4oCxl6' },
        { image: 'assets/products/jipandkok-neck-pillow.jpg', emoji: '🌙', reason: '한숨 깊이 자야 판단이 서는', name: '집앤콕 빨아쓰는 경추베개', desc: '목이 편해야 하루의 판단도 편해집니다', price: '18,900원', keyword: '경추베개', link: 'https://link.coupang.com/a/jswlGgAEYD' }
      ],
      love: [
        { image: 'assets/products/nonsan-strawberry.jpg', emoji: '🍓', reason: '겨울 첫 열매로 마음을 여는', name: '논산 고당도 설향딸기 750g', desc: '달콤한 한 알이 굳은 대화를 풉니다', price: '21,900원', keyword: '설향 딸기', link: 'https://link.coupang.com/a/jsvZ1L1jgG' },
        { image: 'assets/products/namdaemun-scarf.jpg', emoji: '🧣', reason: '목을 감싸는 온기가 사람을 부르는', name: '남대문 스카프 아저씨 6장', desc: '쇼핑라이브 2·3위. 만 원으로 여섯 번의 온기', price: '10,000원', keyword: '남대문 스카프', link: 'https://link.coupang.com/a/jsv5QdWzVk' }
      ]
    },

    /* 결과 화면 오행별 추천템 ------------------------------- */
    items: {
      '수': [
        { image: 'assets/products/tongyeong-oyster.jpg', emoji: '🦪', reason: '겨울 바다가 건네는 짭조름한 기운', name: '통영 산지직송 세척 생굴 1kg', desc: '수(水)의 기운은 겨울 바다에서 옵니다. 오늘 가장 많이 본 통영 제철 굴로 기운을 채워 보세요.', price: '27,120원', keyword: '통영 생굴', link: 'https://link.coupang.com/a/jsvYaZxZdc' },
        { image: 'assets/products/shinil-humidifier-25l.jpg', emoji: '💧', reason: '마른 공기에 물기운을 돌리는', name: '신일 대용량 가습기 25L', desc: '오늘 많이 본 14위. 방의 마른 기운을 눅이면 하루의 흐름도 부드러워집니다.', price: '215,750원', keyword: '신일 대용량 가습기', link: 'https://link.coupang.com/a/jsv6W1oPwO' },
        { image: 'assets/products/guryongpo-gwamegi-set.jpg', emoji: '🐟', reason: '한 해를 마무리하는 바다의 맛', name: '포항 구룡포 과메기 야채세트', desc: '겨울 바다 기운을 그대로 담은 별미. 오늘 많이 본 28위 과메기입니다.', price: '49,190원', keyword: '포항 과메기', link: 'https://link.coupang.com/a/jsv7QZSaUm' }
      ],
      '목': [
        { image: 'assets/products/jeju-tangerine.jpg', emoji: '🍊', reason: '겨울 햇살을 닮은 열매의 기운', name: '제주 조생감귤 타이벡 3kg', desc: '목(木)은 자라나는 기운입니다. 오늘 많이 본 3위 타이벡 감귤로 새 기운을 들이세요.', price: '13,400원', keyword: '제주 감귤', link: 'https://link.coupang.com/a/jsv2rUEthY' },
        { image: 'assets/products/xmas-tree-fullset.jpg', emoji: '🎄', reason: '나무에 빛을 걸어 새 기운을 드는', name: '크리스마스트리 풀세트 전나무 특대', desc: '나무 한 그루에 빛을 거는 일은 새해의 기운을 미리 들이는 일입니다.', price: '98,000원', keyword: '크리스마스트리', link: 'https://link.coupang.com/a/jsv4bW0EKq' },
        { image: 'assets/products/namdaemun-scarf.jpg', emoji: '🧣', reason: '목을 감싸는 온기가 사람을 부르는', name: '남대문 스카프 아저씨 6장', desc: '쇼핑라이브 2·3위. 겨울 목을 감싸면 말이 트이고 사람이 모입니다.', price: '10,000원', keyword: '남대문 스카프', link: 'https://link.coupang.com/a/jsv5QdWzVk' }
      ],
      '화': [
        { image: 'assets/products/nonsan-strawberry.jpg', emoji: '🍓', reason: '겨울 첫 열매로 기운을 밝히는', name: '논산 고당도 설향딸기 750g', desc: '화(火)는 밝히는 기운. 오늘 많이 본 15위 겨울 딸기로 붉은 기운을 더하세요.', price: '21,900원', keyword: '설향 딸기', link: 'https://link.coupang.com/a/jsvZ1L1jgG' },
        { image: 'assets/products/shinil-carbon-heater.jpg', emoji: '🔥', reason: '몸을 데워 하루의 열을 올리는', name: '신일 카본 전기히터 히트타워', desc: '화(火)의 기운을 채우는 가장 확실한 방법은 몸을 데우는 일. 오늘 많이 본 13위 난로입니다.', price: '128,000원', keyword: '신일 전기히터', link: 'https://link.coupang.com/a/jsv9z4w3Wu' },
        { image: 'assets/products/friends-hotpack.jpg', emoji: '🔥', reason: '주머니 속에 불씨를 하나 두는', name: '인라이프 프렌즈 핫팩 150g 30개', desc: '오늘 많이 본 25위. 손끝이 따뜻하면 마음도 먼저 풀립니다.', price: '11,970원', keyword: '프렌즈 핫팩', link: 'https://link.coupang.com/a/jswaSOhaMe' }
      ],
      '토': [
        { image: 'assets/products/heungyang-rice-10kg.jpg', emoji: '🍚', reason: '한 해의 곳간을 채우는 첫 곡식', name: '흥양농협 26년 햅쌀 10kg', desc: '땅에서 난 것이 곳간을 채웁니다. 오늘 가장 많이 본 1위 쌀로 토(土)의 기운을 담아 보세요.', price: '38,900원', keyword: '햅쌀 10kg', link: 'https://link.coupang.com/a/jsvVvgVBXU' },
        { image: 'assets/products/beniharuka-goguma.jpg', emoji: '🍠', reason: '땅속에서 여문 단맛의 기운', name: '맛통령 베니하루카 꿀고구마 5kg', desc: '오늘 많이 본 9위. 겨울 땅의 기운이 가장 진한 식재료입니다.', price: '20,280원', keyword: '꿀고구마', link: 'https://link.coupang.com/a/jswb9BkaC4' },
        { image: 'assets/products/sunmate-curtain.jpg', emoji: '🪟', reason: '바깥 기운을 가려 안을 지키는', name: '썬데코 형상기억 암막커튼 2p', desc: '많이 본 27위. 겨울밤 찬 기운을 막아 주는 가장 조용한 개운템입니다.', price: '36,010원', keyword: '형상기억 암막커튼', link: 'https://link.coupang.com/a/jsweb2juWy' }
      ],
      '금': [
        { image: 'assets/products/romin-mini-vacuum.jpg', emoji: '🧹', reason: '묵은 먼지를 걷어 흐름을 트는', name: 'ROMIN 무선 미니 청소기', desc: '금(金)은 다듬는 기운. 오늘 많이 본 24위로 틈새의 묵은 기운을 걷어 내세요.', price: '33,450원', keyword: '무선 미니 청소기', link: 'https://link.coupang.com/a/jswfyda4Wq' },
        { image: 'assets/products/joliette-necklace.jpg', emoji: '🌙', reason: '목에 거는 한 해의 반짝이는 복', name: '주리에떼 14K 18K 루나 목걸이', desc: '금(金)은 쥐고 지키는 기운입니다. 작은 금 하나가 재물운을 밝혀 줍니다.', price: '288,800원', keyword: '14k 목걸이', link: 'https://link.coupang.com/a/jswgT3KmcK' },
        { image: 'assets/products/boasnet-business-card.jpg', emoji: '💼', reason: '이름을 내미는 일이 기회를 부르는', name: '보아스넷 명함제작 200매', desc: '오늘 많이 본 17위 명함 제작. 이름을 다듬어 내미는 일이 일운을 엽니다.', price: '19,000원', keyword: '명함 제작', link: 'https://link.coupang.com/a/jswh4oCxl6' }
      ]
    }
  }

};
