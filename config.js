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
        badge: '생활', emoji: '🤝', tone: 'rose',
        thumb: 'assets/news/people-matter.jpg',
        title: '나이 들수록 진짜 귀해지는 사람들',
        source: '엠봉', time: '12월 7일',
        query: '인간관계 정리', link: 'https://im.newspic.kr/54lJL7v'
      },
      {
        badge: '이슈', emoji: '🌧️', tone: 'violet',
        thumb: 'assets/news/rain-lane.jpg',
        title: '비 올 때 차선이 잘 안 보이는 이유',
        source: '엠봉', time: '12월 7일',
        query: '빗길 운전 요령', link: 'https://im.newspic.kr/xyBR4Sz'
      }
    ],
    /* 운세 풀이 사이사이에 들어가는 뉴스·클릭형 카드 */
    inline: [
      {
        badge: '이슈', emoji: '📈', tone: 'violet',
        thumb: 'assets/news/nvidia-money.jpg',
        title: '엔비디아 주식으로 돈버는법(?)',
        source: '유머픽', time: '12월 8일',
        query: '엔비디아 주가', link: 'https://im.newspic.kr/sfFeDJK'
      },
      {
        badge: '생활', emoji: '🍱', tone: 'mint',
        thumb: 'assets/news/locknlock.jpg',
        title: '락앤락 미국 성공기',
        source: '유머픽', time: '12월 7일',
        query: '락앤락 미국', link: 'https://im.newspic.kr/5GHdPkc'
      },
      {
        badge: '생활', emoji: '🚚', tone: 'rose',
        thumb: 'assets/news/truck-farewell.jpg',
        title: '29년 같이 달린 포터와의 이별',
        source: '유머픽', time: '12월 8일',
        query: '포터 트럭', link: 'https://im.newspic.kr/mTSeVas'
      }
    ]
  },

  /* 4) 쿠팡 파트너스 --------------------------------------
     [main] 메인 화면(띠 선택 전)에 바로 보이는 '오늘의 인기 개운 아이템'
        - items 3개를 가로 카드로 보여 주고 아래에 '쿠팡에서 확인하기' 버튼이 붙습니다.
        - allText / allUrl: 아래 버튼 문구와 링크. allUrl 을 비우면 첫 상품 링크로 갑니다.
     [items] 띠를 고른 뒤 결과 화면의 '오행별 개운 아이템'
        - 오행(수/목/화/토/금)별로 묶여 있고, 그날 띠의 오행에 맞는 아이템이 나옵니다.
     - 각 상품의 link 에 파트너스 단축 링크(https://link.coupang.com/a/...)를 넣으세요.
       비워 두면 그 상품 keyword 로 쿠팡 검색이 열립니다.
     - image : assets/products/ 안의 실제 상품 사진 (1:1 정사각). 비면 emoji 로 대체됩니다.
     - reason: 상품 사진 아래에 나오는 운세·개운 한 줄 코멘트 (15~25자).
     - price : 참고용으로만 남겨 둡니다. 화면에는 표시되지 않습니다. */
  coupang: {
    enabled: true,
    partnersId: '',   // 쿠팡 파트너스 ID (참고용, 링크에 자동 반영되지는 않습니다)
    disclosure: '이 페이지는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.',

    /* 메인 화면 추천템 ------------------------------------
       단가 10만 원 이상 고단가 상품만 넣었습니다. (수수료가 큰 상품 위주) */
    main: {
      enabled: true,
      title: '오늘의 인기 개운 아이템',
      subtitle: '지금 많이 챙기는 프리미엄 행운템',
      allText: '쿠팡에서 확인하기',
      allUrl: 'https://link.coupang.com/a/jiyqXxU6Uu',
      items: [
        { image: 'assets/products/lg-robot-r5.jpg', emoji: '🤖', reason: '집 안의 탁한 기운을 쓸어 담는 개운템', name: 'LG 코드제로 R5 로봇청소기', desc: '집안의 기운을 정리하는', price: '513,360원', keyword: '물걸레 로봇청소기', link: 'https://link.coupang.com/a/jiyqXxU6Uu' },
        { image: 'assets/products/philips-2200.jpg', emoji: '☕', reason: '아침의 흐름을 깨우는 향기 한 잔', name: '필립스 2200 전자동 에스프레소 머신', desc: '하루의 시작을 올리는', price: '318,270원', keyword: '전자동 에스프레소 머신', link: 'https://link.coupang.com/a/jiyAg1GQEe' },
        { image: 'assets/products/amazfit-active-max.jpg', emoji: '⌚', reason: '시간과 기회를 손목에 쥐는 금의 기운', name: '어메이즈핏 ACTIVE MAX 스마트워치', desc: '시간과 기회를 쥐는', price: '239,000원', keyword: '스마트워치 GPS', link: 'https://link.coupang.com/a/jiyA4HuBWe' }
      ]
    },

    /* 운세 풀이 사이사이 문맥 카드 (모두 단가 10만 원 이상) --
       total: 총운 풀이 뒤 / money: 재물운 뒤 / work: 일·건강운 뒤 / love: 연애·관계 뒤
       해당 자리에 맞는 상품 하나가 골라져 나옵니다. 여러 개 넣으면 띠마다 바뀝니다. */
    picks: {
      total: [
        { image: 'assets/products/julliette-celina.jpg', emoji: '💍', reason: '총운을 받쳐 주는 금(金)의 기운', name: '주리에떼 14K 18K 금 목걸이', desc: '오늘의 총운을 받쳐 주는 금(金) 기운', price: '178,800원', keyword: '14K 금 목걸이', link: 'https://link.coupang.com/a/jiyB2c0KCO' },
        { image: 'assets/products/lg-robot-r5.jpg', emoji: '🤖', reason: '흐름을 놓치지 않게 집안을 정리하는', name: 'LG 코드제로 R5 로봇청소기', desc: '흐름을 놓치지 않는 집안 정리', price: '513,360원', keyword: '물걸레 로봇청소기', link: 'https://link.coupang.com/a/jiyqXxU6Uu' }
      ],
      money: [
        { image: 'assets/products/julliette-celina.jpg', emoji: '💍', reason: '재물의 결을 다듬는 골드 포인트', name: '주리에떼 14K 18K 금 목걸이', desc: '재물의 결을 다듬는 금 기운', price: '178,800원', keyword: '14K 금 목걸이', link: 'https://link.coupang.com/a/jiyB2c0KCO' },
        { image: 'assets/products/amazfit-active-max.jpg', emoji: '⌚', reason: '쥐는 시간이 곧 재물이 되는', name: '어메이즈핏 ACTIVE MAX 스마트워치', desc: '쥐는 시간이 곧 기회', price: '239,000원', keyword: '스마트워치 GPS', link: 'https://link.coupang.com/a/jiyA4HuBWe' }
      ],
      work: [
        { image: 'assets/products/lg-puricare-hit.jpg', emoji: '🌀', reason: '탁한 공기를 비워 판단을 맑게', name: 'LG 퓨리케어 360도 Hit 공기청정기', desc: '집중이 필요한 날, 공기를 먼저 바꿔 보세요', price: '343,290원', keyword: '공기청정기 프리미엄', link: 'https://link.coupang.com/a/jiyCOamV8C' },
        { image: 'assets/products/zespa-zp4380.jpg', emoji: '👣', reason: '하루의 피로를 발끝부터 푸는 힐링', name: '제스파 발마사지기 ZP4380', desc: '하루의 피로를 발끝부터 푸는', price: '348,000원', keyword: '발마사지기 온열', link: 'https://link.coupang.com/a/jiyDt5umPs' }
      ],
      love: [
        { image: 'assets/products/mojam-bedding.jpg', emoji: '🛏️', reason: '관계의 온도를 올리는 잠자리 기운', name: '모잠 텐셀모달 차렵이불세트', desc: '관계의 온도를 올리는 잠자리', price: '159,800원', keyword: '모달 차렵이불', link: 'https://link.coupang.com/a/jiyD9yCW1Q' },
        { image: 'assets/products/korea-pottery.jpg', emoji: '🍽️', reason: '사람을 부르는 식탁, 중심을 잡는 그릇', name: '한국도자기 화이트블룸 다온 4인 식기', desc: '사람을 부르는 자리의 기본', price: '279,500원', keyword: '한국도자기 식기세트', link: 'https://link.coupang.com/a/jiyEOf336a' }
      ]
    },

    /* 결과 화면 오행별 추천템 (모두 단가 10만 원 이상) ------ */
    items: {
      '수': [
        { image: 'assets/products/carepot-x50v.jpg', emoji: '💧', reason: '물의 기운을 집 안에 채우는 가습', name: '케어팟 저온 가열식 가습기 X50V', desc: '물의 기운을 집 안에 채우는 프리미엄 가습기. 건조한 계절 재물운·건강운에 좋습니다.', price: '231,280원', keyword: '가열식 가습기', link: 'https://link.coupang.com/a/jiyFuj6vcW' },
        { image: 'assets/products/lg-puricare-hit.jpg', emoji: '🌀', reason: '탁한 공기를 걷어 맑은 판단을', name: 'LG 퓨리케어 360도 Hit 공기청정기', desc: '탁한 공기를 걷어내면 판단이 맑아집니다. 수(水)의 흐름을 정돈하는 개운템입니다.', price: '343,290원', keyword: '공기청정기 프리미엄', link: 'https://link.coupang.com/a/jiyCOamV8C' },
        { image: 'assets/products/shinil-17l.jpg', emoji: '🌫️', reason: '무거운 기운을 걷어내는 쾌적한 습도', name: '신일 대용량 제습기 17L', desc: '습기를 잡으면 기운이 무겁지 않습니다. 집안 환경을 바로잡는 수(水) 기운 아이템입니다.', price: '159,000원', keyword: '제습기 17L', link: 'https://link.coupang.com/a/jiyGbhvzXw' }
      ],
      '목': [
        { image: 'assets/products/mojam-bedding.jpg', emoji: '🛏️', reason: '잠자리의 결이 하루의 기운을 올려', name: '모잠 텐셀모달 차렵이불세트', desc: '잠자리의 결이 좋아지면 하루의 기운도 올라갑니다. 목(木)의 생기를 담은 침구입니다.', price: '159,800원', keyword: '모달 차렵이불', link: 'https://link.coupang.com/a/jiyD9yCW1Q' },
        { image: 'assets/products/olive-tree-90.jpg', emoji: '🪴', reason: '새 일을 틔우는 초록 생기의 기운', name: '올리브나무 대형 화분 90cm', desc: '키 큰 나무 한 그루가 방의 기운을 틔웁니다. 새 일을 시작할 때 가장 좋은 목 기운입니다.', price: '115,900원', keyword: '올리브 나무 화분 대형', link: 'https://link.coupang.com/a/jiyGPPIeoS' },
        { image: 'assets/products/woodlamp-natural.jpg', emoji: '🪵', reason: '결정이 막힐 때 길을 밝히는 빛', name: '원목 장스탠드 조명', desc: '나무 소재 조명 하나로 공간이 정돈됩니다. 결정이 막힐 때 기운을 트여 주는 아이템입니다.', price: '163,000원', keyword: '원목 스탠드 조명', link: 'https://link.coupang.com/a/jiyHum5Ww0' }
      ],
      '화': [
        { image: 'assets/products/zespa-zp4380.jpg', emoji: '👣', reason: '불의 기운으로 발끝을 데우는 활력', name: '제스파 발마사지기 ZP4380', desc: '불의 기운으로 발끝을 데우면 하루의 피로가 풀립니다. 관계운·활력을 채우는 개운템입니다.', price: '348,000원', keyword: '발마사지기 온열', link: 'https://link.coupang.com/a/jiyDt5umPs' },
        { image: 'assets/products/hanil-carbonmat.jpg', emoji: '🔥', reason: '몸을 따뜻하게 데우는 화의 기본', name: '일신한일의료기 탄소매트', desc: '몸을 따뜻하게 하는 화(火)의 기본. 추위에 기운이 처질 때 가장 먼저 챙기세요.', price: '119,000원', keyword: '온열 탄소매트', link: 'https://link.coupang.com/a/jiyIaiWUWO' },
        { image: 'assets/products/philips-2200.jpg', emoji: '☕', reason: '하루 한 잔의 온기로 기운을 깨우는', name: '필립스 2200 전자동 에스프레소 머신', desc: '하루 한 잔의 온기가 기운을 깨웁니다. 아침의 흐름을 여는 화(火) 기운 아이템입니다.', price: '318,270원', keyword: '전자동 에스프레소 머신', link: 'https://link.coupang.com/a/jiyAg1GQEe' }
      ],
      '토': [
        { image: 'assets/products/korea-pottery.jpg', emoji: '🍽️', reason: '식탁을 차리면 집안 기운이 안정되는', name: '한국도자기 화이트블룸 다온 4인 식기', desc: '토(土)의 그릇은 중심을 잡아 줍니다. 식탁을 제대로 차리면 집안 기운이 안정됩니다.', price: '279,500원', keyword: '도자기 식기 세트 4인', link: 'https://link.coupang.com/a/jiyEOf336a' },
        { image: 'assets/products/bedrium-mat.jpg', emoji: '🛌', reason: '회복을 부르는 편안한 잠자리', name: '베드리움 3단 접이식 매트리스', desc: '자는 자리가 편해야 일이 길게 갑니다. 안정과 회복의 토 기운을 더하는 아이템입니다.', price: '199,000원', keyword: '접이식 매트리스', link: 'https://link.coupang.com/a/jiyINyZfj2' },
        { image: 'assets/products/hanil-carbonmat.jpg', emoji: '🧱', reason: '급한 마음과 얕은 잠을 잡아 주는', name: '일신한일의료기 탄소매트', desc: '따뜻한 온기가 몸을 편하게 눕힙니다. 마음이 급하고 잠이 얕을 때 중심을 잡아 줍니다.', price: '119,000원', keyword: '온열 탄소매트', link: 'https://link.coupang.com/a/jiyIaiWUWO' }
      ],
      '금': [
        { image: 'assets/products/julliette-celina.jpg', emoji: '💍', reason: '금전운과 행운을 끌어당기는 골드 포인트', name: '주리에떼 14K 18K 금 목걸이', desc: '금(金)은 재물의 결을 다듬습니다. 몸에 지니는 금 하나로 돈의 흐름을 정리해 보세요.', price: '178,800원', keyword: '14K 금 목걸이', link: 'https://link.coupang.com/a/jiyB2c0KCO' },
        { image: 'assets/products/amazfit-active-max.jpg', emoji: '⌚', reason: '시간을 쥐는 사람이 기회를 쥐는', name: '어메이즈핏 ACTIVE MAX 스마트워치', desc: '시간을 쥐는 사람이 기회를 쥡니다. 금속 소재와 기능을 함께 갖춘 금(金) 기운 아이템입니다.', price: '239,000원', keyword: '스마트워치 GPS', link: 'https://link.coupang.com/a/jiyA4HuBWe' }
      ]
    }
  }

};
