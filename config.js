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
        - items 3개를 가로 카드로 보여 줍니다 (카드를 누르면 그 상품으로 이동).
        - allText / allUrl: 지금은 화면에 쓰지 않습니다 (버튼 없앰).
     [items] 띠를 고른 뒤 결과 화면의 '오행별 개운 아이템'
        - 오행(수/목/화/토/금)별로 묶여 있고, 그날 띠의 오행에 맞는 아이템이 나옵니다.
     - 각 상품의 link 에 파트너스 단축 링크(https://link.coupang.com/a/...)를 넣으세요.
       비워 두면 그 상품 keyword 로 쿠팡 검색이 열립니다.
     - image : assets/products/ 안의 실제 상품 사진 (1:1 정사각). 비면 emoji 로 대체됩니다.
     - reason: 상품 사진 아래에 나오는 운세·개운 한 줄 코멘트 (15~25자).
     - price : 참고용으로만 남겨 둡니다. 화면에는 표시되지 않습니다.
     (2026-12-08 갱신: 네이버쇼핑 인기 베스트 상위템 기준, 가격대 무관) */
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
      allUrl: 'https://link.coupang.com/a/jiLKsdCT80',
      items: [
        { image: 'assets/products/roborock-s10.jpg', emoji: '🤖', reason: '집 안의 탁한 기운을 쓸어 담는 개운템', name: '로보락 S10 MaxV Ultra 로봇청소기', desc: '집안의 기운을 정리하는', price: '1,640,000원', keyword: '로보락 로봇청소기', link: 'https://link.coupang.com/a/jiLKsdCT80' },
        { image: 'assets/products/christmas-tree.jpg', emoji: '🎄', reason: '새 기운을 밝히는 연말 최고의 개운템', name: '원터치 프리미엄 크리스마스 PE 트리', desc: '연말 집안에 빛을 들이는', price: '198,000원', keyword: '크리스마스트리', link: 'https://link.coupang.com/a/jiLYzINdYq' },
        { image: 'assets/products/techneez-humidifier.jpg', emoji: '💧', reason: '마른 기운을 채워 재물운을 부르는', name: '테크니즈 유리 가열식 가습기 4L', desc: '겨울 건조함을 눅여 주는', price: '99,000원', keyword: '가열식 가습기', link: 'https://link.coupang.com/a/jiLWlSPYR2' }
      ]
    },

    /* 운세 풀이 사이사이 문맥 카드 -------------------------
       total: 총운 풀이 뒤 / money: 재물운 뒤 / work: 일·건강운 뒤 / love: 연애·관계 뒤
       해당 자리에 맞는 상품 하나가 골라져 나옵니다. 여러 개 넣으면 띠마다 바뀝니다. */
    picks: {
      total: [
        { image: 'assets/products/roborock-s10.jpg', emoji: '🤖', reason: '묵은 기운을 걷어 새 흐름을 트는', name: '로보락 S10 MaxV Ultra 로봇청소기', desc: '오늘의 총운을 받쳐 주는 집안 정리', price: '1,640,000원', keyword: '로보락 로봇청소기', link: 'https://link.coupang.com/a/jiLKsdCT80' },
        { image: 'assets/products/christmas-tree.jpg', emoji: '🎄', reason: '한 해의 끝에 빛을 세우는 개운템', name: '원터치 프리미엄 크리스마스 PE 트리', desc: '연말의 기운을 밝히는', price: '198,000원', keyword: '크리스마스트리', link: 'https://link.coupang.com/a/jiLYzINdYq' }
      ],
      money: [
        { image: 'assets/products/garmin-forerunner165.jpg', emoji: '⌚', reason: '시간을 쥐는 사람이 기회를 쥐는', name: '가민 포러너 165 스마트워치', desc: '쥐는 시간이 곧 재물이 되는', price: '249,000원', keyword: '가민 스마트워치', link: 'https://link.coupang.com/a/jiL9RIrVbo' },
        { image: 'assets/products/stanby-me-32.jpg', emoji: '📺', reason: '넓게 보는 눈이 큰돈을 부르는', name: 'LG 삼탠바이미 32인치 스마트TV', desc: '시야가 트이면 재물도 트이는', price: '419,000원', keyword: '삼탠바이미 32', link: 'https://link.coupang.com/a/jiMbWITQse' }
      ],
      work: [
        { image: 'assets/products/carrier-dehumidifier.jpg', emoji: '🌫️', reason: '무거운 습기를 걷어 판단을 맑게', name: '캐리어 제습기 16L', desc: '머리 무거운 날, 공기부터 바꾸세요', price: '198,540원', keyword: '캐리어 제습기', link: 'https://link.coupang.com/a/jiMm6BXcaq' },
        { image: 'assets/products/heaterfan-frombee.jpg', emoji: '🔥', reason: '몸이 풀려야 일도 풀리는 활력', name: '프롬비 히터팬 온풍기', desc: '하루의 피로를 데우는', price: '64,770원', keyword: '프롬비 히터팬', link: 'https://link.coupang.com/a/jiL4yxQUJU' }
      ],
      love: [
        { image: 'assets/products/christmas-tree.jpg', emoji: '🎄', reason: '관계의 온도를 올리는 연말 불빛', name: '원터치 프리미엄 크리스마스 PE 트리', desc: '사람을 부르는 자리의 빛', price: '198,000원', keyword: '크리스마스트리', link: 'https://link.coupang.com/a/jiLYzINdYq' },
        { image: 'assets/products/lemouton-sneakers.jpg', emoji: '👟', reason: '같이 걷는 사람과 더 멀리 가는', name: '르무통 메이트 메리노울 운동화', desc: '함께 걷는 발걸음을 가벼이', price: '113,900원', keyword: '르무통 메이트', link: 'https://link.coupang.com/a/jiMgiSQ5vw' }
      ]
    },

    /* 결과 화면 오행별 추천템 ------------------------------- */
    items: {
      '수': [
        { image: 'assets/products/techneez-humidifier.jpg', emoji: '💧', reason: '물의 기운을 집 안에 채우는 가습', name: '테크니즈 유리 가열식 가습기 4L', desc: '물의 기운을 집 안에 채우는 프리미엄 가열식 가습기. 건조한 계절 재물운·건강운에 좋습니다.', price: '99,000원', keyword: '가열식 가습기', link: 'https://link.coupang.com/a/jiLWlSPYR2' },
        { image: 'assets/products/carrier-dehumidifier.jpg', emoji: '🌀', reason: '고인 물을 걷어 기운을 돌게 하는', name: '캐리어 제습기 16L', desc: '습기를 잡으면 기운이 무겁지 않습니다. 집안 환경을 바로잡는 수(水) 기운 아이템입니다.', price: '198,540원', keyword: '캐리어 제습기', link: 'https://link.coupang.com/a/jiMm6BXcaq' },
        { image: 'assets/products/cellolab-serum.jpg', emoji: '🧴', reason: '마른 결을 채워 인상을 밝히는', name: '세포랩 바이오제닉 에센스', desc: '수(水)의 기운은 피부 결에도 머뭅니다. 마른 계절 인상 관리로 재물운을 다듬어 보세요.', price: '105,900원', keyword: '세포랩 에센스', link: 'https://link.coupang.com/a/jiMiC7MQU0' }
      ],
      '목': [
        { image: 'assets/products/christmas-tree.jpg', emoji: '🎄', reason: '새 일을 틔우는 초록 생기의 기운', name: '원터치 프리미엄 크리스마스 PE 트리', desc: '나무 한 그루가 방의 기운을 틔웁니다. 새 일을 시작할 때 가장 좋은 목(木) 기운입니다.', price: '198,000원', keyword: '크리스마스트리', link: 'https://link.coupang.com/a/jiLYzINdYq' },
        { image: 'assets/products/lemouton-sneakers.jpg', emoji: '👟', reason: '멈춘 발걸음을 다시 트는 생기', name: '르무통 메이트 메리노울 운동화', desc: '발이 편하면 나가고 싶어집니다. 막힌 일을 트여 주는 목(木) 기운 아이템입니다.', price: '113,900원', keyword: '르무통 메이트', link: 'https://link.coupang.com/a/jiMgiSQ5vw' },
        { image: 'assets/products/haatz-ventilator.jpg', emoji: '🌬️', reason: '막힌 공기를 돌려 기운을 트는', name: '하츠 티오람 미니 복합환풍기', desc: '바람이 도는 집은 기운도 돕니다. 정체된 흐름을 뚫어 주는 목(木) 기운 아이템입니다.', price: '159,000원', keyword: '하츠 환풍기', link: 'https://link.coupang.com/a/jiMpmdFN1w' }
      ],
      '화': [
        { image: 'assets/products/heaterfan-frombee.jpg', emoji: '🔥', reason: '몸을 데워 하루의 활력을 올리는', name: '프롬비 히터팬 온풍기', desc: '불의 기운으로 몸을 데우면 하루가 풀립니다. 관계운·활력을 채우는 개운템입니다.', price: '64,770원', keyword: '프롬비 히터팬', link: 'https://link.coupang.com/a/jiL4yxQUJU' },
        { image: 'assets/products/wood-stove-camping.jpg', emoji: '🪵', reason: '불멍으로 마음을 비우는 화의 정석', name: '캠핑 화목난로 3면 불보기창', desc: '불을 보면 마음이 가라앉습니다. 복잡한 날 기운을 태워 비우는 화(火) 기운 아이템입니다.', price: '199,000원', keyword: '캠핑 화목난로', link: 'https://link.coupang.com/a/jiL63llF6a' },
        { image: 'assets/products/carbon-mat-caboni.jpg', emoji: '🧣', reason: '몸을 따뜻하게 눕히는 화의 기본', name: '카보니 IOT 탄소매트', desc: '몸을 따뜻하게 하는 화(火)의 기본. 추위에 기운이 처질 때 가장 먼저 챙기세요.', price: '169,000원', keyword: '카보니 탄소매트', link: 'https://link.coupang.com/a/jiL1CPatS8' }
      ],
      '토': [
        { image: 'assets/products/roborock-s10.jpg', emoji: '🤖', reason: '집의 중심을 바로 세우는 정리', name: '로보락 S10 MaxV Ultra 로봇청소기', desc: '사는 자리를 정돈하면 중심이 잡힙니다. 토(土)의 기운을 지키는 집안 관리 아이템입니다.', price: '1,640,000원', keyword: '로보락 로봇청소기', link: 'https://link.coupang.com/a/jiLKsdCT80' },
        { image: 'assets/products/barimi-food-waste.jpg', emoji: '🍃', reason: '버려야 할 것을 버리는 중심 잡기', name: '바리미 미생물 음식물처리기', desc: '미련을 잘 버려야 자리가 납니다. 집 안의 군더더기를 없애는 토(土) 기운 아이템입니다.', price: '447,280원', keyword: '바리미 음식물처리기', link: 'https://link.coupang.com/a/jiMeitADng' },
        { image: 'assets/products/carbon-mat-caboni.jpg', emoji: '🛌', reason: '회복을 부르는 편안한 잠자리', name: '카보니 IOT 탄소매트', desc: '자는 자리가 따뜻해야 일이 길게 갑니다. 안정과 회복의 토(土) 기운을 더하는 아이템입니다.', price: '169,000원', keyword: '카보니 탄소매트', link: 'https://link.coupang.com/a/jiL1CPatS8' }
      ],
      '금': [
        { image: 'assets/products/garmin-forerunner165.jpg', emoji: '⌚', reason: '시간을 쥐는 사람이 기회를 쥐는', name: '가민 포러너 165 스마트워치', desc: '시간을 쥐는 사람이 기회를 쥡니다. 금속 소재와 기능을 함께 갖춘 금(金) 기운 아이템입니다.', price: '249,000원', keyword: '가민 스마트워치', link: 'https://link.coupang.com/a/jiL9RIrVbo' },
        { image: 'assets/products/northface-boreal-boots.jpg', emoji: '🥾', reason: '겨울 길을 막힘없이 걷는 준비', name: '노스페이스 보레알리스 방한 부츠', desc: '발이 따뜻하고 미끄럽지 않아야 길이 열립니다. 금(金)의 단단함을 담은 방한 아이템입니다.', price: '164,300원', keyword: '노스페이스 보레알리스', link: 'https://link.coupang.com/a/jiMkVnXsWW' }
      ]
    }
  }

};
