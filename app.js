/* =========================================================
   🔮 운세 — 오늘의 띠별 운세 / 2027 정미년 신년운세
   같은 날 같은 띠는 항상 같은 결과가 나옵니다. (날짜+띠 해시)
   ========================================================= */
(function () {
  'use strict';

  var CFG = window.UNSE_CONFIG || {};

  /* ---------------------------------------------------------
     12지신 데이터
     --------------------------------------------------------- */
  var ZODIACS = [
    { i: 0, name: '쥐', emoji: '🐭', branch: '자(子)', ohaeng: '수',
      years: '1948·1960·1972·1984·1996·2008', kw: ['정보력', '선택과 집중', '작은 금전운'], y2027: 78,
      summary: '2027년은 쥐띠에게 <b>고르는 해</b>입니다. 정보가 넘치지만 다 잡으려 하면 힘이 빠지니, 하나를 고르면 그 하나가 크게 열립니다. 상반기에 작은 돈이 들어오고 하반기에 사람이 붙습니다.',
      hints: ['먼저 계산하고 움직이면 손해가 없습니다.', '작은 정보 하나가 판을 바꿉니다.', '혼자보다 둘일 때 더 빠릅니다.', '버는 것보다 지키는 데 힘을 쓰세요.'],
      oneLine: '2027년은 벌이는 해가 아니라 고르는 해입니다. 하나를 골라 끝까지 가세요.' },

    { i: 1, name: '소', emoji: '🐮', branch: '축(丑)', ohaeng: '토',
      years: '1949·1961·1973·1985·1997·2009', kw: ['정비', '체력', '느린 상승'], y2027: 66,
      summary: '2027년 소띠는 속도를 내기보다 <b>체력을 정비하는 해</b>입니다. 미(未)와 부딪히는 해라 일이 자꾸 늦어지지만, 그 지연이 더 나은 조건을 만듭니다. 서두른 계약보다 한 번 더 확인한 약속이 남습니다.',
      hints: ['묵묵히 해온 일이 드러납니다.', '서두르면 두 번 일하게 됩니다.', '몸을 아끼는 것이 곧 재산입니다.', '말보다 결과로 보여 주세요.'],
      oneLine: '늦어지는 일이 오히려 조건을 좋게 만듭니다. 조급함만 내려놓으세요.' },

    { i: 2, name: '호랑이', emoji: '🐯', branch: '인(寅)', ohaeng: '목',
      years: '1950·1962·1974·1986·1998·2010', kw: ['확장', '이동', '새 판'], y2027: 72,
      summary: '2027년 호랑이띠는 <b>판을 넓히는 해</b>입니다. 익숙한 자리를 벗어날 때 운이 따라오니 이사·이직·새 프로젝트 같은 움직임이 좋습니다. 다만 봄에 힘을 너무 앞서 쓰면 여름에 지칩니다.',
      hints: ['나설 때와 물러설 때를 나눠 보세요.', '새로운 자리가 기회입니다.', '기세는 좋지만 마무리가 필요합니다.', '한 번 더 확인하고 결정하세요.'],
      oneLine: '옮겨야 열립니다. 다만 봄에 힘을 다 쓰지 마세요.' },

    { i: 3, name: '토끼', emoji: '🐰', branch: '묘(卯)', ohaeng: '목',
      years: '1951·1963·1975·1987·1999·2011', kw: ['인연', '삼합의 해', '부드러운 성취'], y2027: 88,
      summary: '돼지·양과 <b>삼합을 이루는 2027년</b>은 토끼띠의 해답니다. 사람을 통해 일이 풀리니 혼자 해내려는 마음을 내려놓으세요. 부드럽게 말할수록 더 큰 것을 얻는 해입니다.',
      hints: ['부드러운 말이 문을 엽니다.', '도움을 청하는 것이 약이 아닙니다.', '사람을 통해 답이 옵니다.', '혼자 삼키지 말고 꺼내 놓으세요.'],
      oneLine: '혼자 잘하는 해가 아니라, 함께 잘하는 해입니다.' },

    { i: 4, name: '용', emoji: '🐲', branch: '진(辰)', ohaeng: '토',
      years: '1952·1964·1976·1988·2000·2012', kw: ['기반', '자리·책임', '묵직한 상승'], y2027: 80,
      summary: '2027년 용띠는 화려함보다 <b>기반을 다지는 해</b>입니다. 자리나 책임이 하나 올라가지만 그만큼 무게도 늘어납니다. 여름 이후에 결정한 일이 오래갑니다.',
      hints: ['자신을 믿되 확인은 하세요.', '기반을 다지는 데 집중할 때입니다.', '욕심을 반만 내려놓으면 편합니다.', '결정은 서두르지 마세요.'],
      oneLine: '자리를 넓히되, 여름 이후의 결정을 남겨 두세요.' },

    { i: 5, name: '뱀', emoji: '🐍', branch: '사(巳)', ohaeng: '화',
      years: '1953·1965·1977·1989·2001·2013', kw: ['통찰', '정리', '조용한 성취'], y2027: 84,
      summary: '2027년 뱀띠는 <b>조용히 이기는 해</b>입니다. 남들이 벌일 때 정리하면 연말에 남는 것이 다릅니다. 사람에게 마음을 조금만 열어도 큰 도움이 옵니다.',
      hints: ['속내를 조금씩 드러내 보세요.', '조용히 정리하면 이깁니다.', '직감이 맞는 달, 다만 근거도 챙기세요.', '혼자 삭이지 마세요.'],
      oneLine: '말하지 않아도 아는 해, 다만 혼자 다 짊어지지는 마세요.' },

    { i: 6, name: '말', emoji: '🐴', branch: '오(午)', ohaeng: '화',
      years: '1954·1966·1978·1990·2002·2014', kw: ['도약', '육합의 해', '관계 확장'], y2027: 86,
      summary: '미(未)와 <b>육합을 이루는 2027년</b>은 말띠에게 힘이 실리는 해입니다. 미뤄 둔 계획을 실제로 옮기기 좋고 사람이 따라옵니다. 다만 흥에 겨워 지출이 커지지 않게 하세요.',
      hints: ['달리고 싶은 만큼 달리세요.', '중간 점검을 한 번 넣으세요.', '사람이 따라오는 달입니다.', '지출은 계획 안에서만.'],
      oneLine: '계획을 세웠다면 2027년에 실제로 옮기세요. 미루면 아깝습니다.' },

    { i: 7, name: '양', emoji: '🐑', branch: '미(未)', ohaeng: '토',
      years: '1955·1967·1979·1991·2003·2015', kw: ['본명의 해', '전환', '큰 물결'], y2027: 90,
      summary: '2027년은 양띠의 해, <b>정미년</b>입니다. 12년에 한 번 돌아오는 자기 해라 시작과 전환이 모두 강합니다. 크게 벌이되 확신 없는 곳에는 걸지 마세요.',
      hints: ['온화함이 사람을 모읍니다.', '차분히 쌓으면 남습니다.', '챙길 것은 확실히 챙기세요.', '확신 없는 곳에는 걸지 마세요.'],
      oneLine: '12년에 한 번 오는 해입니다. 크게 시작하고, 확인하며 가세요.' },

    { i: 8, name: '원숭이', emoji: '🐵', branch: '신(申)', ohaeng: '금',
      years: '1956·1968·1980·1992·2004·2016', kw: ['재치', '기회 포착', '단기 성과'], y2027: 74,
      summary: '2027년 원숭이띠는 <b>짧게 치고 빠지는 해</b>입니다. 큰 판보다 작은 기회 여러 개가 유리합니다. 말이 앞서지 않게만 조심하면 손해가 없습니다.',
      hints: ['재치가 빛나는 달입니다.', '작게 여러 번이 유리합니다.', '말이 앞서지 않게만 조심하세요.', '실행까지 가야 성과입니다.'],
      oneLine: '크게 한 번보다 작게 여러 번, 그게 2027년의 답입니다.' },

    { i: 9, name: '닭', emoji: '🐔', branch: '유(酉)', ohaeng: '금',
      years: '1957·1969·1981·1993·2005·2017', kw: ['정확', '관리', '숨은 실속'], y2027: 70,
      summary: '2027년 닭띠는 드러나지 않아도 <b>실속이 있는 해</b>입니다. 관리하고 정리하는 일에서 성과가 나고, 남이 알아주지 않아도 남는 것이 있습니다.',
      hints: ['정확함이 인정받습니다.', '디테일에서 성과가 납니다.', '지적은 한 번만, 부탁은 두 번.', '남는 것을 챙기세요.'],
      oneLine: '조용히 남는 것을 챙기는 해입니다. 남의 평가에 마음 쓰지 마세요.' },

    { i: 10, name: '개', emoji: '🐶', branch: '술(戌)', ohaeng: '토',
      years: '1958·1970·1982·1994·2006·2018', kw: ['의리', '사람', '안정'], y2027: 76,
      summary: '2027년 개띠는 <b>사람이 재산이 되는 해</b>입니다. 도와준 만큼 돌아오니 인연을 아끼지 마세요. 다만 남의 일까지 떠안으면 내 일이 밀립니다.',
      hints: ['사람을 챙기면 돌아옵니다.', '내 몫은 따로 챙기세요.', '성실함이 쌓이는 달입니다.', '남의 걱정까지 떠안지 마세요.'],
      oneLine: '베푼 만큼 돌아오는 해입니다. 다만 내 몫은 따로 챙기세요.' },

    { i: 11, name: '돼지', emoji: '🐷', branch: '해(亥)', ohaeng: '수',
      years: '1959·1971·1983·1995·2007·2019', kw: ['삼합의 해', '재물', '큰 복'], y2027: 89,
      summary: '2027년 돼지띠는 <b>삼합으로 복이 모이는 해</b>입니다. 특히 재물운이 좋아 저축과 투자의 균형을 잡기 좋습니다. 편안함에 기대지 말고 한 가지는 꾸준히 하세요.',
      hints: ['나눌수록 커지는 달입니다.', '먹고 쓰는 일에 절제를.', '몸을 아끼면 복이 옵니다.', '한 가지는 꾸준히 이어가세요.'],
      oneLine: '재물이 모이는 해입니다. 모으는 습관 하나만 2027년에 붙이세요.' }
  ];

  /* ---------------------------------------------------------
     오늘의 운세 문장 풀
     --------------------------------------------------------- */
  var OPEN = {
    high: [
      '기운이 위에서 아래로 막힘없이 흐르는 날입니다.',
      '오늘은 내 편이 되어 주는 하루입니다.',
      '미뤄 두었던 일이 뜻밖에 쉽게 풀리는 날입니다.',
      '바람이 등 뒤에서 불어 주는 날입니다.',
      '작은 결심이 큰 결과로 이어지기 좋은 날입니다.',
      '흐름이 유난히 매끄럽습니다.'
    ],
    mid: [
      '무난한 흐름 속에 작은 기회가 섞여 있는 날입니다.',
      '크게 오르지도, 크게 흔들리지도 않는 하루입니다.',
      '평소의 리듬을 지키는 것이 가장 좋은 날입니다.',
      '한 걸음씩 나아가면 충분한 날입니다.',
      '눈에 띄지 않아도 착실히 쌓이는 날입니다.',
      '속도보다 방향이 중요한 날입니다.'
    ],
    low: [
      '흐름이 조금 느린 날입니다. 서두를수록 꼬입니다.',
      '작은 변수가 생기기 쉬운 하루입니다.',
      '기대보다 결과가 늦게 오는 날입니다.',
      '마음이 조급해지기 쉬운 날입니다.',
      '평소보다 한 번 더 확인이 필요한 날입니다.',
      '오늘은 지키는 쪽이 이기는 날입니다.'
    ]
  };

  var BODY = {
    money: [
      '재물의 흐름이 분명하니, 들어오는 돈보다 새는 돈을 먼저 막으세요.',
      '돈과 관련된 판단이 평소보다 정확해집니다. 미뤄 둔 정산을 오늘 끝내기 좋습니다.',
      '작은 이익이 눈에 들어오는 날, 대신 크게 거는 것은 피하세요.',
      '경조사나 지출이 생겨도 감당할 수 있는 범위에서 정리됩니다.',
      '값을 묻고 비교하는 일이 오늘은 손해를 막아 줍니다.'
    ],
    love: [
      '사람 사이의 온도가 올라가는 날입니다. 먼저 건네는 한마디가 분위기를 바꿉니다.',
      '표현을 아끼지 않아도 좋은 날, 다만 상대의 속도를 살펴보세요.',
      '오래된 인연에서 반가운 소식이 올 수 있습니다.',
      '솔직함이 통하는 날입니다. 말의 순서만 한 번 생각하고 꺼내세요.',
      '가까운 사람의 안부를 묻는 것이 오늘의 가장 좋은 투자입니다.'
    ],
    work: [
      '업무에서는 정리와 보고가 잘 먹히는 날입니다.',
      '몸이 보내는 신호를 무시하지 마세요. 짧은 스트레칭이 하루를 바꿉니다.',
      '회의나 대화에서 내 의견이 받아들여지기 쉬운 날입니다.',
      '집중력이 올라가는 날, 어려운 일부터 손에 잡으세요.',
      '미뤄 둔 확인 업무를 처리하면 다음 주가 가벼워집니다.',
      '몸을 조금 움직이면 기분이 먼저 좋아지는 날입니다.'
    ]
  };

  var CLOSE = {
    high: [
      '오늘의 행운을 그냥 지나치지 마세요.',
      '이 기세를 내일로 넘겨 보세요.',
      '망설이던 그 한 걸음을 오늘 내디뎌 보세요.',
      '좋은 흐름은 나눌수록 커집니다.',
      '감사 인사 한마디가 복을 더합니다.'
    ],
    mid: [
      '조급해하지 않으면 충분히 좋은 하루입니다.',
      '작은 성취 하나로 하루를 마무리하면 좋습니다.',
      '오후에 흐름이 조금 풀립니다. 서두르지 마세요.',
      '오늘 한 가지만 제대로 해도 남는 날입니다.',
      '평소대로가 오늘의 정답입니다.'
    ],
    low: [
      '오늘은 무리하지 않는 것이 가장 좋은 선택입니다.',
      '중요한 결정은 하루만 미뤄도 늦지 않습니다.',
      '한 번 더 확인하면 절반은 피할 수 있는 날입니다.',
      '기분이 가라앉으면 일찍 쉬는 것이 이깁니다.',
      '말을 아끼고 손을 움직이면 조용히 지나갑니다.'
    ]
  };

  var KEYWORDS = [
    '정리', '먼저 연락', '작은 결심', '휴식', '기회 포착', '말조심',
    '재물 점검', '산책', '집중', '관계 회복', '새 시작', '확인 또 확인',
    '미루지 않기', '건강 챙기기', '저축', '대화', '이동', '선택',
    '칭찬', '손절', '회복', '집안일', '계획', '실행'
  ];

  var DO = [
    '아침에 오늘 할 일 세 가지만 적어 두기',
    '미뤄 둔 연락 하나 먼저 보내기',
    '책상 위 서류와 영수증 정리하기',
    '점심은 평소보다 천천히 먹기',
    '오후 3시 전에 가장 중요한 일 하나 끝내기',
    '이번 주 지출 내역 한 번 훑어보기',
    '햇빛 아래 15분 걷기',
    '고맙다는 말 한마디 아끼지 않기',
    '안 쓰는 물건 하나 버리거나 나눠 주기',
    '내일 쓸 준비물 미리 챙겨 두기',
    '오래 미룬 예약이나 결제 하나 정리하기',
    '새로 배운 것을 한 줄로 기록하기',
    '물 한 잔 마시고 창문 열어 환기하기',
    '저녁 약속은 한 곳만 남기기'
  ];

  var DONT = [
    '충동 구매 — 장바구니에만 담아 두기',
    '피곤한 상태로 중요한 결정 내리기',
    '말이 길어지기 — 핵심만 남기기',
    '남의 일에 먼저 나서 평가하기',
    '늦은 밤 기름진 야식',
    '갚아야 할 돈 미루기',
    '운전하다 짜증이 올라올 때 그냥 밀고 가기',
    '새 계약을 급하게 서두르기',
    '과음으로 내일을 망치는 일',
    '단체 대화방에 즉흥적으로 답하기',
    '남과 비교하며 스스로 깎아내리기',
    '확인 없이 넘겨짚기',
    '일정 사이에 무리한 이동 끼워 넣기',
    '기분 풀린 김에 큰 지출 결심하기'
  ];

  var COLORS = [
    { name: '골드', hex: '#e6c675' },
    { name: '아이보리', hex: '#f2ece0' },
    { name: '딥그린', hex: '#2f6b53' },
    { name: '네이비', hex: '#2b3a67' },
    { name: '버건디', hex: '#7b2d3a' },
    { name: '라벤더', hex: '#b8a6e0' },
    { name: '카키', hex: '#8f8a63' },
    { name: '스카이블루', hex: '#8ecae6' },
    { name: '코랄', hex: '#ef8354' },
    { name: '차콜', hex: '#5a5f68' }
  ];

  var TIMES = [
    '07:00~09:00', '09:00~11:00', '11:00~13:00', '13:00~15:00',
    '15:00~17:00', '17:00~19:00', '19:00~21:00', '21:00~23:00'
  ];

  var OH_KR = { '수': '물', '목': '나무', '화': '불', '토': '흙', '금': '쇠' };

  /* ---------------------------------------------------------
     2027 월별 테마
     --------------------------------------------------------- */
  var MONTHS = [
    { t: '문을 여는 달',
      high: '새해의 문이 활짝 열립니다. 미뤄 둔 제안을 먼저 꺼내세요.',
      mid: '시작이 조금 느립니다. 준비를 다지는 데 쓰세요.',
      low: '무리한 출발은 금물입니다. 계획을 다시 점검하세요.' },
    { t: '관계를 다지는 달',
      high: '사람을 통해 기회가 옵니다. 만남을 아끼지 마세요.',
      mid: '관계는 잔잔합니다. 오래된 인연을 챙기면 좋습니다.',
      low: '말 한마디로 오해가 생기기 쉬우니 서두르지 마세요.' },
    { t: '움직이는 달',
      high: '몸과 마음이 가벼워집니다. 새 시도를 시작하기 좋습니다.',
      mid: '움직임은 있지만 성과는 늦게 옵니다. 꾸준함이 답입니다.',
      low: '일정이 겹치기 쉽습니다. 우선순위를 하나만 남기세요.' },
    { t: '돈이 움직이는 달',
      high: '재물의 흐름이 살아납니다. 정산과 협상에 유리합니다.',
      mid: '수입과 지출이 비슷합니다. 새는 돈을 막는 데 집중하세요.',
      low: '예상 밖 지출이 생깁니다. 큰 결제는 한 번 더 확인하세요.' },
    { t: '실력이 드러나는 달',
      high: '쌓아 온 것이 인정받습니다. 나설 때입니다.',
      mid: '평가는 조금 늦습니다. 결과를 서두르지 마세요.',
      low: '억울한 평가가 있을 수 있습니다. 기록으로 남기세요.' },
    { t: '숨을 고르는 달',
      high: '잠시 멈춰도 손해가 없습니다. 정비가 곧 이득입니다.',
      mid: '속도보다 체력 관리가 필요한 달입니다.',
      low: '피로가 쌓입니다. 일정 하나는 비우는 것이 좋습니다.' },
    { t: '관계가 넓어지는 달',
      high: '새 인연이 힘이 됩니다. 소개와 모임이 기회입니다.',
      mid: '인연은 천천히 익습니다. 조급해하지 마세요.',
      low: '구설이 생기기 쉬우니 가벼운 말은 줄이세요.' },
    { t: '성과가 오르는 달',
      high: '노력이 눈에 보이는 결과로 돌아옵니다.',
      mid: '성과가 나뉘어 오지만 방향은 맞습니다.',
      low: '변수로 일정이 밀립니다. 여유를 두고 잡으세요.' },
    { t: '정리와 결실의 달',
      high: '마무리가 깔끔합니다. 끝내야 할 일을 끝내세요.',
      mid: '정리할 것이 많습니다. 하나씩만 처리하세요.',
      low: '마무리에서 실수가 생깁니다. 확인을 두 번 하세요.' },
    { t: '돈과 사람이 함께 오는 달',
      high: '재물과 인연이 함께 좋아집니다. 기회를 붙잡으세요.',
      mid: '무난하게 흘러갑니다. 저축 비율을 조금 올려 보세요.',
      low: '지출이 앞섭니다. 계획을 지키는 데 집중하세요.' },
    { t: '확신이 서는 달',
      high: '답이 분명해집니다. 결정을 미루지 마세요.',
      mid: '결정은 조금 미뤄도 됩니다. 정보를 더 모으세요.',
      low: '판단이 흔들립니다. 큰 결정은 다른 사람과 상의하세요.' },
    { t: '한 해를 닫는 달',
      high: '한 해를 좋게 마무리합니다. 감사 인사를 전하세요.',
      mid: '마무리가 무난합니다. 내년 계획을 세우기 좋습니다.',
      low: '연말 소비와 약속에 지치기 쉽습니다. 하나만 남기세요.' }
  ];

  /* ---------------------------------------------------------
     유틸
     --------------------------------------------------------- */
  function hash32(str) {
    var h = 2166136261 >>> 0;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function seeded(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s + 0x6D2B79F5) >>> 0;
      var t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function pick(arr, r) { return arr[Math.floor(r() * arr.length) % arr.length]; }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function bandOf(score) { return score >= 80 ? 'high' : (score >= 62 ? 'mid' : 'low'); }

  function kstToday() {
    var now = new Date();
    var p = {};
    new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(now).forEach(function (x) { if (x.type !== 'literal') p[x.type] = x.value; });

    var key = p.year + '-' + p.month + '-' + p.day;
    var longDate = new Intl.DateTimeFormat('ko-KR', {
      timeZone: 'Asia/Seoul', year: 'numeric', month: 'long', day: 'numeric', weekday: 'long'
    }).format(now);
    var md = new Intl.DateTimeFormat('ko-KR', {
      timeZone: 'Asia/Seoul', month: '2-digit', day: '2-digit'
    }).format(now);
    var wd = new Intl.DateTimeFormat('ko-KR', {
      timeZone: 'Asia/Seoul', weekday: 'short'
    }).format(now);

    return { key: key, long: longDate, chip: md + ' (' + wd + ')' };
  }

  var TODAY = kstToday();

  /* ---------------------------------------------------------
     오늘의 운세 계산
     --------------------------------------------------------- */
  function todayFortune(z) {
    var r = seeded(hash32('unse|today|' + TODAY.key + '|' + z.i));

    var money = 55 + Math.floor(r() * 43);
    var love = 55 + Math.floor(r() * 43);
    var work = 55 + Math.floor(r() * 43);
    var total = clamp(Math.round((money + love + work) / 3 + (r() * 8 - 4)), 50, 99);

    var band = bandOf(total);

    var dominant = 'work';
    if (money >= love && money >= work) dominant = 'money';
    else if (love >= money && love >= work) dominant = 'love';

    var openLine = pick(OPEN[band], r);
    var bodyLine = pick(BODY[dominant], r);
    var closeLine = pick(CLOSE[band], r);

    var kws = [];
    while (kws.length < 2) {
      var k = pick(KEYWORDS, r);
      if (kws.indexOf(k) === -1) kws.push(k);
    }

    var color = pick(COLORS, r);
    var num = 1 + Math.floor(r() * 9);
    var time = pick(TIMES, r);
    var doIt = pick(DO, r);
    var dontIt = pick(DONT, r);

    return {
      z: z, total: total, money: money, love: love, work: work, band: band,
      summary: openLine + ' ' + bodyLine + ' ' + closeLine,
      kws: kws, color: color, num: num, time: time, doIt: doIt, dontIt: dontIt
    };
  }

  /* ---------------------------------------------------------
     2027 신년운세 계산
     --------------------------------------------------------- */
  function y2027Fortune(z) {
    var r = seeded(hash32('unse|2027|' + z.i));
    var phase = r() * Math.PI * 2;
    var amp = 9 + r() * 11;
    var raw = [];
    for (var k = 0; k < 12; k++) {
      raw.push(Math.sin((k / 12) * Math.PI * 2 + phase) * amp + (r() * 13 - 6.5));
    }

    /* 해마다 편차가 보이도록 45~97 사이로 펼침 */
    var mn = Math.min.apply(null, raw);
    var mx = Math.max.apply(null, raw);
    var lo = Math.max(45, z.y2027 - 20);
    var hi = Math.min(97, z.y2027 + 12);
    if (hi - lo < 14) lo = Math.max(45, hi - 14);

    var months = raw.map(function (v) {
      return clamp(Math.round(lo + ((v - mn) / (mx - mn || 1)) * (hi - lo)), 45, 97);
    });
    var bestVal = Math.max.apply(null, months);
    var worstVal = Math.min.apply(null, months);
    var bestIdx = months.indexOf(bestVal);
    var worstIdx = months.indexOf(worstVal);

    var items = months.map(function (v, idx) {
      var b = bandOf(v);
      return {
        month: idx + 1,
        score: v,
        band: b,
        theme: MONTHS[idx].t,
        text: MONTHS[idx][b] + ' ' + z.hints[(idx + z.i) % 4],
        isBest: idx === bestIdx,
        isCaution: idx === worstIdx
      };
    });

    return { z: z, months: months, items: items, bestIdx: bestIdx, worstIdx: worstIdx, total: z.y2027 };
  }

  /* ---------------------------------------------------------
     광고 슬롯 / 쿠팡 카드
     --------------------------------------------------------- */
  function escapeHtml(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function shopHref(it) {
    var link = String((it && it.link) || '').trim();
    if (link) return link;
    return 'https://www.coupang.com/np/search?q=' + encodeURIComponent((it && (it.keyword || it.name)) || '개운 아이템');
  }

  function adSlot(which) {
    var A = CFG.adsense || {};
    var custom = which === 'mid' ? A.customMidHtml : A.customBottomHtml;

    if (custom && String(custom).trim()) {
      return '<div class="ad-slot ad-live"><span class="ad-label">AD</span>' + custom + '</div>';
    }
    if (A.enabled && A.client) {
      var slot = (A.slots && A.slots[which]) || '';
      return '<div class="ad-slot ad-live"><span class="ad-label">AD</span>' +
        '<ins class="adsbygoogle" style="display:block" data-ad-client="' + A.client + '"' +
        ' data-ad-slot="' + slot + '" data-ad-format="auto" data-full-width-responsive="true"></ins></div>';
    }
    return '<div class="ad-slot ad-preview"><span class="ad-label">AD</span>' +
      '<p>광고 영역 (미리보기)</p>' +
      '<span class="ad-note">config.js에 애드센스 코드나 배너 HTML을 넣으면 여기에 광고가 나옵니다</span></div>';
  }

  function coupangSection(z) {
    var C = CFG.coupang || {};
    if (!C.enabled || !C.items) return '';
    var list = C.items[z.ohaeng] || [];
    if (!list.length) return '';

    var cards = list.slice(0, 3).map(function (it) {
      return '<a class="shop-card" href="' + escapeHtml(shopHref(it)) + '" target="_blank" rel="noopener sponsored">' +
        '<div class="shop-thumb">' + (it.emoji || '🎁') + '</div>' +
        '<div class="shop-body">' +
          '<span class="shop-tag">쿠팡 파트너스</span>' +
          '<strong>' + escapeHtml(it.name) + '</strong>' +
          '<p>' + escapeHtml(it.desc) + '</p>' +
          '<div class="shop-foot"><span class="price">' + escapeHtml(it.price || '') + '</span>' +
          '<span class="btn-mini">쿠팡에서 확인하기</span></div>' +
        '</div></a>';
    }).join('');

    return '<section class="shop">' +
      '<div class="shop-head"><h3>오늘의 개운 아이템</h3>' +
      '<p>' + z.ohaeng + '(' + OH_KR[z.ohaeng] + ') 기운을 채우는 실용 아이템</p></div>' +
      '<div class="shop-list">' + cards + '</div>' +
      '<p class="disclosure">' + (C.disclosure || '') + '</p>' +
      '</section>';
  }

  /* ---------------------------------------------------------
     메인 수익화 영역 — 오늘의 이슈(뉴스·클릭형 광고)
     --------------------------------------------------------- */
  function blockHead(title, sub, chip) {
    return '<div class="mn-head">' +
      '<h3 class="mn-title">' + escapeHtml(title) + '</h3>' +
      (sub ? '<span class="mn-sub">' + escapeHtml(sub) + '</span>' : '') +
      (chip ? '<span class="mn-chip">' + escapeHtml(chip) + '</span>' : '') +
      '</div>';
  }

  function newsCardHTML(it) {
    var href = String(it.link || '').trim()
      || ('https://search.naver.com/search.naver?where=news&query=' + encodeURIComponent(it.query || it.title || ''));
    var tone = 'tone-' + (it.tone || 'gold');
    var thumb = String(it.thumb || '').trim()
      ? '<img src="' + escapeHtml(it.thumb) + '" alt="" loading="lazy">'
      : (it.emoji || '📰');
    return '<a class="news-card" href="' + escapeHtml(href) + '" target="_blank" rel="noopener sponsored">' +
      '<div class="news-thumb ' + tone + '">' + thumb +
        (it.badge ? '<span class="news-badge">' + escapeHtml(it.badge) + '</span>' : '') +
        '<span class="news-ad">AD</span>' +
      '</div>' +
      '<div class="news-body">' +
        '<strong class="news-title">' + escapeHtml(it.title) + '</strong>' +
        '<span class="news-meta"><span>' + escapeHtml(it.source || '') + '</span>' +
        '<span>' + escapeHtml(it.time || '') + '</span></span>' +
      '</div></a>';
  }

  function newsSection() {
    var N = CFG.news || {};
    if (N.enabled === false) return '';

    var items = (N.items || []).filter(function (it) { return it && it.title; });
    var nativeHtml = String(N.nativeHtml || '').trim();
    var body = '';

    if (nativeHtml) {
      body = '<div class="ad-slot ad-live mn-native"><span class="ad-label">AD</span>' + nativeHtml + '</div>';
    } else if (items.length) {
      body = '<div class="news-grid">' + items.slice(0, 4).map(newsCardHTML).join('') + '</div>';
    } else {
      return '';
    }

    return '<section class="mn-block news-block">' +
      blockHead(N.title || '오늘의 이슈', N.subtitle || '', N.adLabel || 'AD · 제휴') +
      body +
      '</section>';
  }

  /* ---------------------------------------------------------
     메인 수익화 영역 — 쿠팡 파트너스 인기 개운 아이템
     --------------------------------------------------------- */
  function mainShopSection() {
    var C = CFG.coupang || {};
    var M = C.main || {};
    if (!C.enabled || M.enabled === false) return '';

    var items = (M.items || []).filter(function (it) { return it && it.name; }).slice(0, 3);
    if (!items.length) return '';

    var tiles = items.map(function (it) {
      return '<a class="shop-tile" href="' + escapeHtml(shopHref(it)) + '" target="_blank" rel="noopener sponsored">' +
        '<span class="t-emoji">' + (it.emoji || '🎁') + '</span>' +
        '<span class="t-name">' + escapeHtml(it.name) + '</span>' +
        '<span class="t-price">' + escapeHtml(it.price || '') + '</span>' +
        '</a>';
    }).join('');

    var allHref = String(M.allUrl || '').trim() || shopHref(items[0]);

    return '<section class="mn-block shop-block">' +
      blockHead(M.title || '오늘의 인기 개운 아이템', M.subtitle || '', '쿠팡 파트너스') +
      '<div class="shop-grid">' + tiles + '</div>' +
      '<a class="shop-cta" href="' + escapeHtml(allHref) + '" target="_blank" rel="noopener sponsored">' +
        '🛒 ' + escapeHtml(M.allText || '쿠팡에서 확인하기') +
      '</a>' +
      '<p class="disclosure">' + escapeHtml(C.disclosure || '') + '</p>' +
      '</section>';
  }

  /* innerHTML로 넣은 <script>는 실행되지 않아서, 광고 스크립트는 다시 만들어 넣습니다. */
  function mountHTML(el, html) {
    el.innerHTML = html;
    Array.prototype.forEach.call(el.querySelectorAll('script'), function (old) {
      var s = document.createElement('script');
      Array.prototype.forEach.call(old.attributes, function (a) { s.setAttribute(a.name, a.value); });
      s.text = old.textContent || '';
      old.parentNode.replaceChild(s, old);
    });
  }

  function renderMonetize() {
    var holder = document.getElementById('monetize');
    if (!holder) return;
    var html = newsSection() + mainShopSection();
    mountHTML(holder, html);
    if (html) pushAds(holder);
  }

  /* ---------------------------------------------------------
     결과 화면 HTML
     --------------------------------------------------------- */
  function ringHTML(score, caption) {
    var R = 44;
    var C = 2 * Math.PI * R;
    var offset = C * (1 - score / 100);
    return '<div class="ring">' +
      '<svg viewBox="0 0 100 100" aria-hidden="true">' +
        '<circle class="ring-bg" cx="50" cy="50" r="' + R + '"></circle>' +
        '<circle class="ring-fg" cx="50" cy="50" r="' + R + '" ' +
          'stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + offset.toFixed(1) + '"></circle>' +
      '</svg>' +
      '<div class="ring-num"><strong>' + score + '</strong><span>' + caption + '</span></div>' +
      '</div>';
  }

  function barHTML(label, value) {
    return '<div class="bar-row' + (value < 62 ? ' is-low' : '') + '">' +
      '<span class="bar-label">' + label + '</span>' +
      '<div class="bar"><i data-w="' + value + '" style="width:0%"></i></div>' +
      '<span class="bar-val">' + value + '</span></div>';
  }

  function actionsHTML(kind) {
    return '<div class="actions">' +
      '<button class="btn btn-outline" type="button" data-act="share" data-kind="' + kind + '">🔗 ' +
        (kind === 'today' ? '오늘의 운세 공유하기' : '2027 운세 공유하기') + '</button>' +
      '<button class="btn btn-kakao" type="button" data-act="kakao">💬 카톡 \'' +
        (CFG.kakaoChannelName || '운세') + '\' 채널 소식 받기</button>' +
      '<p class="actions-note">공유 버튼을 누르면 결과가 복사됩니다. 카톡에 붙여넣기만 하면 돼요.</p>' +
      '</div>';
  }

  function todayHTML(f) {
    var z = f.z;
    return '<article class="card">' +
        '<div class="result-head">' +
          '<div class="zodiac-badge">' + z.emoji + '</div>' +
          '<div class="head-text">' +
            '<h2>' + z.name + '띠<span>오늘의 운세</span></h2>' +
            '<p class="date-line">' + TODAY.long + ' · 무료</p>' +
          '</div>' +
          ringHTML(f.total, '총운') +
        '</div>' +
        '<div class="chips">' + f.kws.map(function (k) { return '<span class="chip">#' + k + '</span>'; }).join('') + '</div>' +
        '<p class="summary">' + f.summary + '</p>' +

        '<p class="section-label">오늘의 점수</p>' +
        '<div class="bars">' +
          barHTML('재물운', f.money) +
          barHTML('연애운', f.love) +
          barHTML('일·건강운', f.work) +
        '</div>' +

        '<p class="section-label">오늘의 한 수</p>' +
        '<div class="moves">' +
          '<div class="move do"><span class="move-tag">할 것</span><p>' + f.doIt + '</p></div>' +
          '<div class="move dont"><span class="move-tag">피할 것</span><p>' + f.dontIt + '</p></div>' +
        '</div>' +

        '<p class="section-label">행운의 열쇠</p>' +
        '<div class="lucky-row">' +
          '<div class="lucky-item"><span class="lucky-label">행운의 색</span><span class="lucky-value"><i class="swatch" style="background:' + f.color.hex + '"></i>' + f.color.name + '</span></div>' +
          '<div class="lucky-item"><span class="lucky-label">행운의 숫자</span><span class="lucky-value">' + f.num + '</span></div>' +
          '<div class="lucky-item"><span class="lucky-label">행운의 시간</span><span class="lucky-value">' + f.time + '</span></div>' +
        '</div>' +
      '</article>' +
      adSlot('mid') +
      coupangSection(z) +
      '<p class="section-label">다른 띠도 궁금하다면</p>' +
      '<p class="picker-hint" style="margin-top:-4px">위에서 띠를 다시 고르면 바로 바뀝니다. 같은 날 같은 띠는 항상 같은 결과가 나와요.</p>' +
      actionsHTML('today') +
      adSlot('bottom');
  }

  function y2027HTML(f) {
    var z = f.z;
    var chart = f.items.map(function (it) {
      var cls = 'col' + (it.isBest ? ' is-best' : '') + (it.isCaution ? ' is-caution' : '');
      var h = clamp(Math.round((it.score - 40) * 1.55), 8, 96);
      return '<div class="' + cls + '"><i style="height:' + h + '%"></i><span>' + it.month + '</span></div>';
    }).join('');

    var list = f.items.map(function (it) {
      var cls = 'month-item' + (it.isBest ? ' is-best' : '') + (it.isCaution ? ' is-caution' : '');
      var tag = it.isBest ? '<span class="m-tag best">가장 좋은 달</span>'
        : (it.isCaution ? '<span class="m-tag caution">신중할 달</span>' : '');
      return '<li class="' + cls + '">' +
        '<div class="m-top"><b>' + it.month + '월</b>' +
        '<span style="font-size:11px;color:var(--muted-2)">' + it.theme + '</span>' + tag +
        '<span class="m-score">' + it.score + '</span></div>' +
        '<p>' + it.text + '</p></li>';
    }).join('');

    return '<article class="card">' +
        '<div class="result-head">' +
          '<div class="zodiac-badge">' + z.emoji + '</div>' +
          '<div class="head-text">' +
            '<h2>' + z.name + '띠<span>2027 정미년</span></h2>' +
            '<p class="date-line">' + (f.birthYear ? f.birthYear + '년생 · ' : '') + '붉은 양의 해</p>' +
          '</div>' +
          ringHTML(f.total, '총운') +
        '</div>' +
        '<div class="chips">' + z.kw.map(function (k) { return '<span class="chip">#' + k + '</span>'; }).join('') + '</div>' +
        '<p class="summary">' + z.summary + '</p>' +

        '<p class="section-label">월별 흐름</p>' +
        '<div class="chart">' + chart + '</div>' +
        '<div class="months-legend">' +
          '<span><i class="lg-best"></i>가장 좋은 달</span>' +
          '<span><i class="lg-caution"></i>신중할 달</span>' +
        '</div>' +
        '<div class="year-oneline">가장 좋은 달은 <b>' + (f.bestIdx + 1) + '월</b>, 상대적으로 흐름이 약한 달은 <b>' +
          (f.worstIdx + 1) + '월</b>입니다. 중요한 일은 좋은 달에, 큰 결정은 약한 달을 피해 잡아 보세요.</div>' +

        '<p class="section-label">1월부터 12월까지</p>' +
        '<ul class="month-list">' + list + '</ul>' +

        '<div class="year-oneline" style="margin-top:16px">🔮 <b>2027년 한 마디</b><br>' + z.oneLine + '</div>' +
      '</article>' +
      adSlot('mid') +
      coupangSection(z) +
      actionsHTML('y2027') +
      adSlot('bottom');
  }

  /* ---------------------------------------------------------
     화면 조작
     --------------------------------------------------------- */
  var els = {
    gridToday: document.getElementById('zodiac-grid-today'),
    grid2027: document.getElementById('zodiac-grid-2027'),
    resToday: document.getElementById('today-result'),
    res2027: document.getElementById('y2027-result'),
    chip: document.getElementById('today-chip'),
    heroDate: document.getElementById('hero-date'),
    yearInput: document.getElementById('birth-year'),
    yearBtn: document.getElementById('btn-year'),
    yearHint: document.getElementById('year-hint'),
    toast: document.getElementById('toast')
  };

  function zodiacButtons(which) {
    return ZODIACS.map(function (z) {
      return '<button class="zodiac" type="button" data-which="' + which + '" data-i="' + z.i + '" ' +
        'aria-label="' + z.name + '띠 운세 보기">' +
        '<span class="z-emoji">' + z.emoji + '</span><span class="z-name">' + z.name + '</span></button>';
    }).join('');
  }

  function setActive(grid, idx) {
    if (!grid) return;
    Array.prototype.forEach.call(grid.querySelectorAll('.zodiac'), function (b) {
      b.classList.toggle('is-active', Number(b.getAttribute('data-i')) === idx);
    });
  }

  function scrollToResult(el) {
    if (!el) return;
    var y = el.getBoundingClientRect().top + window.pageYOffset - 64;
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
  }

  function animateBars(root) {
    var bars = root.querySelectorAll('.bar > i');
    Array.prototype.forEach.call(bars, function (b, idx) {
      var w = b.getAttribute('data-w') + '%';
      setTimeout(function () { b.style.width = w; }, 80 + idx * 90);
    });
  }

  function showToday(z) {
    var f = todayFortune(z);
    els.resToday.hidden = false;
    els.resToday.innerHTML = todayHTML(f);
    setActive(els.gridToday, z.i);
    animateBars(els.resToday);
    scrollToResult(els.resToday);
    bindResultActions(els.resToday, 'today', z, f);
  }

  function show2027(z, birthYear) {
    var f = y2027Fortune(z);
    f.birthYear = birthYear || '';
    els.res2027.hidden = false;
    els.res2027.innerHTML = y2027HTML(f);
    setActive(els.grid2027, z.i);
    scrollToResult(els.res2027);
    bindResultActions(els.res2027, 'y2027', z, f);
  }

  /* ---------------------------------------------------------
     토스트 / 복사 / 공유
     --------------------------------------------------------- */
  var toastTimer = null;
  function toast(msg) {
    if (!els.toast) return;
    els.toast.textContent = msg;
    els.toast.hidden = false;
    requestAnimationFrame(function () { els.toast.classList.add('is-on'); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      els.toast.classList.remove('is-on');
      setTimeout(function () { els.toast.hidden = true; }, 240);
    }, 2600);
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.left = '0';
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, ta.value.length);
    try { document.execCommand('copy'); } catch (e) { /* 무시 */ }
    document.body.removeChild(ta);
  }

  function copyShare(text, okMsg) {
    var done = function () { toast(okMsg); };
    if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); });
    } else {
      fallbackCopy(text);
      done();
    }
  }

  function siteUrl() {
    var u = (CFG.siteUrl || '').trim();
    if (u) return u;
    return location.origin + location.pathname;
  }

  function shareTextToday(z, f) {
    return '🔮 ' + TODAY.long + ' ' + z.name + '띠 오늘의 운세\n' +
      '총운 ' + f.total + '점 · 재물 ' + f.money + ' · 연애 ' + f.love + ' · 일/건강 ' + f.work + '\n' +
      '행운의 색 ' + f.color.name + ' · 숫자 ' + f.num + ' · 시간 ' + f.time + '\n' +
      '할 것: ' + f.doIt + '\n' +
      '피할 것: ' + f.dontIt + '\n\n' +
      '무료로 내 운세 보기 → ' + siteUrl();
  }

  function shareText2027(z, f) {
    return '🔮 2027 정미년 ' + z.name + '띠 신년운세\n' +
      '총운 ' + f.total + '점 · 키워드 ' + z.kw.join(', ') + '\n' +
      '가장 좋은 달 ' + (f.bestIdx + 1) + '월 · 신중할 달 ' + (f.worstIdx + 1) + '월\n' +
      z.oneLine + '\n\n' +
      '무료로 내 신년운세 보기 → ' + siteUrl();
  }

  function bindResultActions(root, kind, z, f) {
    var shareBtn = root.querySelector('[data-act="share"]');
    if (shareBtn) {
      shareBtn.addEventListener('click', function () {
        var text = kind === 'today' ? shareTextToday(z, f) : shareText2027(z, f);
        copyShare(text, '운세를 복사했어요. 카톡에 붙여넣기 하세요!');
      });
    }
    var kBtn = root.querySelector('[data-act="kakao"]');
    if (kBtn) {
      kBtn.addEventListener('click', openKakao);
    }
    pushAds(root);
  }

  function openKakao() {
    var url = String(CFG.kakaoChannelUrl || '').trim();
    if (url) {
      window.open(url, '_blank', 'noopener');
      return;
    }
    toast('카카오톡 \'' + (CFG.kakaoChannelName || '운세') + '\' 채널을 준비 중이에요. 곧 연결됩니다!');
  }

  /* 애드센스 스크립트 (enabled 일 때만) */
  var adsScriptLoaded = false;
  function loadAdsScript() {
    var A = CFG.adsense || {};
    if (!A.enabled || !A.client || adsScriptLoaded) return;
    adsScriptLoaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(A.client);
    s.crossOrigin = 'anonymous';
    document.head.appendChild(s);
  }

  function pushAds(root) {
    var A = CFG.adsense || {};
    if (!A.enabled || !A.client) return;
    var ins = root.querySelectorAll('ins.adsbygoogle');
    Array.prototype.forEach.call(ins, function () {
      try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) { /* 무시 */ }
    });
  }

  /* ---------------------------------------------------------
     탭
     --------------------------------------------------------- */
  function bindTabs() {
    var tabs = document.querySelectorAll('.tab');
    Array.prototype.forEach.call(tabs, function (t) {
      t.addEventListener('click', function () {
        var name = t.getAttribute('data-tab');
        Array.prototype.forEach.call(tabs, function (x) {
          var on = x === t;
          x.classList.toggle('is-active', on);
          x.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        document.getElementById('panel-today').hidden = name !== 'today';
        document.getElementById('panel-y2027').hidden = name !== 'y2027';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  /* ---------------------------------------------------------
     출생년도
     --------------------------------------------------------- */
  function zodiacFromYear(y) {
    var idx = ((y - 4) % 12 + 12) % 12;
    return ZODIACS[idx];
  }

  function handleYear() {
    var raw = (els.yearInput.value || '').replace(/[^0-9]/g, '');
    if (!raw) {
      els.yearHint.textContent = '태어난 해 네 자리를 넣어 주세요. 예) 1983';
      els.yearHint.classList.add('is-error');
      els.yearInput.focus();
      return;
    }
    var y = parseInt(raw, 10);
    if (isNaN(y) || y < 1920 || y > 2026) {
      els.yearHint.textContent = '1920년 ~ 2026년 사이로 넣어 주세요.';
      els.yearHint.classList.add('is-error');
      els.yearInput.focus();
      return;
    }
    els.yearHint.classList.remove('is-error');
    els.yearHint.textContent = '입춘(2월 4일경) 이전 출생은 전년 띠로 계산해 주세요. 음력 생일은 그 해 띠 기준입니다.';
    var z = zodiacFromYear(y);
    els.yearInput.value = String(y);
    show2027(z, y);
  }

  /* ---------------------------------------------------------
     시작
     --------------------------------------------------------- */
  function injectGoldGradient() {
    var holder = document.createElement('div');
    holder.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    holder.innerHTML =
      '<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" aria-hidden="true">' +
      '<defs><linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="#f7e4ad"/><stop offset="55%" stop-color="#e6c675"/>' +
      '<stop offset="100%" stop-color="#a98b3f"/></linearGradient></defs></svg>';
    document.body.insertBefore(holder, document.body.firstChild);
  }

  function init() {
    injectGoldGradient();

    els.chip.textContent = TODAY.chip;
    els.heroDate.textContent = TODAY.long;

    els.gridToday.innerHTML = zodiacButtons('today');
    els.grid2027.innerHTML = zodiacButtons('y2027');

    els.gridToday.addEventListener('click', function (e) {
      var b = e.target.closest('.zodiac');
      if (!b) return;
      showToday(ZODIACS[Number(b.getAttribute('data-i'))]);
    });

    els.grid2027.addEventListener('click', function (e) {
      var b = e.target.closest('.zodiac');
      if (!b) return;
      els.yearInput.value = '';
      els.yearHint.classList.remove('is-error');
      els.yearHint.textContent = '입춘(2월 4일경) 이전 출생은 전년 띠로 계산해 주세요. 음력 생일은 그 해 띠 기준입니다.';
      show2027(ZODIACS[Number(b.getAttribute('data-i'))], '');
    });

    els.yearBtn.addEventListener('click', handleYear);
    els.yearInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); handleYear(); }
    });

    var fd = document.getElementById('footer-disclosure');
    if (fd && CFG.coupang && CFG.coupang.disclosure) fd.textContent = CFG.coupang.disclosure;

    bindTabs();
    renderMonetize();
    loadAdsScript();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
