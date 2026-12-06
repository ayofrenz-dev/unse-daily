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
  kakaoChannelUrl: '',
  kakaoChannelName: '운세',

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
         emoji : 썸네일 그림 (그림 파일을 쓰려면 thumb 에 이미지 주소)
         tone  : 썸네일 색 — 'gold' | 'mint' | 'violet' | 'rose'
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
        badge: '운세', emoji: '📅', tone: 'gold',
        title: '2027 정미년, 내 띠가 가장 좋은 달은 언제일까?',
        source: '운세 데일리', time: '2시간 전',
        query: '2027 신년운세', link: ''
      },
      {
        badge: '생활', emoji: '💡', tone: 'mint',
        title: '환절기 면역력 지키는 하루 10분 습관 5가지',
        source: '생활 꿀팁', time: '4시간 전',
        query: '환절기 면역력 관리', link: ''
      },
      {
        badge: '이슈', emoji: '📈', tone: 'violet',
        title: '연말정산 미리보기, 지금 챙겨야 할 공제 3가지',
        source: '머니 브리핑', time: '6시간 전',
        query: '연말정산 공제', link: ''
      },
      {
        badge: '운세', emoji: '🍀', tone: 'rose',
        title: '행운의 색·숫자, 오늘의 기운을 채우는 법',
        source: '운세 데일리', time: '8시간 전',
        query: '행운의 색 행운의 숫자', link: ''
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
       비워 두면 그 상품 keyword 로 쿠팡 검색이 열립니다. */
  coupang: {
    enabled: true,
    partnersId: '',   // 쿠팡 파트너스 ID (참고용, 링크에 자동 반영되지는 않습니다)
    disclosure: '이 페이지는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.',

    /* 메인 화면 추천템 ------------------------------------ */
    main: {
      enabled: true,
      title: '오늘의 인기 개운 아이템',
      subtitle: '띠를 고르기 전에 먼저 챙기는 행운 아이템',
      allText: '쿠팡에서 확인하기',
      allUrl: '',
      items: [
        { emoji: '🕯️', name: '따뜻한 황금빛 무드등', desc: '방의 기운을 밝히는', price: '19,900원', keyword: '무드등 황금빛', link: '' },
        { emoji: '👛', name: '가죽 반지갑', desc: '재물의 흐름을 정리하는', price: '29,900원', keyword: '가죽 반지갑', link: '' },
        { emoji: '🌿', name: '스투키 미니 화분', desc: '새 기운을 들이는', price: '8,900원', keyword: '스투키 미니 화분', link: '' }
      ]
    },

    /* 결과 화면 오행별 추천템 ----------------------------- */
    items: {
      '수': [
        { emoji: '🥤', name: '보온보냉 스테인리스 텀블러 500ml', desc: '물의 기운을 담는 그릇. 하루 물 섭취를 챙기면 재물운이 따라옵니다.', price: '12,900원', keyword: '스테인리스 텀블러 500ml', link: '' },
        { emoji: '💧', name: '초음파 미니 가습기', desc: '건조한 방에 물기를 더해 기운을 맑게. 수(水)의 기본 개운템입니다.', price: '18,900원', keyword: '미니 가습기', link: '' },
        { emoji: '🫙', name: '유리 워터보틀 + 인퓨저 세트', desc: '물을 자주 마시는 습관이 그날의 판단을 맑게 만듭니다.', price: '14,900원', keyword: '유리 물병 인퓨저', link: '' }
      ],
      '목': [
        { emoji: '🪴', name: '스투키·산세베리아 미니 화분', desc: '목(木)의 생기를 방에 들이는 가장 쉬운 방법. 새 일을 시작할 때 좋습니다.', price: '8,900원', keyword: '스투키 미니 화분', link: '' },
        { emoji: '🌿', name: '우드 디퓨저 (편백·시더향)', desc: '나무 향으로 머리를 맑게. 결정이 막힐 때 기운을 틔워 줍니다.', price: '16,900원', keyword: '우드 디퓨저 편백', link: '' },
        { emoji: '🪵', name: '원목 트레이 소품', desc: '책상 위를 정리하면 흐름이 정리됩니다. 나무 소재가 목 기운을 보탭니다.', price: '11,900원', keyword: '원목 트레이', link: '' }
      ],
      '화': [
        { emoji: '🕯️', name: '무드등 (따뜻한 황금빛)', desc: '불의 기운으로 방의 온도를 올려 줍니다. 관계운이 필요한 날 좋습니다.', price: '19,900원', keyword: '무드등 황금빛', link: '' },
        { emoji: '🕯️', name: '소이 캔들 - 샌달우드', desc: '향 하나로 하루의 끝을 정리하세요. 화(火)의 기운을 더합니다.', price: '13,900원', keyword: '소이 캔들 샌달우드', link: '' },
        { emoji: '🔥', name: '온열 아이마스크', desc: '눈을 데우면 마음이 풀립니다. 피로가 쌓인 날의 개운템입니다.', price: '15,900원', keyword: '온열 아이마스크', link: '' }
      ],
      '토': [
        { emoji: '🍶', name: '도자기 머그컵 세트', desc: '토(土)의 기운은 중심을 잡아 줍니다. 아침 한 잔을 그릇에 담아 보세요.', price: '14,900원', keyword: '도자기 머그컵', link: '' },
        { emoji: '🪑', name: '메모리폼 방석', desc: '앉는 자리가 편해야 일이 길게 갑니다. 안정의 개운템입니다.', price: '17,900원', keyword: '메모리폼 방석', link: '' },
        { emoji: '🏺', name: '세라믹 미니 오브제', desc: '책상 한쪽에 두는 작은 흙의 기운. 마음이 급할 때 중심이 됩니다.', price: '12,900원', keyword: '세라믹 오브제', link: '' }
      ],
      '금': [
        { emoji: '👛', name: '가죽 반지갑', desc: '금(金)은 재물의 결을 다듬습니다. 새 지갑으로 돈의 흐름을 정리해 보세요.', price: '29,900원', keyword: '가죽 반지갑', link: '' },
        { emoji: '⌚', name: '메탈 손목시계', desc: '시간을 쥐는 사람이 기회를 쥡니다. 금속 소재가 금 기운을 보탭니다.', price: '39,000원', keyword: '메탈 손목시계', link: '' },
        { emoji: '🔑', name: '스테인리스 키링·행운 참', desc: '매일 만지는 열쇠고리에 행운을 달아 두세요. 작은 금속의 힘입니다.', price: '9,900원', keyword: '스테인리스 키링', link: '' }
      ]
    }
  }

};
