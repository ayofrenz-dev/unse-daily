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
        badge: '이슈', emoji: '❄️', tone: 'mint',
        thumb: 'assets/news/daegwallyeong-singer.jpg',
        title: 'KBS 대관령 눈뉴스에 갑자기 등장한 가수',
        source: '유머픽', time: '12월 13일',
        query: '대관령 눈뉴스 가수', link: 'https://im.newspic.kr/M5nVHhS'
      },
      {
        badge: '이슈', emoji: '💍', tone: 'rose',
        thumb: 'assets/news/wedding-predict.jpg',
        title: '결혼식만 봐도 이혼을 예측한다는 사람',
        source: '엠봉', time: '12월 13일',
        query: '결혼식만 봐도 이혼을 예측', link: 'https://im.newspic.kr/OsUzbMH'
      }
    ],
    /* 운세 풀이 사이사이에 들어가는 뉴스·클릭형 카드 */
    inline: [
      {
        badge: '재물', emoji: '💰', tone: 'gold',
        thumb: 'assets/news/lotto-73eok.jpg',
        title: "한 곳서 로또 1등 5장…모두 수동, 동일인이면 73억",
        source: '이데일리', time: '12월 12일',
        query: '로또 1등 5장 73억', link: 'https://im.newspic.kr/qpgXIzH'
      },
      {
        badge: '생활', emoji: '🍊', tone: 'mint',
        thumb: 'assets/news/tangerine-peel.jpg',
        title: "'귤 껍질'은 음식물쓰레기? 일반쓰레기?…헷갈리면 이것만",
        source: '위키트리', time: '12월 12일',
        query: '귤 껍질 음식물쓰레기', link: 'https://im.newspic.kr/OtmOau9'
      },
      {
        badge: '먹거리', emoji: '🍕', tone: 'gold',
        thumb: 'assets/news/domino-pizza.jpg',
        title: '도미노피자 신메뉴 실물',
        source: '엠봉', time: '12월 13일',
        query: '도미노피자 신메뉴', link: 'https://im.newspic.kr/YdGt253'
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
     (2026-12-13 갱신: 네이버+ 스토어 많이 본 BEST·오늘끝딜·N배송 상위템 기준, 가격대 무관) */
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
      allUrl: 'https://link.coupang.com/a/jqQ5NyRsjc',
      items: [
        { image: 'assets/products/kimjang-cabbage.jpg', emoji: '🥬', reason: '김장독에 한 해의 복을 담그는', name: '해남 절임배추 20kg', desc: '오늘 네이버에서 가장 많이 본 김장철 절임배추', price: '37,900원', keyword: '해남 절임배추', link: 'https://link.coupang.com/a/jqQ5NyRsjc' },
        { image: 'assets/products/knee-brace.jpg', emoji: '🦵', reason: '겨울 길의 무릎을 단단히 지키는', name: '썬버드 쿠션 무릎보호대 2p', desc: '많이 본 베스트 1위. 관절을 지켜야 걸음이 열립니다', price: '12,600원', keyword: '무릎보호대', link: 'https://link.coupang.com/a/jqQ33drTxY' },
        { image: 'assets/products/cheongsong-apple.jpg', emoji: '🍎', reason: '사과 한 알로 풀리는 오늘의 매듭', name: '청송 햇부사 사과 5kg', desc: '많이 본 베스트 2위. 오늘은 먼저 사과해 보세요', price: '15,400원', keyword: '청송 사과', link: 'https://link.coupang.com/a/jqQ9bzRu7o' }
      ]
    },

    /* 운세 풀이 사이사이 문맥 카드 -------------------------
       total: 총운 풀이 뒤 / money: 재물운 뒤 / work: 일·건강운 뒤 / love: 연애·관계 뒤
       해당 자리에 맞는 상품 하나가 골라져 나옵니다. 여러 개 넣으면 띠마다 바뀝니다. */
    picks: {
      total: [
        { image: 'assets/products/kimjang-cabbage.jpg', emoji: '🥬', reason: '김장독에 한 해의 복을 담그는', name: '해남 절임배추 20kg', desc: '오늘의 총운을 받쳐 주는 겨울 집안일', price: '37,900원', keyword: '해남 절임배추', link: 'https://link.coupang.com/a/jqQ5NyRsjc' },
        { image: 'assets/products/pulas-humidifier.jpg', emoji: '💧', reason: '마른 공기에 물기운을 돌리는', name: '풀라스 가열식 가습기 7L', desc: '숨이 트이면 하루의 흐름도 트입니다', price: '139,780원', keyword: '가열식 가습기', link: 'https://link.coupang.com/a/jqQ97JhKFw' }
      ],
      money: [
        { image: 'assets/products/14k-earring.jpg', emoji: '💛', reason: '귀에 다는 한 해의 반짝이는 복', name: '이지쥬얼리 14K 볼 귀걸이', desc: '금(金)은 쥐고 지키는 기운, 작은 금 하나가 재물운을 밝힙니다', price: '37,900원', keyword: '14k 귀걸이', link: 'https://link.coupang.com/a/jqRjB1t4ai' },
        { image: 'assets/products/hapssal-10kg.jpg', emoji: '🌾', reason: '한 해의 땅이 준 기운을 쌓는', name: '김포금쌀 햅쌀 10kg', desc: '곳간이 차야 마음도 넉넉해집니다', price: '35,500원', keyword: '햅쌀 10kg', link: 'https://link.coupang.com/a/jqQ7Y2nDLE' }
      ],
      work: [
        { image: 'assets/products/cellolab-serum.jpg', emoji: '🧴', reason: '마른 결을 채워 인상을 밝히는', name: '세포랩 바이오제닉 에센스', desc: '인상이 밝아야 일도 붙는', price: '79,890원', keyword: '세포랩 에센스', link: 'https://link.coupang.com/a/jqRcsqwJfU' },
        { image: 'assets/products/diary-2027.jpg', emoji: '📔', reason: '새해의 계획이 운을 부르는', name: '2027 다이어리 위클리 플래너', desc: '적는 사람이 먼저 길을 만납니다', price: '12,900원', keyword: '2027 다이어리', link: 'https://link.coupang.com/a/jqReN59DUG' }
      ],
      love: [
        { image: 'assets/products/cheongsong-apple.jpg', emoji: '🍎', reason: '사과 한 알로 풀리는 오늘의 매듭', name: '청송 햇부사 사과 5kg', desc: '많이 본 베스트 2위. 오늘은 먼저 사과해 보세요', price: '15,400원', keyword: '청송 사과', link: 'https://link.coupang.com/a/jqQ9bzRu7o' },
        { image: 'assets/products/yankee-candle.jpg', emoji: '🕯️', reason: '은은한 불빛이 마음을 녹이는', name: '양키캔들 라지 캔들 2p', desc: '같은 방의 온도를 올리는 연말의 불', price: '50,900원', keyword: '양키캔들', link: 'https://link.coupang.com/a/jqRgnenjxs' }
      ]
    },

    /* 결과 화면 오행별 추천템 ------------------------------- */
    items: {
      '수': [
        { image: 'assets/products/pulas-humidifier.jpg', emoji: '💧', reason: '마른 공기에 물기운을 돌리는', name: '풀라스 가열식 가습기 7L', desc: '수(水)의 기운은 공기에서도 옵니다. 오늘 네이버에서 가장 많이 본 가열식 가습기로 방의 기운을 눅여 보세요.', price: '139,780원', keyword: '가열식 가습기', link: 'https://link.coupang.com/a/jqQ97JhKFw' },
        { image: 'assets/products/pyeongchang-water.jpg', emoji: '🚰', reason: '물의 기운을 그대로 채우는 한 달', name: '평창수 무라벨 2L×24', desc: '물의 기운을 집 안에 채우는 가장 단순한 방법. 오늘 N배송 상위 생수입니다.', price: '16,900원', keyword: '평창수 생수', link: 'https://link.coupang.com/a/jqRbgcyYOO' },
        { image: 'assets/products/cellolab-serum.jpg', emoji: '🧴', reason: '마른 결을 채워 인상을 밝히는', name: '세포랩 바이오제닉 에센스', desc: '수(水)의 기운은 피부 결에도 머뭅니다. 오늘끝딜 1위 수분 에센스로 인상을 다듬어 보세요.', price: '79,890원', keyword: '세포랩 에센스', link: 'https://link.coupang.com/a/jqRcsqwJfU' }
      ],
      '목': [
        { image: 'assets/products/xmas-string-light.jpg', emoji: '🎄', reason: '어둠을 밝히는 빛이 사람을 부르는', name: '크리스마스 줄조명 3m 20구', desc: '나무 한 그루에 빛을 거는 일은 새 기운을 들이는 일. 목(木)의 생기를 밝히는 연말 준비입니다.', price: '11,900원', keyword: '크리스마스 줄조명', link: 'https://link.coupang.com/a/jqRdFFPc1A' },
        { image: 'assets/products/cheonhyehyang.jpg', emoji: '🍊', reason: '겨울 햇살을 닮은 열매의 기운', name: '제주 천혜향 5kg', desc: '겨울에 여무는 열매는 나무의 기운을 품고 있습니다. 오늘 많이 본 제철 천혜향입니다.', price: '21,290원', keyword: '천혜향', link: 'https://link.coupang.com/a/jqQ64Pr4NM' },
        { image: 'assets/products/diary-2027.jpg', emoji: '📔', reason: '새해의 계획이 운을 부르는', name: '2027 다이어리 위클리 플래너', desc: '목(木)은 시작하는 기운입니다. 새해를 적어 두는 일이 먼저입니다.', price: '12,900원', keyword: '2027 다이어리', link: 'https://link.coupang.com/a/jqReN59DUG' }
      ],
      '화': [
        { image: 'assets/products/hanil-electric-mat.jpg', emoji: '🛌', reason: '몸을 눕혀 기운을 데우는', name: '한일의료기 워셔블 전기매트', desc: '화(火)의 기운을 채우는 가장 확실한 방법은 몸을 데우는 일. 겨울밤 복을 덥히는 매트입니다.', price: '139,000원', keyword: '한일의료기 전기매트', link: 'https://link.coupang.com/a/jqRio3F8lU' },
        { image: 'assets/products/nakgopsae.jpg', emoji: '🍲', reason: '얼큰한 한입이 기운을 깨우는', name: '개미집 낙곱새 3인분', desc: '따뜻한 국물 한 숟갈이 몸의 열을 올립니다. 오늘 N배송 상위 밀키트로 화(火)를 채우세요.', price: '37,800원', keyword: '낙곱새 밀키트', link: 'https://link.coupang.com/a/jqRhduP2rY' },
        { image: 'assets/products/yankee-candle.jpg', emoji: '🕯️', reason: '은은한 불빛이 마음을 녹이는', name: '양키캔들 라지 캔들 2p', desc: '불을 보면 마음이 가라앉습니다. 연말의 방에 화(火)의 온기를 들여 보세요.', price: '50,900원', keyword: '양키캔들', link: 'https://link.coupang.com/a/jqRgnenjxs' }
      ],
      '토': [
        { image: 'assets/products/kimjang-cabbage.jpg', emoji: '🥬', reason: '김장독에 한 해의 복을 담그는', name: '해남 절임배추 20kg', desc: '땅에서 자란 것이 겨울 곳간을 채웁니다. 오늘 가장 많이 본 김장철 절임배추로 토(土)의 기운을 담아 보세요.', price: '37,900원', keyword: '해남 절임배추', link: 'https://link.coupang.com/a/jqQ5NyRsjc' },
        { image: 'assets/products/hapssal-10kg.jpg', emoji: '🌾', reason: '한 해의 땅이 준 기운을 쌓는', name: '김포금쌀 햅쌀 10kg', desc: '한 해의 땅이 준 것을 쌓아 두는 일. 곳간이 차면 마음도 단단해집니다.', price: '35,500원', keyword: '햅쌀 10kg', link: 'https://link.coupang.com/a/jqQ7Y2nDLE' },
        { image: 'assets/products/cheongsong-apple.jpg', emoji: '🍎', reason: '사과 한 알로 풀리는 오늘의 매듭', name: '청송 햇부사 사과 5kg', desc: '겨울 과일은 땅의 기운을 그대로 품습니다. 오늘은 먼저 사과해 보세요.', price: '15,400원', keyword: '청송 사과', link: 'https://link.coupang.com/a/jqQ9bzRu7o' }
      ],
      '금': [
        { image: 'assets/products/knee-brace.jpg', emoji: '🦵', reason: '겨울 길의 무릎을 단단히 지키는', name: '썬버드 쿠션 무릎보호대 2p', desc: '금(金)의 단단함을 몸에 두르는 일. 오늘 가장 많이 본 무릎보호대로 걸음을 지키세요.', price: '12,600원', keyword: '무릎보호대', link: 'https://link.coupang.com/a/jqQ33drTxY' },
        { image: 'assets/products/14k-earring.jpg', emoji: '💛', reason: '귀에 다는 한 해의 반짝이는 복', name: '이지쥬얼리 14K 볼 귀걸이', desc: '금(金)은 쥐고 지키는 기운입니다. 작은 금 하나가 재물운을 밝혀 줍니다.', price: '37,900원', keyword: '14k 귀걸이', link: 'https://link.coupang.com/a/jqRjB1t4ai' },
        { image: 'assets/products/medicube-booster.jpg', emoji: '💠', reason: '마주 보는 얼굴에 기세를 더하는', name: '메디큐브 부스터 프로 X2', desc: '금(金)은 다듬는 기운입니다. 오늘 쇼핑라이브 1위 뷰티 디바이스로 인상을 다듬어 보세요.', price: '249,000원', keyword: '메디큐브 부스터프로', link: 'https://link.coupang.com/a/jqRkQwCX5U' }
      ]
    }
  }

};
