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
        badge: '생활', emoji: '🧂', tone: 'mint',
        thumb: 'assets/news/salt-revive.jpg',
        title: '소금이 뭉치거나 축축해졌다면…버리지 않고 되살리는 세 가지 방법',
        source: '위키푸디', time: '12월 14일',
        query: '소금 뭉쳤을 때 되살리는 방법', link: 'https://im.newspic.kr/Tz26Hua'
      },
      {
        badge: '건강', emoji: '💇', tone: 'violet',
        thumb: 'assets/news/hair-care-winter.jpg',
        title: '몽클로스 "겨울철 푸석해진 머릿결 관리 이렇게"',
        source: '이뉴스투데이', time: '12월 14일',
        query: '겨울철 머릿결 관리', link: 'https://im.newspic.kr/qGfIIrp'
      }
    ],
    /* 운세 풀이 사이사이에 들어가는 뉴스·클릭형 카드 */
    inline: [
      {
        badge: '이슈', emoji: '📚', tone: 'gold',
        thumb: 'assets/news/animal-farm-book.jpg',
        title: "[이슈IN] '동물농장'은 왜 다시 베스트셀러가 되었나",
        source: '뉴스비전미디어', time: '12월 14일',
        query: '동물농장 베스트셀러', link: 'https://im.newspic.kr/KkU3GOh'
      },
      {
        badge: '심리', emoji: '🧠', tone: 'rose',
        thumb: 'assets/news/narcissist-money.jpg',
        title: '나르시시스트와 돈, 연애 중에도 이별 뒤에도 얽히는 이유',
        source: '나만아는상담소', time: '12월 14일',
        query: '나르시시스트와 돈', link: 'https://im.newspic.kr/eqzI4Ow'
      },
      {
        badge: '유머', emoji: '😅', tone: 'violet',
        thumb: 'assets/news/marry-up-tips.jpg',
        title: '진지하게 상향혼 꿀팁 준다는 글',
        source: '엠봉', time: '12월 14일',
        query: '상향혼 꿀팁', link: 'https://im.newspic.kr/4XMaaSa'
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
     (2026-12-15 갱신: 네이버+ 스토어 많이 본 BEST 상위템 기준, 가격대 무관) */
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
      allUrl: 'https://link.coupang.com/a/jua4TyF1Ii',
      items: [
        { image: 'assets/products/tongyeong-oyster.jpg', emoji: '🦪', reason: '겨울 바다가 건네는 짭조름한 기운', name: '바다의품격 통영 세척 깐 생굴 1kg', desc: '오늘 네이버에서 가장 많이 본 1위 상품. 겨울 바다의 기운으로 속을 채웁니다', price: '12,770원', keyword: '통영 생굴', link: 'https://link.coupang.com/a/jua4TyF1Ii' },
        { image: 'assets/products/shinil-carbon-heater.jpg', emoji: '🔥', reason: '몸을 데워 하루의 열을 올리는', name: '신일 카본 전기히터 히트타워', desc: '많이 본 3위. 방의 찬 기운을 걷어야 사람도 기회도 들어옵니다', price: '128,000원', keyword: '신일 전기히터', link: 'https://link.coupang.com/a/jua7yKV78e' },
        { image: 'assets/products/jeju-tangerine.jpg', emoji: '🍊', reason: '겨울 햇살을 닮은 열매의 기운', name: '제주 고당도 타이벡 감귤 5kg', desc: '많이 본 4위. 새콤달콤한 기운으로 막힌 흐름을 틔웁니다', price: '13,400원', keyword: '제주 감귤', link: 'https://link.coupang.com/a/jua98bGJgW' }
      ]
    },

    /* 운세 풀이 사이사이 문맥 카드 -------------------------
       total: 총운 풀이 뒤 / money: 재물운 뒤 / work: 일·건강운 뒤 / love: 연애·관계 뒤
       해당 자리에 맞는 상품 하나가 골라져 나옵니다. 여러 개 넣으면 띠마다 바뀝니다. */
    picks: {
      total: [
        { image: 'assets/products/cheon-suman-rice-10kg.jpg', emoji: '🍚', reason: '한 해의 곳간을 채우는 첫 곡식', name: '천수만 26년산 햅쌀 백미 10kg', desc: '많이 본 6위 쌀. 곳간이 차면 마음도 단단해집니다', price: '29,900원', keyword: '햅쌀 10kg', link: 'https://link.coupang.com/a/jubdT7hCRo' },
        { image: 'assets/products/tongyeong-oyster.jpg', emoji: '🦪', reason: '겨울 바다가 건네는 짭조름한 기운', name: '바다의품격 통영 세척 깐 생굴 1kg', desc: '오늘의 총운을 받쳐 주는 가장 찬란한 제철 한 접시', price: '12,770원', keyword: '통영 생굴', link: 'https://link.coupang.com/a/jua4TyF1Ii' }
      ],
      money: [
        { image: 'assets/products/angle-shelf-4tier.jpg', emoji: '🗄️', reason: '그릇을 세워야 재물이 담기는', name: '에코랙 철제 앵글 선반 4단', desc: '많이 본 5위. 수납이 서면 재물의 자리도 생깁니다', price: '47,500원', keyword: '철제 앵글 선반', link: 'https://link.coupang.com/a/jubbZc5Yce' },
        { image: 'assets/products/cheon-suman-rice-10kg.jpg', emoji: '🍚', reason: '곳간을 채우는 든든한 한 포대', name: '천수만 26년산 햅쌀 백미 10kg', desc: '재물운의 기본은 곳간입니다. 오늘 많이 본 쌀로 채우세요', price: '29,900원', keyword: '햅쌀 10kg', link: 'https://link.coupang.com/a/jubdT7hCRo' }
      ],
      work: [
        { image: 'assets/products/edgehome-low-pillow.jpg', emoji: '🛏️', reason: '낮은 베개로 머리를 맑게', name: '엣지홈 낮은 베개 호텔 숙면 베개솜', desc: '많이 본 7위. 목이 편해야 하루의 판단도 편해집니다', price: '17,060원', keyword: '낮은 베개', link: 'https://link.coupang.com/a/jubgiYT1Nc' },
        { image: 'assets/products/shinil-humidifier-25l.jpg', emoji: '💧', reason: '마른 기운을 눅여 일의 흐름을', name: '신일 대용량 가습기 25L', desc: '많이 본 24위. 공기가 부드러우면 일도 부드러워집니다', price: '239,000원', keyword: '신일 대용량 가습기', link: 'https://link.coupang.com/a/jubsOieC6K' }
      ],
      love: [
        { image: 'assets/products/nonsan-strawberry.jpg', emoji: '🍓', reason: '겨울 첫 열매로 마음을 여는', name: '논산 고당도 설향딸기 750g', desc: '많이 본 28위. 달콤한 한 알이 굳은 대화를 풉니다', price: '25,900원', keyword: '설향 딸기', link: 'https://link.coupang.com/a/jubj9Kp3D2' },
        { image: 'assets/products/cheongsong-apple.jpg', emoji: '🍎', reason: '동글게 여무는 마음의 결실', name: '훈이네 경북 청송 꿀사과 5kg', desc: '사과처럼 단단하고 붉은 마음이 관계를 데웁니다', price: '32,900원', keyword: '청송 사과', link: 'https://link.coupang.com/a/jubANmdZM4' }
      ]
    },

    /* 결과 화면 오행별 추천템 ------------------------------- */
    items: {
      '수': [
        { image: 'assets/products/tongyeong-oyster.jpg', emoji: '🦪', reason: '겨울 바다가 건네는 짭조름한 기운', name: '바다의품격 통영 세척 깐 생굴 1kg', desc: '수(水)의 기운은 겨울 바다에서 옵니다. 오늘 가장 많이 본 1위 굴로 채워 보세요.', price: '12,770원', keyword: '통영 생굴', link: 'https://link.coupang.com/a/jua4TyF1Ii' },
        { image: 'assets/products/shinil-humidifier-25l.jpg', emoji: '💧', reason: '마른 공기에 물기운을 돌리는', name: '신일 대용량 가습기 25L', desc: '많이 본 24위. 방의 마른 기운을 눅이면 하루의 흐름도 부드러워집니다.', price: '239,000원', keyword: '신일 대용량 가습기', link: 'https://link.coupang.com/a/jubsOieC6K' },
        { image: 'assets/products/guryongpo-gwamegi-set.jpg', emoji: '🐟', reason: '한 해를 마무리하는 바다의 맛', name: '포항 구룡포 과메기 야채세트', desc: '겨울 바다 기운을 그대로 담은 별미. 많이 본 23위 과메기입니다.', price: '33,900원', keyword: '포항 과메기', link: 'https://link.coupang.com/a/jubqwctc8O' }
      ],
      '목': [
        { image: 'assets/products/jeju-tangerine.jpg', emoji: '🍊', reason: '겨울 햇살을 닮은 열매의 기운', name: '제주 고당도 타이벡 감귤 5kg', desc: '목(木)은 자라나는 기운입니다. 오늘 많이 본 4위 감귤로 새 기운을 들이세요.', price: '13,400원', keyword: '제주 감귤', link: 'https://link.coupang.com/a/jua98bGJgW' },
        { image: 'assets/products/nonsan-strawberry.jpg', emoji: '🍓', reason: '겨울 첫 열매로 기운을 밝히는', name: '논산 고당도 설향딸기 750g', desc: '많이 본 28위. 붉은 열매 하나가 굳은 기운을 풉니다.', price: '25,900원', keyword: '설향 딸기', link: 'https://link.coupang.com/a/jubj9Kp3D2' },
        { image: 'assets/products/jipandkok-neck-pillow.jpg', emoji: '🌙', reason: '한숨 깊이 자야 새 기운이 트는', name: '집앤콕 빨아쓰는 경추베개', desc: '많이 본 49위. 목을 편히 두면 하루의 기운도 곧게 자랍니다.', price: '18,000원', keyword: '경추베개', link: 'https://link.coupang.com/a/jubyTzRE7M' }
      ],
      '화': [
        { image: 'assets/products/shinil-carbon-heater.jpg', emoji: '🔥', reason: '몸을 데워 하루의 열을 올리는', name: '신일 카본 전기히터 히트타워', desc: '화(火)의 기운을 채우는 가장 확실한 방법은 몸을 데우는 일. 많이 본 3위 난로입니다.', price: '128,000원', keyword: '신일 전기히터', link: 'https://link.coupang.com/a/jua7yKV78e' },
        { image: 'assets/products/friends-hotpack.jpg', emoji: '🔥', reason: '주머니 속에 불씨를 하나 두는', name: '인라이프 프렌즈 핫팩 150g 30개', desc: '많이 본 45위. 손끝이 따뜻하면 마음도 먼저 풀립니다.', price: '11,970원', keyword: '프렌즈 핫팩', link: 'https://link.coupang.com/a/jubwZIbwqq' },
        { image: 'assets/products/hanil-carbonmat.jpg', emoji: '🛌', reason: '몸을 눕혀 온기를 까는', name: '일신한일의료기 워셔블 탄소매트', desc: '많이 본 21위. 잠자리의 온기가 다음 날의 열을 만듭니다.', price: '119,000원', keyword: '한일의료기 탄소매트', link: 'https://link.coupang.com/a/jubvbpyMRU' }
      ],
      '토': [
        { image: 'assets/products/cheon-suman-rice-10kg.jpg', emoji: '🍚', reason: '한 해의 곳간을 채우는 첫 곡식', name: '천수만 26년산 햅쌀 백미 10kg', desc: '땅에서 난 것이 곳간을 채웁니다. 오늘 많이 본 6위 쌀로 토(土)의 기운을 담아 보세요.', price: '29,900원', keyword: '햅쌀 10kg', link: 'https://link.coupang.com/a/jubdT7hCRo' },
        { image: 'assets/products/beniharuka-goguma.jpg', emoji: '🍠', reason: '땅속에서 여문 단맛의 기운', name: '맛통령 베니하루카 꿀고구마 5kg', desc: '많이 본 30위. 겨울 땅의 기운이 가장 진한 식재료입니다.', price: '20,280원', keyword: '꿀고구마', link: 'https://link.coupang.com/a/jubme74xc4' },
        { image: 'assets/products/cheongsong-apple.jpg', emoji: '🍎', reason: '땅이 여문 결실로 자리를 잡는', name: '훈이네 경북 청송 꿀사과 5kg', desc: '많이 본 18위 사과. 단단한 결실이 한 해의 자리를 잡아 줍니다.', price: '32,900원', keyword: '청송 사과', link: 'https://link.coupang.com/a/jubANmdZM4' }
      ],
      '금': [
        { image: 'assets/products/romin-mini-vacuum.jpg', emoji: '🧹', reason: '묵은 먼지를 걷어 흐름을 트는', name: 'ROMIN 무선 미니 청소기', desc: '금(金)은 다듬는 기운. 많이 본 34위로 틈새의 묵은 기운을 걷어 내세요.', price: '33,450원', keyword: '무선 미니 청소기', link: 'https://link.coupang.com/a/jubohjLaNg' },
        { image: 'assets/products/angle-shelf-4tier.jpg', emoji: '🗄️', reason: '쓰지 않는 것을 내려놓는 정리', name: '에코랙 철제 앵글 선반 4단', desc: '많이 본 5위. 물건의 자리가 정해지면 마음의 자리도 정해집니다.', price: '47,500원', keyword: '철제 앵글 선반', link: 'https://link.coupang.com/a/jubbZc5Yce' },
        { image: 'assets/products/sunmate-curtain.jpg', emoji: '🪟', reason: '바깥 기운을 가려 안을 지키는', name: '썬데코 형상기억 암막커튼 2p', desc: '많이 본 9위. 겨울밤 찬 기운을 막아 주는 가장 조용한 개운템입니다.', price: '36,010원', keyword: '형상기억 암막커튼', link: 'https://link.coupang.com/a/jubhWfCfYG' }
      ]
    }
  }

};
