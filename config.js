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
        badge: '이슈', emoji: '😿', tone: 'violet',
        thumb: 'assets/news/chiikawa-fanart.jpg',
        title: '치이카와 팬아트 중 제일 슬펐던거',
        source: '유머픽', time: '10월 19일',
        query: '치이카와 팬아트', link: 'https://im.newspic.kr/MuPgSvD'
      },
      {
        badge: '이슈', emoji: '🎒', tone: 'rose',
        thumb: 'assets/news/teacher-story.jpg',
        title: '학창시절 25살 여선생님 썰',
        source: '움짤랜드', time: '11월 21일',
        query: '학창시절 여선생님 썰', link: 'https://im.newspic.kr/pyJqdF8'
      }
    ],
    /* 운세 풀이 사이사이에 들어가는 뉴스·클릭형 카드 */
    inline: [
      {
        badge: '재물', emoji: '💰', tone: 'gold',
        thumb: 'assets/news/gdragon-65b.jpg',
        title: "지드래곤 작년 활동 정산금만 무려 650억원",
        source: '유머픽', time: '12월 12일',
        query: '지드래곤 정산금 650억', link: 'https://im.newspic.kr/NzrnK1V'
      },
      {
        badge: '이슈', emoji: '🌏', tone: 'mint',
        thumb: 'assets/news/trump-japan.jpg',
        title: "트럼프 '미국 철수한다' 일본 반응",
        source: '유머픽', time: '12월 12일',
        query: '트럼프 미국 철수 일본 반응', link: 'https://im.newspic.kr/BBjAIjq'
      },
      {
        badge: '생활', emoji: '🎤', tone: 'violet',
        thumb: 'assets/news/choyongpil.jpg',
        title: '다시보는 조용필 레전드 썰',
        source: '유머픽', time: '12월 12일',
        query: '조용필 레전드 썰', link: 'https://im.newspic.kr/Rx5lO4s'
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
     (2026-12-12 갱신: 네이버+ 스토어 트렌드·많이 본 BEST·TODAY ITEM·N배송·오늘끝딜 상위템 기준, 가격대 무관) */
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
      allUrl: 'https://link.coupang.com/a/jpb9K9YmrY',
      items: [
        { image: 'assets/products/daebang-eo-hoe.jpg', emoji: '🐟', reason: '겨울 바다의 기세를 그릇에 담는', name: '대방어 회필렛 500g 초장 세트', desc: '오늘 네이버에서 가장 많이 본 겨울 제철 횟감', price: '30,900원', keyword: '대방어 회 필렛', link: 'https://link.coupang.com/a/jpb9K9YmrY' },
        { image: 'assets/products/xmas-ornament.jpg', emoji: '🎄', reason: '집안에 새 기운을 거는 연말 장식', name: '동운랩 크리스마스 오너먼트 42p', desc: '나만의 트리 만들기 수요 1위 축의 장식 세트', price: '15,200원', keyword: '크리스마스 오너먼트', link: 'https://link.coupang.com/a/jpcbLOYMlU' },
        { image: 'assets/products/tongyeong-oyster.jpg', emoji: '🦪', reason: '겨울 바다의 기운을 그대로 채우는', name: '국내산 통영 생굴 깐굴 1kg', desc: '오늘 N배송 1위 제철 굴, 기력을 채우는 겨울 보양', price: '17,170원', keyword: '통영 생굴', link: 'https://link.coupang.com/a/jpcdoPmmR2' }
      ]
    },

    /* 운세 풀이 사이사이 문맥 카드 -------------------------
       total: 총운 풀이 뒤 / money: 재물운 뒤 / work: 일·건강운 뒤 / love: 연애·관계 뒤
       해당 자리에 맞는 상품 하나가 골라져 나옵니다. 여러 개 넣으면 띠마다 바뀝니다. */
    picks: {
      total: [
        { image: 'assets/products/daebang-eo-hoe.jpg', emoji: '🐟', reason: '겨울 바다의 기세를 그릇에 담는', name: '대방어 회필렛 500g 초장 세트', desc: '오늘 가장 많이 본 제철 횟감으로 총운을 받쳐 보세요', price: '30,900원', keyword: '대방어 회 필렛', link: 'https://link.coupang.com/a/jpb9K9YmrY' },
        { image: 'assets/products/eomgong-heater.jpg', emoji: '🔥', reason: '찬 기운을 눌러 오늘의 흐름을 데우는', name: '엄공 하이라이트 전기히터', desc: '오늘의 총운을 받쳐 주는 방의 온기', price: '149,000원', keyword: '엄공 전기히터', link: 'https://link.coupang.com/a/jnxf3IlDqe' }
      ],
      money: [
        { image: 'assets/products/cuckoo-kimchi-fridge.jpg', emoji: '🧊', reason: '한 해의 복을 갈무리해 두는 자리', name: '쿠쿠 고메큐브 41L 김치냉장고', desc: '재물을 오래 지키는 저장고', price: '382,640원', keyword: '쿠쿠 김치냉장고', link: 'https://link.coupang.com/a/jkdGXvPSXk' },
        { image: 'assets/products/samsung-360-griptok.jpg', emoji: '📱', reason: '손에 쥔 것을 놓치지 않는 재물운', name: '삼성 360 스탠드 마그넷 그립톡', desc: '작은 재물을 붙잡는 손의 감각', price: '95,800원', keyword: '삼성 360 그립톡', link: 'https://link.coupang.com/a/jnxlXHO4zI' }
      ],
      work: [
        { image: 'assets/products/stena-humidifier.jpg', emoji: '💧', reason: '막힌 숨을 트여 일의 흐름을 여는', name: '스테나 하토 레인 가습기', desc: '건조한 사무실 공기를 눅이는', price: '165,050원', keyword: '스테나 가습기', link: 'https://link.coupang.com/a/jlSwlCbZQW' },
        { image: 'assets/products/cellolab-serum.jpg', emoji: '🧴', reason: '마른 결을 채워 인상을 밝히는', name: '세포랩 바이오제닉 에센스', desc: '인상이 밝아야 일도 붙는', price: '105,900원', keyword: '세포랩 에센스', link: 'https://link.coupang.com/a/jiMiC7MQU0' }
      ],
      love: [
        { image: 'assets/products/cheongsong-apple.jpg', emoji: '🍎', reason: '사과 한 알로 풀리는 오늘의 매듭', name: '청송 못난이 햇부사사과 5kg', desc: '많이 본 베스트 2위. 오늘은 먼저 사과해 보세요', price: '15,300원', keyword: '청송 사과', link: 'https://link.coupang.com/a/jpce8RZ9sy' },
        { image: 'assets/products/kinderjoy-bouquet.jpg', emoji: '💐', reason: '아이의 무대에 꽃을 세우는', name: '킨더조이 사탕 비누꽃다발', desc: '발표회·학예회 시즌, 아이에게 건네는 한 다발', price: '14,200원', keyword: '킨더조이 꽃다발', link: 'https://link.coupang.com/a/jpciXumE0W' }
      ]
    },

    /* 결과 화면 오행별 추천템 ------------------------------- */
    items: {
      '수': [
        { image: 'assets/products/tongyeong-oyster.jpg', emoji: '🦪', reason: '겨울 바다의 기운을 그대로 채우는', name: '국내산 통영 생굴 깐굴 1kg', desc: '물의 기운은 바다에서도 옵니다. 오늘 N배송 1위 제철 굴로 기력을 채워 보세요.', price: '17,170원', keyword: '통영 생굴', link: 'https://link.coupang.com/a/jpcdoPmmR2' },
        { image: 'assets/products/pyeongchang-water.jpg', emoji: '💧', reason: '물의 기운을 그대로 채우는 한 달', name: '강원 평창수 생수 2L×24', desc: '물의 기운을 집 안에 채우는 가장 단순한 방법. 네이버 N배송 상위 생수입니다.', price: '19,550원', keyword: '강원 평창수', link: 'https://link.coupang.com/a/jkdOkzRsfk' },
        { image: 'assets/products/stena-humidifier.jpg', emoji: '🌫️', reason: '마른 공기에 물기운을 돌리는', name: '스테나 하토 레인 가습기', desc: '수(水)의 기운은 공기에서도 옵니다. 겨울철 건조함을 눅여 주는 가습기입니다.', price: '165,050원', keyword: '스테나 가습기', link: 'https://link.coupang.com/a/jlSwlCbZQW' }
      ],
      '목': [
        { image: 'assets/products/xmas-ornament.jpg', emoji: '🎄', reason: '나무에 새 기운을 매다는 연말', name: '동운랩 크리스마스 오너먼트 42p', desc: '트리 한 그루에 장식을 거는 일은 새 기운을 들이는 일. 목(木)의 기운을 채우는 연말 준비입니다.', price: '15,200원', keyword: '크리스마스 오너먼트', link: 'https://link.coupang.com/a/jpcbLOYMlU' },
        { image: 'assets/products/cabbage-keyring.jpg', emoji: '🥬', reason: '초록 기운을 가방에 매다는', name: '배추 인형 키링', desc: '웃음이 붙는 사람에게 사람이 모입니다. 초록 배추 키링으로 목(木)의 생기를 가까이 두세요.', price: '6,890원', keyword: '배추 인형 키링', link: 'https://link.coupang.com/a/jpcgVhWtHM' },
        { image: 'assets/products/christmas-tree.jpg', emoji: '🌲', reason: '관계의 온도를 올리는 연말 불빛', name: '원터치 프리미엄 크리스마스 PE 트리', desc: '나무 한 그루가 방의 기운을 틔웁니다. 사람을 부르는 자리의 빛, 목(木) 기운 아이템입니다.', price: '198,000원', keyword: '크리스마스트리', link: 'https://link.coupang.com/a/jiLYzINdYq' }
      ],
      '화': [
        { image: 'assets/products/eomgong-heater.jpg', emoji: '🔥', reason: '방 안의 찬 기운을 불로 눌러 이기는', name: '엄공 하이라이트 전기히터', desc: '화(火)의 기운을 가장 직접적으로 채우는 방법은 방을 데우는 일입니다. 한파엔 이만한 개운템이 없습니다.', price: '149,000원', keyword: '엄공 전기히터', link: 'https://link.coupang.com/a/jnxf3IlDqe' },
        { image: 'assets/products/pgunicorn-gundam.jpg', emoji: '🤖', reason: '끝까지 붙잡는 몰입의 불꽃', name: 'PGU 뉴건담 프라모델', desc: '한 가지에 끝까지 매달리는 힘이 화(火)의 기운입니다. 오늘은 몰입이 복이 됩니다.', price: '140,600원', keyword: 'PGU 뉴건담', link: 'https://link.coupang.com/a/jkdAkMxxYG' },
        { image: 'assets/products/kancho-hoppang.jpg', emoji: '🍞', reason: '따뜻한 한입이 기운을 데우는', name: '칸쵸X호빵 단팥 372g', desc: '겨울 간식 하나로 몸의 열을 올려 보세요. 네이버 실시간 인기 1위 먹거리입니다.', price: '6,480원', keyword: '칸쵸 호빵', link: 'https://link.coupang.com/a/jlSAuqdF4m' }
      ],
      '토': [
        { image: 'assets/products/daebang-eo-hoe.jpg', emoji: '🐟', reason: '겨울 바다의 기세를 그릇에 담는', name: '대방어 회필렛 500g 초장 세트', desc: '겨울 바다가 길러 준 기운은 몸을 데웁니다. 오늘 가장 많이 본 제철 횟감으로 토(土)의 활력을 채우세요.', price: '30,900원', keyword: '대방어 회 필렛', link: 'https://link.coupang.com/a/jpb9K9YmrY' },
        { image: 'assets/products/hongge-crab.jpg', emoji: '🦀', reason: '겨울 바다의 기운을 통째로 받는', name: '속초 박달홍게 자숙 5kg', desc: '제철 바다의 기운은 몸을 데웁니다. 겨울 보양으로 토(土)의 활력을 채우세요.', price: '59,900원', keyword: '박달홍게', link: 'https://link.coupang.com/a/jlSuumtZoO' },
        { image: 'assets/products/guryongpo-gwamegi.jpg', emoji: '🌾', reason: '찬바람에 말린 기운이 코를 트는', name: '포항 구룡포 햇과메기', desc: '겨울 바닷바람이 만든 제철 별미. 오늘 가장 많이 산 먹거리 1위, 땅과 바다의 기운을 함께 받습니다.', price: '37,620원', keyword: '구룡포 과메기', link: 'https://link.coupang.com/a/jlSCBPcLfw' }
      ],
      '금': [
        { image: 'assets/products/k2-clop-shoes.jpg', emoji: '👟', reason: '얼어붙은 길을 막힘없이 걷는 준비', name: 'K2 씬에어 클로프 패딩 방한화', desc: '발이 젖지 않고 미끄럽지 않아야 길이 열립니다. 금(金)의 단단함을 담은 방한화입니다.', price: '68,000원', keyword: 'K2 씬에어 클로프', link: 'https://link.coupang.com/a/jnxh2zZb3Y' },
        { image: 'assets/products/samsung-360-griptok.jpg', emoji: '📱', reason: '손에 쥔 재물을 놓치지 않는', name: '삼성 360 스탠드 마그넷 그립톡', desc: '금(金)은 쥐고 지키는 기운입니다. 손에서 떨어지지 않게 붙잡아 주는 작은 아이템.', price: '95,800원', keyword: '삼성 360 그립톡', link: 'https://link.coupang.com/a/jnxlXHO4zI' },
        { image: 'assets/products/cuckoo-kimchi-fridge.jpg', emoji: '🧊', reason: '한 해의 복을 갈무리해 두는 자리', name: '쿠쿠 고메큐브 41L 김치냉장고', desc: '김장철, 버는 것만큼 지키는 일이 중요합니다. 재물을 갈무리하는 금(金) 기운 아이템.', price: '382,640원', keyword: '쿠쿠 김치냉장고', link: 'https://link.coupang.com/a/jkdGXvPSXk' }
      ]
    }
  }

};
