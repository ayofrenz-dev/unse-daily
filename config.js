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
        badge: '이슈', emoji: '🖥️', tone: 'violet',
        thumb: 'assets/news/gpu-card.jpg',
        title: '요즘 인기있다는 그래픽 카드',
        source: '엠봉', time: '11월 30일',
        query: '그래픽카드 추천', link: 'https://im.newspic.kr/cdIyS8R'
      },
      {
        badge: '생활', emoji: '🍞', tone: 'rose',
        thumb: 'assets/news/isaac-toast.jpg',
        title: '역대 최대 매출 만든 알바생, 본사가 준 상금',
        source: '위키트리', time: '12월 8일',
        query: '이삭토스트 매출', link: 'https://im.newspic.kr/7ICXM9C'
      }
    ],
    /* 운세 풀이 사이사이에 들어가는 뉴스·클릭형 카드 */
    inline: [
      {
        badge: '재물', emoji: '🪙', tone: 'gold',
        thumb: 'assets/news/gold-price.jpg',
        title: '오늘 금시세, 순금 1돈 얼마?',
        source: '금강일보', time: '12월 8일',
        query: '오늘 금시세', link: 'https://im.newspic.kr/mCFwTSQ'
      },
      {
        badge: '일', emoji: '📄', tone: 'mint',
        thumb: 'assets/news/job-posting.jpg',
        title: '채용공고에 나오는 말의 진짜 의미',
        source: '유머픽', time: '12월 9일',
        query: '채용공고 용어', link: 'https://im.newspic.kr/gUcBted'
      },
      {
        badge: '연예', emoji: '💗', tone: 'rose',
        thumb: 'assets/news/jang-hyunsung.jpg',
        title: "'♥장현성' 양희정 \"내가 남편을 더 좋아해\"",
        source: 'iMBC 연예', time: '12월 8일',
        query: '장현성 양희정', link: 'https://im.newspic.kr/dz4HvR9'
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
     (2026-12-09 갱신: 네이버+ 스토어 인기 랭킹(많이 본 BEST·쇼핑라이브·N배송) 상위템 기준, 가격대 무관) */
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
      allUrl: 'https://link.coupang.com/a/jkdAkMxxYG',
      items: [
        { image: 'assets/products/pgunicorn-gundam.jpg', emoji: '🤖', reason: '몰입해 완성하는 오늘의 집중 기운', name: 'PGU 뉴건담 프라모델', desc: '네이버 인기 1위, 손끝으로 집중을 세우는', price: '140,600원', keyword: 'PGU 뉴건담', link: 'https://link.coupang.com/a/jkdAkMxxYG' },
        { image: 'assets/products/nike-winflo-shield.jpg', emoji: '👟', reason: '겨울 길을 막힘없이 걷는 단단함', name: '나이키 윈플로11 고어텍스 러닝화', desc: '방수·방풍으로 발을 지키는', price: '129,800원', keyword: '나이키 윈플로 고어텍스', link: 'https://link.coupang.com/a/jkdB7Q6vqC' },
        { image: 'assets/products/rayban-meta-gen3.jpg', emoji: '🕶️', reason: '새로 보는 눈이 새 운을 부르는', name: '레이밴 메타 젠3 웨이페어러', desc: '시야가 트이면 길도 트이는', price: '860,000원', keyword: '레이밴 메타', link: 'https://link.coupang.com/a/jkdEC6O8zI' }
      ]
    },

    /* 운세 풀이 사이사이 문맥 카드 -------------------------
       total: 총운 풀이 뒤 / money: 재물운 뒤 / work: 일·건강운 뒤 / love: 연애·관계 뒤
       해당 자리에 맞는 상품 하나가 골라져 나옵니다. 여러 개 넣으면 띠마다 바뀝니다. */
    picks: {
      total: [
        { image: 'assets/products/pgunicorn-gundam.jpg', emoji: '🤖', reason: '몰입해 완성하는 오늘의 집중 기운', name: 'PGU 뉴건담 프라모델', desc: '오늘의 총운을 받쳐 주는 한 가지 몰입', price: '140,600원', keyword: 'PGU 뉴건담', link: 'https://link.coupang.com/a/jkdAkMxxYG' },
        { image: 'assets/products/momong-rug.jpg', emoji: '🧶', reason: '발밑을 따뜻하게 까는 복의 바탕', name: '모몽 워셔블 사계절 러그', desc: '집의 중심을 따뜻하게 다지는', price: '79,900원', keyword: '사계절 러그', link: 'https://link.coupang.com/a/jkdK6dB0RU' }
      ],
      money: [
        { image: 'assets/products/cuckoo-kimchi-fridge.jpg', emoji: '🧊', reason: '한 해의 복을 갈무리해 두는 자리', name: '쿠쿠 고메큐브 41L 김치냉장고', desc: '재물을 오래 지키는 저장고', price: '382,640원', keyword: '쿠쿠 김치냉장고', link: 'https://link.coupang.com/a/jkdGXvPSXk' },
        { image: 'assets/products/cellolab-serum.jpg', emoji: '🧴', reason: '마른 결을 채워 인상을 밝히는', name: '세포랩 바이오제닉 에센스', desc: '인상이 밝아야 재물도 붙는', price: '105,900원', keyword: '세포랩 에센스', link: 'https://link.coupang.com/a/jiMiC7MQU0' }
      ],
      work: [
        { image: 'assets/products/haatz-ventilator.jpg', emoji: '🌬️', reason: '막힌 공기를 돌려 일의 흐름을 트는', name: '하츠 티오람 미니 복합환풍기', desc: '정체된 공간을 뚫는', price: '159,000원', keyword: '하츠 환풍기', link: 'https://link.coupang.com/a/jiMpmdFN1w' },
        { image: 'assets/products/mayhop-dryer.jpg', emoji: '💨', reason: '머리 맑게, 하루의 시작을 정돈', name: '메이홉 BLDC 헤어드라이기', desc: '아침을 가볍게 여는', price: '56,880원', keyword: '메이홉 헤어드라이기', link: 'https://link.coupang.com/a/jkdJA33Lhc' }
      ],
      love: [
        { image: 'assets/products/momong-rug.jpg', emoji: '🧶', reason: '관계의 온도를 올리는 발밑 한 장', name: '모몽 워셔블 사계절 러그', desc: '사람을 부르는 자리의 온기', price: '79,900원', keyword: '사계절 러그', link: 'https://link.coupang.com/a/jkdK6dB0RU' },
        { image: 'assets/products/muan-sweet-potato.jpg', emoji: '🍠', reason: '땅의 기운을 나눠 먹는 따뜻한 복', name: '무안 황토 꿀밤고구마 5kg', desc: '같이 까먹는 겨울 간식', price: '18,280원', keyword: '무안 고구마', link: 'https://link.coupang.com/a/jkdNbzbvqK' }
      ]
    },

    /* 결과 화면 오행별 추천템 ------------------------------- */
    items: {
      '수': [
        { image: 'assets/products/pyeongchang-water.jpg', emoji: '💧', reason: '물의 기운을 그대로 채우는 한 달', name: '강원 평창수 생수 2L×24', desc: '물의 기운을 집 안에 채우는 가장 단순한 방법. 네이버 N배송 1위 생수입니다.', price: '19,550원', keyword: '강원 평창수', link: 'https://link.coupang.com/a/jkdOkzRsfk' },
        { image: 'assets/products/anoy-pill-case.jpg', emoji: '💊', reason: '매일 챙기는 건강이 복을 부른다', name: '아노이 7칸 알약 케이스', desc: '약을 거르지 않는 성실함이 건강운을 지킵니다. 수(水)의 기운은 꾸준함에서 옵니다.', price: '12,900원', keyword: '알약 케이스', link: 'https://link.coupang.com/a/jkdPtGxG9s' },
        { image: 'assets/products/cellolab-serum.jpg', emoji: '🧴', reason: '마른 결을 채워 인상을 밝히는', name: '세포랩 바이오제닉 에센스', desc: '수(水)의 기운은 피부 결에도 머뭅니다. 마른 계절 인상 관리로 재물운을 다듬어 보세요.', price: '105,900원', keyword: '세포랩 에센스', link: 'https://link.coupang.com/a/jiMiC7MQU0' }
      ],
      '목': [
        { image: 'assets/products/haatz-ventilator.jpg', emoji: '🌬️', reason: '막힌 공기를 돌려 기운을 트는', name: '하츠 티오람 미니 복합환풍기', desc: '바람이 도는 집은 기운도 돕니다. 정체된 흐름을 뚫어 주는 목(木) 기운 아이템입니다.', price: '159,000원', keyword: '하츠 환풍기', link: 'https://link.coupang.com/a/jiMpmdFN1w' },
        { image: 'assets/products/activated-carbon.jpg', emoji: '🪵', reason: '집안 묵은 기운을 빨아들이는', name: '야자 활성탄 5kg 공기정화', desc: '숯은 묵은 냄새와 기운을 함께 걷어 줍니다. 새 기운을 들이는 목(木) 준비입니다.', price: '39,000원', keyword: '활성탄 공기정화', link: 'https://link.coupang.com/a/jkdItA0HW8' },
        { image: 'assets/products/rayban-meta-gen3.jpg', emoji: '🕶️', reason: '새로 보는 눈이 새 길을 여는', name: '레이밴 메타 젠3 웨이페어러', desc: '보이는 방식이 바뀌면 판단도 바뀝니다. 시야를 넓히는 목(木) 기운 아이템입니다.', price: '860,000원', keyword: '레이밴 메타', link: 'https://link.coupang.com/a/jkdEC6O8zI' }
      ],
      '화': [
        { image: 'assets/products/pgunicorn-gundam.jpg', emoji: '🤖', reason: '끝까지 붙잡는 몰입의 불꽃', name: 'PGU 뉴건담 프라모델', desc: '한 가지에 끝까지 매달리는 힘이 화(火)의 기운입니다. 오늘은 몰입이 복이 됩니다.', price: '140,600원', keyword: 'PGU 뉴건담', link: 'https://link.coupang.com/a/jkdAkMxxYG' },
        { image: 'assets/products/wood-stove-camping.jpg', emoji: '🪵', reason: '불멍으로 마음을 비우는 화의 정석', name: '캠핑 화목난로 3면 불보기창', desc: '불을 보면 마음이 가라앉습니다. 복잡한 날 기운을 태워 비우는 화(火) 기운 아이템입니다.', price: '199,000원', keyword: '캠핑 화목난로', link: 'https://link.coupang.com/a/jiL63llF6a' },
        { image: 'assets/products/mayhop-dryer.jpg', emoji: '💨', reason: '몸을 말리고 기분을 올리는', name: '메이홉 BLDC 헤어드라이기', desc: '따뜻한 바람으로 머리부터 정돈하면 하루의 열이 올라갑니다. 화(火)를 다스리는 생활템.', price: '56,880원', keyword: '메이홉 헤어드라이기', link: 'https://link.coupang.com/a/jkdJA33Lhc' }
      ],
      '토': [
        { image: 'assets/products/barimi-food-waste.jpg', emoji: '🍃', reason: '버려야 할 것을 버리는 중심 잡기', name: '바리미 미생물 음식물처리기', desc: '미련을 잘 버려야 자리가 납니다. 집 안의 군더더기를 없애는 토(土) 기운 아이템입니다.', price: '447,280원', keyword: '바리미 음식물처리기', link: 'https://link.coupang.com/a/jiMeitADng' },
        { image: 'assets/products/momong-rug.jpg', emoji: '🧶', reason: '집의 중심을 따뜻하게 까는 복', name: '모몽 워셔블 사계절 러그', desc: '발 닿는 자리가 따뜻하면 마음의 자리도 잡힙니다. 중심을 지키는 토(土) 기운 아이템.', price: '79,900원', keyword: '사계절 러그', link: 'https://link.coupang.com/a/jkdK6dB0RU' },
        { image: 'assets/products/muan-sweet-potato.jpg', emoji: '🍠', reason: '땅의 기운을 먹어 채우는 활력', name: '무안 황토 꿀밤고구마 5kg', desc: '황토밭에서 자란 고구마는 땅의 기운을 그대로 담았습니다. 겨울 활력을 채우는 토(土) 먹거리.', price: '18,280원', keyword: '무안 고구마', link: 'https://link.coupang.com/a/jkdNbzbvqK' }
      ],
      '금': [
        { image: 'assets/products/nike-winflo-shield.jpg', emoji: '👟', reason: '겨울 길을 막힘없이 걷는 준비', name: '나이키 윈플로11 고어텍스 러닝화', desc: '발이 젖지 않고 미끄럽지 않아야 길이 열립니다. 금(金)의 단단함을 담은 방한 아이템입니다.', price: '129,800원', keyword: '나이키 윈플로 고어텍스', link: 'https://link.coupang.com/a/jkdB7Q6vqC' },
        { image: 'assets/products/cuckoo-kimchi-fridge.jpg', emoji: '🧊', reason: '한 해의 복을 갈무리해 두는 자리', name: '쿠쿠 고메큐브 41L 김치냉장고', desc: '김장철, 버는 것만큼 지키는 일이 중요합니다. 재물을 갈무리하는 금(金) 기운 아이템.', price: '382,640원', keyword: '쿠쿠 김치냉장고', link: 'https://link.coupang.com/a/jkdGXvPSXk' }
      ]
    }
  }

};
