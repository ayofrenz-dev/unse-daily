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

  /* ---------------------------------------------------------
     오늘의 운세 — 문단 풀이용 문장 풀
     --------------------------------------------------------- */
  var DAY = {
    high: {
      morning: [
        '오전에는 일이 생각보다 빨리 풀립니다. 미뤄 둔 연락이나 결재를 열 시 전에 먼저 꺼내면 답도 그만큼 빨리 옵니다.',
        '아침에 잡은 우선순위가 하루 전체를 끌고 갑니다. 무거운 일 하나를 오전에 끝내 두면 오후가 가볍습니다.',
        '오전의 집중력이 좋은 날입니다. 판단이 필요한 일은 점심 전에 정리해 두세요.'
      ],
      afternoon: [
        '오후에는 사람을 만나는 자리가 힘을 실어 줍니다. 말을 아끼기보다 먼저 꺼내는 쪽이 유리합니다.',
        '점심 이후 흐름이 더 밝습니다. 미뤄 둔 제안이나 부탁은 두 시에서 네 시 사이가 좋습니다.',
        '오후에는 예상보다 반가운 소식이 들어올 수 있습니다. 확인을 미루지 마세요.'
      ],
      people: [
        '사람 사이에서는 내가 먼저 웃는 쪽이 이깁니다. 오늘 건넨 한마디가 다음 주의 관계를 바꿉니다.',
        '도움을 청해도 흠이 되지 않는 날입니다. 혼자 감당하지 말고 한 번 기대 보세요.',
        '오래 연락하지 못한 사람에게서 소식이 올 수 있습니다. 답장을 오늘 안에 보내면 일이 풀립니다.'
      ],
      money: [
        '돈은 들어오는 것보다 새는 곳을 막는 쪽이 오늘은 이득입니다. 구독과 자동결제를 한 번만 훑어보세요.',
        '큰 지출보다 작은 결제가 쌓이기 쉬운 날입니다. 장바구니는 하루만 묵혀 두세요.',
        '재물운이 받쳐 주는 날이지만 들뜬 김에 큰 결정을 겹치지는 마세요. 비교하고 사면 손해가 없습니다.'
      ],
      mind: [
        '기세가 좋은 날일수록 저녁에 한 번 쉬어 가세요. 그 여유가 내일까지 이어집니다.',
        '좋은 흐름은 나눌수록 오래갑니다. 고맙다는 말 한마디를 아끼지 마세요.',
        '오늘 결정한 일과 약속은 적어 두세요. 기록해 둔 사람이 다음에 그대로 씁니다.'
      ]
    },
    mid: {
      morning: [
        '오전은 무난합니다. 크게 벌이기보다 해야 할 일을 순서대로 처리하면 하루가 편안합니다.',
        '아침에 몸이 무겁다면 가장 쉬운 일부터 시작하세요. 손을 움직이면 흐름이 따라옵니다.',
        '오전에는 정보를 모으는 쪽이 좋습니다. 결정은 점심 이후로 미뤄도 늦지 않습니다.'
      ],
      afternoon: [
        '오후에 흐름이 조금 풀립니다. 오전에 막혔던 일을 다시 꺼내 보세요.',
        '점심 이후에는 속도보다 방향을 보세요. 급히 정한 일은 한 번 더 확인하는 편이 좋습니다.',
        '오후 두 시 이후 작은 성취가 하나 생깁니다. 그 하나로 하루를 마무리하면 충분합니다.'
      ],
      people: [
        '관계는 잔잔합니다. 오래된 인연에게 안부를 전하면 생각보다 큰 힘이 됩니다.',
        '말의 순서만 한 번 생각하고 꺼내면 오해가 없습니다.',
        '누군가의 부탁을 들어주되, 내 일정까지 내주지는 마세요.'
      ],
      money: [
        '수입과 지출이 비슷한 날입니다. 새는 돈을 막는 데만 집중하면 충분합니다.',
        '값을 묻고 비교하는 일이 오늘은 손해를 막아 줍니다. 급한 결제는 하루 미뤄 보세요.',
        '작은 이익이 눈에 들어오는 날입니다. 대신 크게 거는 것은 피하세요.'
      ],
      mind: [
        '조급해하지 않으면 충분히 좋은 하루입니다. 오늘 한 가지만 제대로 해 두세요.',
        '평소의 리듬을 지키는 것이 오늘의 정답입니다. 무리한 추가 일정은 넣지 마세요.',
        '잠들기 전에 오늘 고마웠던 일 하나를 적어 보세요. 내일의 기분이 달라집니다.'
      ]
    },
    low: {
      morning: [
        '오전에는 일이 조금 느리게 움직입니다. 서두르면 두 번 일하게 되니 순서를 먼저 적어 두세요.',
        '아침부터 변수가 생길 수 있습니다. 중요한 약속은 시간을 넉넉히 잡으세요.',
        '오전의 판단은 한 번 더 확인하세요. 확인 하나가 오후를 지켜 줍니다.'
      ],
      afternoon: [
        '오후에 흐름이 조금 가라앉습니다. 큰 결정은 내일로 미뤄도 늦지 않습니다.',
        '점심 이후에는 말이 길어지기 쉽습니다. 핵심만 남기고 마무리하세요.',
        '오후에는 예상 밖의 지출이나 일정 변경이 생길 수 있습니다. 여유를 남겨 두세요.'
      ],
      people: [
        '말 한마디로 오해가 생기기 쉬운 날입니다. 감정이 올라오면 대답을 미루세요.',
        '남의 일에 먼저 나서면 내 일이 밀립니다. 오늘은 내 몫부터 챙기세요.',
        '가까운 사람의 기분을 살피되, 모든 걸 떠안지는 마세요.'
      ],
      money: [
        '예상 밖 지출이 생기기 쉬운 날입니다. 큰 결제는 한 번 더 확인하세요.',
        '돈이 새는 자리는 대개 작은 습관입니다. 오늘은 자동결제만 점검해도 충분합니다.',
        '기분이 가라앉을 때 결제하지 마세요. 장바구니에만 담아 두면 대부분 지워집니다.'
      ],
      mind: [
        '오늘은 지키는 쪽이 이깁니다. 무리하지 않는 것이 가장 좋은 선택입니다.',
        '기분이 무거우면 일찍 쉬세요. 내일의 판단이 훨씬 정확해집니다.',
        '혼자 삭이지 말고 가까운 사람에게 짧게라도 말해 보세요.'
      ]
    }
  };

  /* 재물운·연애운·일/건강운 상세 풀이 */
  var CAT = {
    money: {
      high: [
        '재물의 흐름이 분명합니다. 들어오는 돈보다 새는 돈을 먼저 막으면 남는 것이 눈에 보입니다.',
        '정산과 협상에 유리한 날입니다. 미뤄 둔 정리 하나를 오늘 끝내면 다음 주가 가볍습니다.',
        '작은 이익이 크게 보이는 날입니다. 값을 비교하고 사면 만족도가 높습니다.'
      ],
      mid: [
        '수입과 지출이 비슷합니다. 오늘은 버는 일보다 지키는 일에 힘을 쓰세요.',
        '값을 묻고 비교하는 것만으로도 손해를 막을 수 있습니다. 급한 결제는 하루 미루세요.',
        '재물운은 잔잔합니다. 저축 비율을 조금만 올려도 한 달이 달라집니다.'
      ],
      low: [
        '예상 밖 지출이 생기기 쉬운 날입니다. 큰 결제는 한 번 더 확인하고 미루세요.',
        '돈이 새는 자리는 대개 작은 습관입니다. 자동결제와 구독을 오늘 점검하세요.',
        '기분에 기대어 결제하지 마세요. 장바구니에 담아 두면 대부분 지워집니다.'
      ]
    },
    love: {
      high: [
        '사람 사이의 온도가 올라가는 날입니다. 먼저 건네는 한마디가 분위기를 바꿉니다.',
        '표현을 아끼지 않아도 좋은 날입니다. 다만 상대의 속도는 한 번 살펴보세요.',
        '오래된 인연에서 반가운 소식이 올 수 있습니다. 답장을 미루지 마세요.'
      ],
      mid: [
        '관계는 잔잔합니다. 오래된 인연을 챙기면 마음이 편안해집니다.',
        '솔직함이 통하는 날입니다. 말의 순서만 한 번 생각하고 꺼내세요.',
        '가까운 사람의 안부를 묻는 것이 오늘의 가장 좋은 투자입니다.'
      ],
      low: [
        '말 한마디로 오해가 생기기 쉬운 날입니다. 감정이 올라오면 대답을 미루세요.',
        '상대의 기분을 살피되, 모든 걸 떠안지는 마세요.',
        '중요한 대화는 오늘 피하고 내일로 미루는 편이 좋습니다.'
      ]
    },
    work: {
      high: [
        '업무에서는 정리와 보고가 잘 먹히는 날입니다. 어려운 일부터 손에 잡으면 빨리 풀립니다.',
        '회의나 대화에서 내 의견이 받아들여지기 쉽습니다. 준비한 안을 먼저 꺼내세요.',
        '집중력이 올라가는 날입니다. 미뤄 둔 확인 업무를 처리하면 다음 주가 가벼워집니다.'
      ],
      mid: [
        '일은 평소대로 흘러갑니다. 새로운 시도보다 마무리에 힘을 쓰세요.',
        '속도보다 정확함이 필요한 날입니다. 보내기 전에 한 번만 더 확인하세요.',
        '몸이 보내는 신호를 무시하지 마세요. 짧은 스트레칭이 집중을 지켜 줍니다.'
      ],
      low: [
        '일이 조금 밀릴 수 있습니다. 우선순위를 하나만 남기고 나머지는 내일로 넘기세요.',
        '피곤한 상태의 결정은 대개 틀립니다. 중요한 판단은 하루 미루세요.',
        '몸을 아끼는 것이 오늘의 성과입니다. 짧게라도 쉬어 가세요.'
      ]
    }
  };

  /* 2027 상·하반기 흐름 */
  var HALF = {
    high: [
      '미뤄 둔 계획을 실제로 옮기기 좋으니 한 가지를 골라 밀고 나가세요.',
      '기회가 여러 번 지나갑니다. 하나를 붙잡아 끝까지 가면 다음 구간이 훨씬 편해집니다.',
      '사람이 따라오는 흐름입니다. 혼자 하려는 마음을 내려놓으면 결과가 커집니다.'
    ],
    mid: [
      '크게 벌이기보다 쌓아 두는 쪽이 남습니다.',
      '속도는 느리지만 방향은 맞습니다. 꾸준함 하나면 충분합니다.',
      '작은 일을 여러 번 처리하는 편이 유리합니다. 큰 결정은 서두르지 마세요.'
    ],
    low: [
      '무리한 확장보다 체력과 돈을 지키는 데 집중하세요.',
      '변수가 생기기 쉬운 때입니다. 중요한 계약은 조건을 한 번 더 확인하세요.',
      '쉬어 가도 손해가 아닙니다. 정비해 둔 것이 다음 구간에서 쓰입니다.'
    ]
  };

  /* 2027 분기별 조언 */
  var QUARTER = {
    high: [
      '분기 전체가 순조롭습니다. 새로 시작하는 일은 이 안에서 시작하세요.',
      '밀고 나가도 되는 구간입니다. 미뤄 둔 제안을 꺼내 보세요.',
      '성과가 눈에 보이는 시기입니다. 기록으로 남겨 두면 다음 협상에 쓰입니다.'
    ],
    mid: [
      '무난하게 흐르는 구간입니다. 하던 일을 끝내는 데 집중하세요.',
      '방향은 맞습니다. 속도를 조금 낮춰도 괜찮습니다.',
      '작은 정리와 점검이 필요한 시기입니다. 미뤄 둔 확인을 처리하세요.'
    ],
    low: [
      '조건을 확인하고 움직이는 게 좋은 구간입니다. 큰 결정은 미루세요.',
      '체력과 돈을 지키는 데 힘을 쓰세요. 확장은 다음으로 미뤄도 됩니다.',
      '변수가 생기기 쉬운 시기입니다. 약속은 여유 있게 잡으세요.'
    ]
  };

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

  /* 주소용 영문 이름 (#today-sheep, #2027-sheep, #match-sheep-horse, ?tti=양) */
  var SLUGS = ['rat', 'ox', 'tiger', 'rabbit', 'dragon', 'snake', 'horse', 'sheep', 'monkey', 'rooster', 'dog', 'pig'];

  /* ---------------------------------------------------------
     띠 궁합 — 지지(子丑寅…) 관계로 판정
     --------------------------------------------------------- */
  var YUKHAP = { 0: 1, 1: 0, 2: 11, 11: 2, 3: 10, 10: 3, 4: 9, 9: 4, 5: 8, 8: 5, 6: 7, 7: 6 };
  var SAMHAP = [[8, 0, 4], [11, 3, 7], [2, 6, 10], [5, 9, 1]];
  var WONJIN = { 0: 7, 7: 0, 1: 6, 6: 1, 2: 9, 9: 2, 3: 8, 8: 3, 4: 11, 11: 4, 5: 10, 10: 5 };
  var MATCH = {
    yukhap: { base: 92, label: '육합(六合)', title: '서로의 빈 곳을 채우는 짝',
      text: '두 띠는 짝을 이루어 하나가 되는 <b>육합</b>의 관계입니다. 한 사람이 부족한 부분을 다른 사람이 자연스럽게 메워 주기 때문에, 함께 있을수록 편안해지고 일도 수월하게 풀립니다.',
      love: '말하지 않아도 마음이 통하는 편이라 오래 갈수록 더 단단해집니다.',
      work: '역할을 나누면 손발이 척척 맞습니다. 동업·협업 궁합으로도 좋습니다.',
      good: ['함께 있으면 마음이 놓입니다', '서로의 약점을 덮어 줍니다', '오래 갈수록 깊어집니다'],
      care: '너무 편해서 고마움을 잊기 쉽습니다. 작은 표현을 아끼지 마세요.' },
    samhap: { base: 88, label: '삼합(三合)', title: '같은 방향을 보는 동료',
      text: '두 띠는 같은 기운으로 뭉치는 <b>삼합</b>의 관계입니다. 목표와 가치관이 비슷해 대화가 잘 통하고, 함께 무언가를 이뤄 낼 때 힘이 배로 커집니다.',
      love: '친구 같은 연인입니다. 함께 계획을 세울 때 가장 행복합니다.',
      work: '같은 목표를 향해 달릴 때 최고의 팀이 됩니다.',
      good: ['대화가 잘 통합니다', '목표를 함께 세우기 좋습니다', '서로를 응원하는 힘이 큽니다'],
      care: '둘 다 같은 쪽만 보다 놓치는 것이 생길 수 있습니다. 가끔은 반대 의견도 들어 보세요.' },
    same: { base: 76, label: '같은 띠', title: '거울을 보는 듯한 사이',
      text: '같은 띠끼리는 성격과 생활 리듬이 비슷해 처음부터 쉽게 친해집니다. 서로를 잘 이해하지만, 단점까지 닮아 있어 부딪힐 때는 둘 다 물러서지 않을 수 있습니다.',
      love: '공감은 최고, 다만 고집이 부딪히는 날엔 한 사람이 먼저 웃어 주세요.',
      work: '호흡은 잘 맞지만 같은 실수를 함께 할 수 있으니 확인 담당을 정하세요.',
      good: ['취향과 리듬이 비슷합니다', '설명하지 않아도 이해합니다', '함께하는 시간이 편합니다'],
      care: '비슷한 만큼 경쟁심이 생길 수 있습니다. 서로의 몫을 나눠 두면 좋습니다.' },
    normal: { base: 70, label: '평(平)', title: '노력할수록 좋아지는 사이',
      text: '두 띠는 특별히 끌어당기지도, 밀어내지도 않는 <b>무난한 관계</b>입니다. 처음엔 잔잔하지만, 함께 보내는 시간과 노력에 따라 얼마든지 좋은 궁합으로 자랄 수 있습니다.',
      love: '서로에게 관심을 표현할수록 온도가 올라갑니다.',
      work: '역할과 기한을 분명히 하면 무리 없이 잘 굴러갑니다.',
      good: ['큰 갈등이 적습니다', '서로의 영역을 존중합니다', '노력한 만큼 가까워집니다'],
      care: '무심함이 쌓이면 거리가 생깁니다. 정기적으로 함께하는 시간을 만드세요.' },
    wonjin: { base: 58, label: '원진(怨嗔)', title: '끌리지만 오해가 잦은 사이',
      text: '두 띠는 <b>원진</b>의 관계로, 서로 끌리면서도 사소한 일로 서운함이 쌓이기 쉽습니다. 나쁜 궁합이라기보다 <b>말하는 방식</b>이 달라 생기는 오해가 많은 사이입니다.',
      love: '서운한 건 그날 바로, 부드럽게 말하는 것이 이 궁합의 비결입니다.',
      work: '구두 약속보다 메시지로 정리해 두면 오해가 크게 줄어듭니다.',
      good: ['서로에게 묘하게 끌립니다', '다른 시각을 배울 수 있습니다', '오해만 풀면 깊어집니다'],
      care: '추측으로 판단하지 말고, 궁금하면 직접 물어보세요.' },
    chung: { base: 54, label: '충(沖)', title: '부딪히며 단단해지는 사이',
      text: '두 띠는 정반대 자리에서 마주 보는 <b>충</b>의 관계입니다. 성향이 달라 자주 부딪히지만, 그만큼 서로에게 자극이 되고 혼자서는 못 볼 것을 보게 해 줍니다.',
      love: '다름을 인정하는 순간 오히려 가장 역동적인 커플이 됩니다.',
      work: '서로 다른 강점을 나눠 맡으면 빈틈없는 팀이 됩니다.',
      good: ['서로에게 좋은 자극이 됩니다', '부족한 점을 정확히 짚어 줍니다', '함께 성장하는 사이입니다'],
      care: '같은 일을 같은 방식으로 하려 하면 부딪힙니다. 역할을 나누세요.' }
  };

  function matchType(a, b) {
    if (a === b) return 'same';
    if (YUKHAP[a] === b) return 'yukhap';
    for (var g = 0; g < SAMHAP.length; g++) {
      if (SAMHAP[g].indexOf(a) > -1 && SAMHAP[g].indexOf(b) > -1) return 'samhap';
    }
    if (Math.abs(a - b) === 6) return 'chung';
    if (WONJIN[a] === b) return 'wonjin';
    return 'normal';
  }

  function matchFortune(za, zb) {
    var type = matchType(za.i, zb.i);
    var M = MATCH[type];
    var lo = Math.min(za.i, zb.i), hi = Math.max(za.i, zb.i);
    var r = seeded(hash32('unse|match|' + lo + '|' + hi));
    var score = clamp(M.base + Math.round(r() * 6 - 3), 40, 98);
    return { a: za, b: zb, type: type, M: M, score: score };
  }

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
    /* ?date=2026-12-08 로 특정 날짜 보기 (카드뉴스 미리 만들기용) */
    var qd = (location.search.match(/[?&]date=(\d{4}-\d{2}-\d{2})/) || [])[1];
    if (qd) now = new Date(qd + 'T12:00:00+09:00');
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
      openLine: openLine, bodyLine: bodyLine, closeLine: closeLine, dominant: dominant,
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

  /* 상품·기사 썸네일 — 실제 사진(1:1 정사각)으로 표시하고, 사진이 없거나
     로드에 실패했을 때만 이모지로 조용히 대체합니다. */
  function thumbHTML(it, cls, extraClass) {
    var img = String(it.image || it.thumb || '').trim();
    var fb = it.emoji || '🎁';
    var base = cls + ' ph' + (extraClass ? ' ' + extraClass : '');
    if (!img) {
      return '<span class="' + base + ' is-fallback"><span class="ph-fb">' + fb + '</span></span>';
    }
    return '<span class="' + base + '">' +
      '<img src="' + escapeHtml(img) + '" alt="' + escapeHtml(it.name || it.title || '') + '"' +
      ' loading="lazy" decoding="async"' +
      ' onerror="this.parentNode.classList.add(\'is-fallback\');this.remove();">' +
      '<span class="ph-fb">' + fb + '</span></span>';
  }

  function shopHref(it) {
    var link = String((it && it.link) || '').trim();
    if (link) return link;
    return 'https://www.coupang.com/np/search?q=' + encodeURIComponent((it && (it.keyword || it.name)) || '개운 아이템');
  }

  /* 날짜·띠 기준으로 같은 문장이 계속 나오게 고르기 */
  function dayPick(key, arr) {
    if (!arr || !arr.length) return '';
    var r = seeded(hash32('unse|dayline|' + TODAY.key + '|' + key));
    return arr[Math.floor(r() * arr.length) % arr.length];
  }

  function totalLine(total) {
    if (total >= 80) return '총운 ' + total + '점, 열에 아홉은 내 편인 하루입니다.';
    if (total >= 62) return '총운 ' + total + '점, 무난하게 흐르는 하루입니다.';
    return '총운 ' + total + '점, 힘을 아껴야 하는 하루입니다.';
  }

  /*문맥 카드 — 쿠팡 파트너스 고단가 아이템 1개 */
  function pickCard(z, kind, caption) {
    var C = CFG.coupang || {};
    var P = (C.picks || {})[kind] || [];
    if (!C.enabled || !P.length) return '';
    var offs = { total: 0, money: 1, work: 2, love: 3 };
    var it = P[(z.i + (offs[kind] || 0)) % P.length];
    var card = '<a class="pick-card" href="' + escapeHtml(shopHref(it)) + '" target="_blank" rel="noopener sponsored">' +
        thumbHTML(it, 'pick-thumb') +
        '<span class="pick-body">' +
          '<strong>' + escapeHtml(it.name) + '</strong>' +
          (it.reason ? '<span class="pick-reason">' + escapeHtml(it.reason) + '</span>' : '') +
        '</span>' +
      '</a>';
    if (caption === false) return card;
    return '<div class="pick-wrap">' +
      '<p class="pick-label"><span>AD</span>' + escapeHtml(caption || '이어서 챙겨 보세요') + '</p>' + card + '</div>';
  }

  /* 여러 개운 아이템을 한 묶음으로 */
  function pickGroup(z, kinds, caption) {
    var cards = kinds.map(function (k) { return pickCard(z, k, false); }).join('');
    if (!cards) return '';
    return '<div class="pick-wrap pick-group">' +
      '<p class="pick-label"><span>AD</span>' + escapeHtml(caption) + '</p>' + cards + '</div>';
  }

  /* 본문 사이 뉴스·클릭형 카드 1개 */
  function newsInline(z, idx) {
    var N = CFG.news || {};
    if (N.enabled === false) return '';
    var list = N.inline || [];
    if (!list.length) return '';
    var it = list[(idx + z.i) % list.length];
    var href = String(it.link || '').trim()
      || ('https://search.naver.com/search.naver?where=news&query=' + encodeURIComponent(it.query || it.title || ''));
    return '<a class="news-inline" href="' + escapeHtml(href) + '" target="_blank" rel="noopener sponsored">' +
      thumbHTML(it, 'ni-thumb', 'tone-' + (it.tone || 'gold')) +
      '<span class="ni-ad">AD</span>' +
      '<span class="ni-body"><strong>' + escapeHtml(it.title) + '</strong></span>' +
      '<span class="ni-go">›</span></a>';
  }

  function adSlot(which) {
    /* 광고 자리는 모두 쿠팡 파트너스·뉴스 카드로 채웠습니다.
       애드센스/배너를 직접 넣은 경우에만 그 자리에 나옵니다. */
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
    return '';
  }

  // 신년운세 본문 사이사이에 넣는 작은 개운 아이템 (기존 카드의 약 50% 크기)
  function coupangMini(z, start, withNote) {
    var C = CFG.coupang || {};
    if (!C.enabled || !C.items) return '';
    var all = C.items[z.ohaeng] || [];
    if (!all.length) return '';
    var picks = [];
    for (var i = 0; i < Math.min(2, all.length); i++) picks.push(all[(start + i) % all.length]);
    return '<div class="shop-mini">' +
      '<div class="sm-head"><b>오늘의 개운 아이템</b><span>AD · 쿠팡 파트너스</span></div>' +
      '<div class="sm-list">' + picks.map(function (it) {
        return '<a class="sm-card" href="' + escapeHtml(shopHref(it)) + '" target="_blank" rel="noopener sponsored">' +
          thumbHTML(it, 'sm-thumb') +
          '<span class="sm-name">' + escapeHtml(it.name) + '</span></a>';
      }).join('') + '</div>' +
      (withNote && C.disclosure ? '<p class="sm-note">' + C.disclosure + '</p>' : '') +
      '</div>';
  }

  function coupangSection(z) {
    var C = CFG.coupang || {};
    if (!C.enabled || !C.items) return '';
    var list = C.items[z.ohaeng] || [];
    if (!list.length) return '';

    var cards = list.slice(0, 3).map(function (it) {
      return '<a class="shop-card" href="' + escapeHtml(shopHref(it)) + '" target="_blank" rel="noopener sponsored">' +
        thumbHTML(it, 'shop-thumb') +
        '<div class="shop-body">' +
          '<span class="shop-tag">쿠팡 파트너스</span>' +
          '<strong>' + escapeHtml(it.name) + '</strong>' +
          (it.reason ? '<span class="shop-reason">' + escapeHtml(it.reason) + '</span>' : '') +
          '<p>' + escapeHtml(it.desc) + '</p>' +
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
    var img = String(it.thumb || '').trim();
    var media = img
      ? '<img src="' + escapeHtml(img) + '" alt="" loading="lazy" decoding="async"' +
        ' onerror="this.parentNode.classList.add(\'is-fallback\');this.remove();">'
      : (it.emoji || '📰');
    return '<a class="news-card" href="' + escapeHtml(href) + '" target="_blank" rel="noopener sponsored">' +
      '<div class="news-thumb ' + tone + (img ? ' has-photo' : '') + '">' + media +
        (it.badge ? '<span class="news-badge">' + escapeHtml(it.badge) + '</span>' : '') +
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
        thumbHTML(it, 't-thumb') +
        '<span class="t-name">' + escapeHtml(it.name) + '</span>' +
        (it.reason ? '<span class="t-reason">' + escapeHtml(it.reason) + '</span>' : '') +
        '</a>';
    }).join('');

    return '<section class="mn-block shop-block">' +
      blockHead(M.title || '오늘의 인기 개운 아이템', M.subtitle || '', '쿠팡 파트너스') +
      '<div class="shop-grid">' + tiles + '</div>' +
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
    // 오늘의 이슈는 맨 위(운세보다 먼저), 인기 아이템은 띠 고르기 아래
    [['monetize-news', newsSection()], ['monetize', mainShopSection()]].forEach(function (p) {
      var holder = document.getElementById(p[0]);
      if (!holder) return;
      mountHTML(holder, p[1]);
      if (p[1]) pushAds(holder);
    });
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

  function actionsHTML(kind, top) {
    return '<div class="actions' + (top ? ' actions-top' : '') + '">' +
      '<button class="btn btn-outline" type="button" data-act="share" data-kind="' + kind + '">🔗 ' +
        (kind === 'today' ? '오늘의 운세 공유하기' : (kind === 'match' ? '궁합 결과 공유하기' : '2027 운세 공유하기')) + '</button>' +
      '<button class="btn btn-kakao" type="button" data-act="kakao">💬 카톡 \'' +
        (CFG.kakaoChannelName || '운세') + '\' 채널 소식 받기</button>' +
      (top ? '' : '<p class="actions-note">공유 버튼을 누르면 결과가 복사됩니다. 카톡에 붙여넣기만 하면 돼요.</p>') +
      '</div>';
  }

  function statHTML(label, value, cat, z) {
    var b = bandOf(value);
    return '<div class="stat">' +
      barHTML(label, value) +
      '<p class="stat-note">' + dayPick(cat + '|' + z.i, CAT[cat][b]) + '</p>' +
      '</div>';
  }

  function todayHTML(f) {
    var z = f.z;
    var D = DAY[f.band];
    var paras = [
      dayPick('open|' + z.i, OPEN[f.band]) + ' ' + totalLine(f.total),
      dayPick('am|' + z.i, D.morning) + ' ' + dayPick('pm|' + z.i, D.afternoon),
      dayPick('pp|' + z.i, D.people) + ' ' + dayPick('mn|' + z.i, D.money),
      dayPick('md|' + z.i, D.mind)
    ];

    return actionsHTML('today', true) +
      '<article class="card">' +
        '<div class="result-head">' +
          '<div class="zodiac-badge">' + z.emoji + '</div>' +
          '<div class="head-text">' +
            '<h2>' + z.name + '띠<span>오늘의 운세</span></h2>' +
            '<p class="date-line">' + TODAY.long + ' · 무료</p>' +
          '</div>' +
          ringHTML(f.total, '총운') +
        '</div>' +
        '<div class="chips">' + f.kws.map(function (k) { return '<span class="chip">#' + k + '</span>'; }).join('') + '</div>' +
        todayYearHTML(z, f.birth) +

        '<div class="prose">' + paras.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</div>' +
        pickGroup(z, ['total', 'money', 'work'], '오늘의 기운을 받쳐 줄 아이템') +

        '<p class="section-label">오늘의 점수</p>' +
        '<div class="bars">' + statHTML('재물운', f.money, 'money', z) + '</div>' +
        '<div class="bars">' + statHTML('연애운', f.love, 'love', z) + '</div>' +
        '<div class="bars">' + statHTML('일·건강운', f.work, 'work', z) + '</div>' +

        '<p class="section-label">오늘의 한 수</p>' +
        '<div class="moves">' +
          '<div class="move do"><span class="move-tag">할 것</span><p>' + f.doIt + '</p></div>' +
          '<div class="move dont"><span class="move-tag">피할 것</span><p>' + f.dontIt + '</p></div>' +
        '</div>' +
        newsInline(z, 0) +

        '<p class="section-label">행운의 열쇠</p>' +
        '<div class="lucky-row">' +
          '<div class="lucky-item"><span class="lucky-label">행운의 색</span><span class="lucky-value"><i class="swatch" style="background:' + f.color.hex + '"></i>' + f.color.name + '</span></div>' +
          '<div class="lucky-item"><span class="lucky-label">행운의 숫자</span><span class="lucky-value">' + f.num + '</span></div>' +
          '<div class="lucky-item"><span class="lucky-label">행운의 시간</span><span class="lucky-value">' + f.time + '</span></div>' +
        '</div>' +
        newsInline(z, 1) +
      '</article>' +
      coupangSection(z) +
      '<p class="section-label">다른 띠도 궁금하다면</p>' +
      '<p class="picker-hint" style="margin-top:-4px">위에서 띠를 다시 고르면 바로 바뀝니다. 같은 날 같은 띠는 항상 같은 결과가 나와요.</p>' +
      actionsHTML('today');
  }

  function avg(arr) {
    var s = 0;
    for (var i = 0; i < arr.length; i++) s += arr[i];
    return Math.round(s / arr.length);
  }

  function quarterHTML(f, z) {
    var names = ['1분기', '2분기', '3분기', '4분기'];
    var cells = [0, 1, 2, 3].map(function (i) {
      var score = avg(f.months.slice(i * 3, i * 3 + 3));
      var b = bandOf(score);
      var tag = b === 'high' ? '힘 실림' : (b === 'mid' ? '무난' : '숨 고르기');
      return '<div class="quarter is-' + b + '">' +
        '<div class="q-top"><b>' + names[i] + '</b><span>' + (i * 3 + 1) + '~' + (i * 3 + 3) + '월</span>' +
          '<em>' + tag + '</em><strong>' + score + '</strong></div>' +
        '<p>' + QUARTER[b][Math.min(i, QUARTER[b].length - 1)] + '</p></div>';
    }).join('');
    return '<div class="quarters">' + cells + '</div>';
  }

  function y2027HTML(f) {
    var z = f.z;
    var h1 = avg(f.months.slice(0, 6));
    var h2 = avg(f.months.slice(6, 12));
    var b1 = bandOf(h1), b2 = bandOf(h2);
    var word = { high: '힘이 실리는', mid: '잔잔한', low: '조금 버거운' };

    var paras = [
      z.summary + ' 총운 ' + f.total + '점, 12개월 흐름까지 짚어 보았습니다.',
      '<b>상반기(1~6월)</b>는 평균 ' + h1 + '점으로 ' + word[b1] + ' 구간입니다. ' +
        dayPick('h1|' + z.i, HALF[b1]) + ' 가장 좋은 달은 <b>' + (f.bestIdx + 1) + '월</b>입니다.',
      '<b>하반기(7~12월)</b>는 평균 ' + h2 + '점, ' + word[b2] + ' 흐름입니다. ' +
        dayPick('h2|' + z.i, HALF[b2]) + ' 상반기에 벌인 일을 여기서 마무리하면 남는 것이 많습니다.',
      '<b>귀인과 주의</b> — 도움은 멀리 있지 않고 가까운 사람에게서 옵니다. ' + z.hints[1] + ' ' + z.hints[3] +
        ' 특히 <b>' + (f.worstIdx + 1) + '월</b>은 큰 결정을 하루 미루는 편이 좋습니다. 조급해지지 않으면 2027년은 충분히 좋은 해입니다.'
    ];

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
    });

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

        yearDetailHTML(z, f.birthYear, f) +
        '<div class="prose">' + paras.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</div>' +
        pickCard(z, 'total', '2027년을 받쳐 줄 아이템') +

        '<p class="section-label">분기별 흐름</p>' +
        quarterHTML(f, z) +
        newsInline(z, 1) +
        coupangMini(z, 0) +

        '<p class="section-label">월별 흐름</p>' +
        '<div class="chart">' + chart + '</div>' +
        '<div class="months-legend">' +
          '<span><i class="lg-best"></i>가장 좋은 달</span>' +
          '<span><i class="lg-caution"></i>신중할 달</span>' +
        '</div>' +
        '<div class="year-oneline">가장 좋은 달은 <b>' + (f.bestIdx + 1) + '월</b>, 상대적으로 흐름이 약한 달은 <b>' +
          (f.worstIdx + 1) + '월</b>입니다. 중요한 일은 좋은 달에, 큰 결정은 약한 달을 피해 잡아 보세요.</div>' +

        '<p class="section-label">1월부터 12월까지</p>' +
        '<ul class="month-list">' + list.slice(0, 6).join('') + '</ul>' +
        coupangMini(z, 2, true) +
        '<ul class="month-list">' + list.slice(6).join('') + '</ul>' +

        '<div class="year-oneline" style="margin-top:16px">🔮 <b>2027년 한 마디</b><br>' + z.oneLine + '</div>' +
      '</article>' +
      actionsHTML('y2027');
  }

  /* ---------------------------------------------------------
     화면 조작
     --------------------------------------------------------- */
  function matchHTML(f) {
    var a = f.a, b = f.b, M = f.M;
    var paras = [
      a.name + '띠와 ' + b.name + '띠의 궁합은 <b>' + f.score + '점</b>입니다. ' + M.text,
      '<b>연애 궁합</b> — ' + M.love,
      '<b>일·친구 궁합</b> — ' + M.work
    ];
    return actionsHTML('match', true) +
      '<article class="card">' +
        '<div class="result-head">' +
          '<div class="zodiac-badge match-badge">' + a.emoji + '<i>💗</i>' + b.emoji + '</div>' +
          '<div class="head-text">' +
            '<h2>' + (f.ya ? String(f.ya).slice(2) + '년생 ' : '') + a.name + '띠 × ' + (f.yb ? String(f.yb).slice(2) + '년생 ' : '') + b.name + '띠</h2>' +
            '<p class="date-line">' + M.label + ' · ' + M.title + '</p>' +
          '</div>' +
          ringHTML(f.score, '궁합') +
        '</div>' +
        matchYearHTML(f) +
        '<div class="prose">' + paras.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</div>' +
        '<p class="section-label">잘 맞는 점</p>' +
        '<ul class="match-good">' + M.good.map(function (g) { return '<li>' + g + '</li>'; }).join('') + '</ul>' +
        '<p class="section-label">조심할 점</p>' +
        '<div class="year-oneline">' + M.care + '</div>' +
        pickCard(a, 'love', '두 사람을 위한 아이템') +
        ((CFG.coupang || {}).enabled ? '<p class="disclosure">' + escapeHtml((CFG.coupang || {}).disclosure || '') + '</p>' : '') +
        newsInline(a, 2) +
      '</article>' +
      actionsHTML('match');
  }

  /* ---------------------------------------------------------
     주소(해시) — 결과를 바로 여는 링크
     --------------------------------------------------------- */
  function zodiacByKey(key) {
    key = String(key || '').trim().toLowerCase();
    if (!key) return null;
    var idx = SLUGS.indexOf(key);
    if (idx > -1) return ZODIACS[idx];
    for (var k = 0; k < ZODIACS.length; k++) {
      if (ZODIACS[k].name === key || ZODIACS[k].name + '띠' === key) return ZODIACS[k];
    }
    return null;
  }

  function setHash(h) {
    try { history.replaceState(null, '', location.pathname + (h ? '#' + h : '')); } catch (e) {}
  }

  /* ---------------------------------------------------------
     방문 통계 (GA4) — config.js 의 analytics.ga4Id 를 넣으면 켜집니다
     --------------------------------------------------------- */
  function loadAnalytics() {
    var id = String(((CFG.analytics || {}).ga4Id) || '').trim();
    if (!id) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', id);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.appendChild(s);
  }

  function track(name, params) {
    if (typeof window.gtag === 'function') window.gtag('event', name, params || {});
  }

  function bindClickTracking() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a) return;
      var href = a.getAttribute('href') || '';
      var label = (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60);
      if (/coupang\.com/.test(href)) track('click_coupang', { link_url: href, link_text: label });
      else if (/newspic\.kr/.test(href)) track('click_news', { link_url: href, link_text: label });
    }, true);
  }

  var els = {
    gridToday: document.getElementById('zodiac-grid-today'),
    grid2027: document.getElementById('zodiac-grid-2027'),
    resToday: document.getElementById('today-result'),
    res2027: document.getElementById('y2027-result'),
    resMatch: document.getElementById('match-result'),
    gridMe: document.getElementById('zodiac-grid-me'),
    gridYou: document.getElementById('zodiac-grid-you'),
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

  function showToday(z, birth, noScroll) {
    var f = todayFortune(z);
    f.birth = birth || null;
    els.resToday.hidden = false;
    els.resToday.innerHTML = todayHTML(f);
    setActive(els.gridToday, z.i);
    animateBars(els.resToday);
    if (!noScroll) scrollToResult(els.resToday);
    bindResultActions(els.resToday, 'today', z, f);
    setHash('today-' + SLUGS[z.i]);
    track('view_fortune', { kind: 'today', zodiac: z.name });
  }

  function show2027(z, birthYear, noScroll, birth) {
    var f = y2027Fortune(z);
    f.birthYear = birthYear || '';
    f.birth = birth || null;
    els.res2027.hidden = false;
    els.res2027.innerHTML = y2027HTML(f);
    setActive(els.grid2027, z.i);
    if (!noScroll) scrollToResult(els.res2027);
    bindResultActions(els.res2027, 'y2027', z, f);
    setHash('2027-' + SLUGS[z.i]);
    track('view_fortune', { kind: 'y2027', zodiac: z.name });
  }

  var matchSel = { me: null, you: null, meYear: null, youYear: null };
  function showMatch(noScroll) {
    if (!matchSel.me || !matchSel.you) return;
    var f = matchFortune(matchSel.me, matchSel.you);
    f.ya = matchSel.meYear; f.yb = matchSel.youYear;
    f.ba = matchSel.meBirth; f.bb = matchSel.youBirth;
    els.resMatch.hidden = false;
    els.resMatch.innerHTML = matchHTML(f);
    if (!noScroll) scrollToResult(els.resMatch);
    bindResultActions(els.resMatch, 'match', matchSel.me, f);
    setHash('match-' + SLUGS[matchSel.me.i] + '-' + SLUGS[matchSel.you.i]);
    track('view_fortune', { kind: 'match', zodiac: matchSel.me.name + '-' + matchSel.you.name });
  }

  function pickMatch(which, z) {
    if (matchSel[which] !== z) { matchSel[which + 'Year'] = null; matchSel[which + 'Birth'] = null; }
    matchSel[which] = z;
    setActive(which === 'me' ? els.gridMe : els.gridYou, z.i);
    openStrip(which, z, matchSel[which + 'Birth'], true);
    showMatch(true);
  }

  function pickMatchYear(which, b) {
    matchSel[which + 'Year'] = b.y;
    matchSel[which + 'Birth'] = b;
    if (which === 'me' && !matchSel.you) {
      var top = els.gridYou.getBoundingClientRect().top + window.pageYOffset - 120;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      return;
    }
    showMatch();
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
    if (!u) u = location.origin + location.pathname;
    return u + (location.hash || '');
  }

  function shareTextMatch(f) {
    return '💞 ' + f.a.name + '띠 × ' + f.b.name + '띠 궁합 ' + f.score + '점\n' +
      f.M.label + ' · ' + f.M.title + '\n' +
      '연애: ' + f.M.love + '\n\n' +
      '우리 궁합도 무료로 보기 → ' + siteUrl();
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
    Array.prototype.forEach.call(root.querySelectorAll('[data-act="share"]'), function (shareBtn) {
      shareBtn.addEventListener('click', function () {
        var text = kind === 'today' ? shareTextToday(z, f) : (kind === 'match' ? shareTextMatch(f) : shareText2027(z, f));
        track('share', { kind: kind, zodiac: z.name });
        copyShare(text, '운세를 복사했어요. 카톡에 붙여넣기 하세요!');
      });
    });
    Array.prototype.forEach.call(root.querySelectorAll('[data-act="kakao"]'), function (kBtn) {
      kBtn.addEventListener('click', function () { track('click_kakao', { kind: kind }); openKakao(); });
    });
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
        ['today', 'y2027', 'match'].forEach(function (n) {
          var panel = document.getElementById('panel-' + n);
          if (panel) panel.hidden = name !== n;
        });
        if (!t._silent) window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  function openTab(name) {
    var t = document.querySelector('.tab[data-tab="' + name + '"]');
    if (!t) return;
    t._silent = true; t.click(); t._silent = false;
  }

  /* 주소로 바로 열기
     #newyear · #2027-sheep · #today-sheep · #match · #match-sheep-horse
     ?tti=양 (오늘의 운세) · ?tti=양&tab=2027 */
  function route() {
    var h = decodeURIComponent((location.hash || '').replace(/^#/, ''));
    var q = new URLSearchParams(location.search);
    var tti = q.get('tti');
    var m;
    if (tti && zodiacByKey(tti)) {
      var tab = q.get('tab');
      if (tab === '2027' || tab === 'newyear') { openTab('y2027'); openStrip('y2027', zodiacByKey(tti), null, false); show2027(zodiacByKey(tti), ''); }
      else showToday(zodiacByKey(tti));
      return;
    }
    if (h === 'newyear' || h === '2027') { openTab('y2027'); return; }
    if (h === 'match') { openTab('match'); return; }
    if ((m = h.match(/^(?:2027|newyear)-(.+)$/)) && zodiacByKey(m[1])) { openTab('y2027'); openStrip('y2027', zodiacByKey(m[1]), null, false); show2027(zodiacByKey(m[1]), ''); return; }
    if ((m = h.match(/^today-(.+)$/)) && zodiacByKey(m[1])) { showToday(zodiacByKey(m[1])); return; }
    if ((m = h.match(/^match-([a-z]+)(?:-([a-z]+))?$/)) && zodiacByKey(m[1])) {
      openTab('match');
      pickMatch('me', zodiacByKey(m[1]));
      if (m[2] && zodiacByKey(m[2])) pickMatch('you', zodiacByKey(m[2]));
    }
  }


  /* ---------------------------------------------------------
     출생년도 (띠별 연도 선택 · 간지 · 나이대 풀이)
     --------------------------------------------------------- */
  var STEMS = ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계'];
  var STEMS_H = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
  var BRANCHES = ['자', '축', '인', '묘', '진', '사', '오', '미', '신', '유', '술', '해'];
  var BRANCHES_H = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
  var STEM_COLOR = ['푸른', '푸른', '붉은', '붉은', '황금', '황금', '흰', '흰', '검은', '검은'];
  var STEM_EL = ['목', '목', '화', '화', '토', '토', '금', '금', '수', '수'];
  var EL_NATURE = {
    '목': '곧게 뻗는 나무 기운이라 시작하는 힘이 좋습니다',
    '화': '따뜻한 불 기운이라 사람을 끌어당깁니다',
    '토': '넉넉한 흙 기운이라 버티는 힘이 좋습니다',
    '금': '단단한 쇠 기운이라 결단이 빠릅니다',
    '수': '깊은 물 기운이라 생각이 깊고 유연합니다'
  };
  // 2027 정(丁) = 화(火) 와의 관계
  var EL_WITH_2027 = {
    '목': '나무가 불을 살리듯, 올해는 <b>내가 판을 키워 주는 해</b>입니다. 베푼 만큼 돌아오니 아끼지 마세요.',
    '화': '같은 불끼리 만나 <b>기세가 두 배</b>가 되는 해입니다. 다만 과열되기 쉬우니 속도 조절이 핵심입니다.',
    '토': '불이 흙을 데워 주듯, 올해는 <b>도움을 받는 해</b>입니다. 주변의 제안과 소개를 놓치지 마세요.',
    '금': '쇠가 불에 단련되듯, <b>압박 속에서 실력이 느는 해</b>입니다. 버티면 확실한 결과로 남습니다.',
    '수': '물이 불을 다스리듯, 올해는 <b>내가 주도권을 쥐는 해</b>입니다. 다만 너무 밀어붙이면 반발이 생겨요.'
  };
  var AGE_BANDS = [
    { max: 19, label: '10대', text: '공부 리듬을 만드는 해입니다. 시험·대회 같은 도전은 <b>{best}월</b>에 잘 풀리고, <b>{worst}월</b>에는 무리한 일정보다 휴식이 먼저입니다.' },
    { max: 29, label: '20대', text: '진로와 커리어가 모양을 잡는 해입니다. 취업·이직·자격증·독립 같은 큰 시작은 <b>{best}월</b> 전후로 잡고, <b>{worst}월</b>에는 카드값과 지출부터 점검하세요.' },
    { max: 39, label: '30대', text: '일과 가정, 두 축의 균형이 관건입니다. 승진·이직·내 집 마련 같은 결정은 <b>{best}월</b>에, <b>{worst}월</b>에는 계약서와 대출 조건을 한 번 더 보세요.' },
    { max: 49, label: '40대', text: '쌓아 온 경력이 값으로 매겨지는 해입니다. 협상·투자 검토는 <b>{best}월</b>이 좋고, <b>{worst}월</b>에는 과로를 줄이고 건강검진을 챙기세요.' },
    { max: 59, label: '50대', text: '인생 2막의 계획을 그리는 해입니다. 노후 자금·부업·새 배움은 <b>{best}월</b>에 시작하면 탄력이 붙고, <b>{worst}월</b>에는 보증과 큰 지출을 피하세요.' },
    { max: 69, label: '60대', text: '건강과 사람이 곧 재산인 해입니다. 여행·모임은 <b>{best}월</b>에 잡고, <b>{worst}월</b>에는 무리한 산행·과음을 피하고 정기검진을 챙기세요.' },
    { max: 999, label: '70대 이상', text: '편안함 속에 작은 즐거움을 늘리는 해입니다. 가족 행사는 <b>{best}월</b>에, <b>{worst}월</b>에는 환절기 건강과 낙상을 특히 조심하세요.' }
  ];

  function yearInfo(y) {
    var s = ((y - 4) % 10 + 10) % 10, b = ((y - 4) % 12 + 12) % 12;
    return {
      y: y, short: String(y).slice(2), z: ZODIACS[b],
      gz: STEMS[s] + BRANCHES[b], gzH: STEMS_H[s] + BRANCHES_H[b],
      color: STEM_COLOR[s], el: STEM_EL[s], age: 2027 - y
    };
  }

  function yearsOf(z) {
    var out = [];
    for (var y = 1924 + z.i; y <= 2026; y += 12) if (y >= 1935) out.push(y);
    return out;
  }

  function yearDetailHTML(z, y, f) {
    if (!y) return '';
    var I = yearInfo(y);
    var band = AGE_BANDS.filter(function (b) { return I.age <= b.max; })[0];
    var tip = band.text.replace('{best}', f.bestIdx + 1).replace('{worst}', f.worstIdx + 1);
    return '<div class="year-detail">' +
      '<div class="yd-top"><span class="yd-badge">' + I.short + '년생</span>' +
        '<b>' + (f.birth && f.birth.m ? birthLabel(f.birth) + ' · ' : y + '년 ') + I.gz + '(' + I.gzH + ')년 · ' + I.color + ' ' + z.name + '</b></div>' +
      '<p class="yd-age">2027년 생일이 지나면 <b>만 ' + I.age + '세</b> · ' + band.label + '</p>' +
      '<p><b>타고난 기운</b> — ' + I.color + ' ' + z.name + '띠는 ' + EL_NATURE[I.el] + '. ' + EL_WITH_2027[I.el] + '</p>' +
      '<p><b>' + band.label + ' ' + z.name + '띠의 2027년</b> — ' + tip + '</p>' +
    '</div>';
  }

  var EL_GEN = { '목': '화', '화': '토', '토': '금', '금': '수', '수': '목' };
  function elRelation(a, b) {
    if (a === b) return '같은 ' + a + ' 기운이라 생각하는 방식이 닮았습니다. 편하지만 고집이 부딪히면 둘 다 물러서지 않으니 양보 순서를 정해 두세요.';
    if (EL_GEN[a] === b || EL_GEN[b] === a) return '서로를 살려 주는 <b>상생</b> 관계입니다. 한쪽이 힘을 주면 다른 쪽이 커지는 구도라 함께할수록 좋아집니다.';
    return '서로를 다잡는 <b>상극</b> 관계입니다. 자극이 되지만 말투가 날카로워지기 쉬우니 칭찬을 먼저 건네세요.';
  }
  function ageGapText(g) {
    if (g === 0) return '<b>동갑</b>이라 같은 시대를 지나 와 말이 잘 통합니다. 다만 은근한 경쟁심은 내려놓는 게 좋아요.';
    if (g % 12 === 0) return '<b>' + g + '살 차이 띠동갑</b>입니다. 기질이 닮아 금방 편해지지만, 세대 차이는 대화로 맞춰 가세요.';
    if (g <= 3) return '<b>' + g + '살 차이</b>로 또래 감각이 비슷합니다. 친구 같은 편안함이 큰 장점이에요.';
    if (g <= 6) return '<b>' + g + '살 차이</b>로 서로 다른 경험이 빈틈을 채워 줍니다. 한쪽이 이끌고 한쪽이 받쳐 주는 균형이 좋아요.';
    if (g <= 11) return '<b>' + g + '살 차이</b>로 한쪽이 이끄는 구도가 자연스럽습니다. 존중의 표현을 자주 할수록 오래 갑니다.';
    return '<b>' + g + '살 차이</b>로 세대가 다른 만큼 서로 배울 게 많습니다. 가르치려 하기보다 물어보는 태도가 궁합을 살립니다.';
  }
  function matchYearHTML(f) {
    if (!f.ya && !f.yb) return '';
    var A = f.ya ? yearInfo(f.ya) : null, B = f.yb ? yearInfo(f.yb) : null;
    if (A) A.b = f.ba; if (B) B.b = f.bb;
    var line = function (I, z) {
      return I ? (I.b && I.b.m ? birthLabel(I.b).slice(2) + ' ' : I.short + '년생 ') + I.gz + '(' + I.gzH + ') · ' + I.color + ' ' + z.name : z.name + '띠 (연도 미선택)';
    };
    var body = '';
    if (A && B) {
      body = '<p><b>나이 궁합</b> — ' + ageGapText(Math.abs(f.ya - f.yb)) + '</p>' +
        '<p><b>타고난 기운</b> — ' + A.color + ' ' + f.a.name + '(' + A.el + ') × ' + B.color + ' ' + f.b.name + '(' + B.el + '): ' + elRelation(A.el, B.el) + '</p>';
    } else {
      body = '<p class="yd-age">' + (A ? '상대' : '내') + ' 출생연도도 고르면 <b>나이 궁합</b>과 <b>타고난 기운 궁합</b>까지 볼 수 있어요.</p>';
    }
    return '<div class="year-detail">' +
      '<div class="yd-top"><span class="yd-badge">연도 궁합</span><b>' + line(A, f.a) + '<br>× ' + line(B, f.b) + '</b></div>' +
      body + '</div>';
  }

  var AGE_TODAY = [
    ['공부는 짧게 여러 번 끊어 하면 집중이 오래 갑니다.', '친구와의 약속은 오늘 지키는 게 신뢰로 남습니다.'],
    ['연락 하나가 기회로 이어질 수 있는 날입니다. 미뤄 둔 답장을 보내세요.', '충동 결제는 하루만 장바구니에 두었다가 내일 결정하세요.'],
    ['일과 집안일의 우선순위를 아침에 세 줄로 적어 두면 훨씬 가볍습니다.', '오늘 정리한 서류 하나가 이번 달 돈을 아껴 줍니다.'],
    ['경험에서 나온 한마디가 주변에 큰 힘이 됩니다. 아끼지 마세요.', '어깨와 허리를 풀어 주는 10분 스트레칭이 오늘의 보약입니다.'],
    ['오래 연락 못 한 친구에게 안부를 전하면 좋은 소식이 돌아옵니다.', '큰돈이 드는 결정은 오늘 말고 한 번 더 알아본 뒤에 하세요.'],
    ['가벼운 산책이 기분과 운을 함께 올려 줍니다.', '가족과의 짧은 통화 한 통이 하루를 따뜻하게 만듭니다.'],
    ['따뜻한 차 한 잔과 함께 여유를 즐기면 좋은 날입니다.', '계단과 미끄러운 길만 조심하면 평온한 하루입니다.']
  ];

  function birthLabel(b) {
    return b.y + '년' + (b.m ? ' ' + b.m + '월' : '') + (b.m && b.d ? ' ' + b.d + '일' : '') + '생';
  }

  function todayYearHTML(z, b) {
    if (!b || !b.y) return '';
    var I = yearInfo(b.y);
    var age = new Date().getFullYear() - b.y;
    var bi = 0;
    while (bi < AGE_BANDS.length - 1 && age > AGE_BANDS[bi].max) bi++;
    return '<div class="year-detail">' +
      '<div class="yd-top"><span class="yd-badge">' + I.short + '년생</span>' +
        '<b>' + (b.m ? birthLabel(b) + ' · ' : b.y + '년 ') + I.gz + '(' + I.gzH + ')년 · ' + I.color + ' ' + z.name + '</b></div>' +
      '<p class="yd-age">올해 생일이 지나면 <b>만 ' + age + '세</b> · ' + AGE_BANDS[bi].label + '</p>' +
      '<p><b>타고난 기운</b> — ' + I.color + ' ' + z.name + '띠는 ' + EL_NATURE[I.el] + '.</p>' +
      '<p><b>' + AGE_BANDS[bi].label + ' ' + z.name + '띠 오늘의 한 마디</b> — ' + dayPick('age|' + z.i + '|' + bi, AGE_TODAY[bi]) + '</p>' +
      (function () {
        var r = seeded(hash32('unse|todayyear|' + TODAY.key + '|' + b.y));
        var star = 3 + Math.floor(r() * 3);
        var EL_LUCK = { '목': '초록색 · 동쪽', '화': '빨간색 · 남쪽', '토': '노란색 · 집 가까운 곳', '금': '흰색 · 서쪽', '수': '남색 · 북쪽' };
        return '<p><b>' + I.short + '년생 오늘의 기운</b> — <span class="yd-star">' +
          '★★★★★'.slice(0, star) + '<i>' + '★★★★★'.slice(star) + '</i></span> · 기운을 보태는 색·방향: ' + EL_LUCK[I.el] + '</p>';
      })() +
    '</div>';
  }

  /* 띠를 고르면 아래로 펼쳐지는 생년월일 선택 (년·월·일 휠) */
  var WH = 40; // 휠 한 칸 높이
  function wheelHTML(col, title, items) {
    return '<div class="ys-col"><p class="ys-col-h">' + title + '</p>' +
      '<div class="ys-wheel-wrap"><div class="ys-wheel" data-col="' + col + '">' +
      items.map(function (it, k) {
        return '<button class="ys-item" type="button" data-k="' + k + '" data-v="' + it.v + '">' + it.t + '</button>';
      }).join('') + '</div></div></div>';
  }
  function yearStripHTML(z) {
    var ys = yearsOf(z).map(function (y) {
      var I = yearInfo(y);
      return { v: y, t: '<b>' + y + '</b><small>' + I.short + '년생 · ' + I.gz + '</small>' };
    });
    var ms = [{ v: 0, t: '모름' }], ds = [{ v: 0, t: '모름' }];
    for (var m = 1; m <= 12; m++) ms.push({ v: m, t: m + '월' });
    for (var d = 1; d <= 31; d++) ds.push({ v: d, t: d + '일' });
    return '<div class="ys-head"><b>' + z.emoji + ' ' + z.name + '띠, 언제 태어나셨어요?</b>' +
        '<button class="ys-skip" type="button">건너뛰기 ↓</button></div>' +
      '<button class="ys-field" type="button" aria-expanded="true">' +
        '<span class="ys-val">연도를 골라 주세요 <small>(월·일은 선택)</small></span><i class="ys-caret">⌃</i></button>' +
      '<div class="ys-panel">' +
        '<div class="ys-cols">' +
          wheelHTML('y', '년(Year)', ys) + wheelHTML('m', '월(Month)', ms) + wheelHTML('d', '일(Day)', ds) +
        '</div>' +
        '<button class="ys-apply" type="button">적용</button>' +
      '</div>' +
      '<p class="ys-note"></p>';
  }

  var strips = {};
  function makeStrip(key, grid, onPick, onSkip) {
    if (!grid) return;
    var el = document.createElement('div');
    el.className = 'year-strip';
    el.hidden = true;
    grid.parentNode.insertBefore(el, grid.nextSibling);
    var st = strips[key] = { el: el, z: null, sel: { y: 0, m: 0, d: 0 } };

    function setPanel(open) {
      el.querySelector('.ys-panel').hidden = !open;
      el.querySelector('.ys-field').setAttribute('aria-expanded', open ? 'true' : 'false');
      el.classList.toggle('is-collapsed', !open);
      if (open) centerAll(false);
    }
    function mark(wheel, k) {
      Array.prototype.forEach.call(wheel.children, function (c, i) { c.classList.toggle('is-active', i === k); });
      st.sel[wheel.getAttribute('data-col')] = Number(wheel.children[k].getAttribute('data-v'));
    }
    function centerAll(smooth) {
      Array.prototype.forEach.call(el.querySelectorAll('.ys-wheel'), function (w) {
        var act = w.querySelector('.ys-item.is-active');
        var k = act ? Number(act.getAttribute('data-k')) : 0;
        w.scrollTo({ top: k * WH, behavior: smooth ? 'smooth' : 'auto' });
      });
    }
    st.setPanel = setPanel; st.mark = mark; st.centerAll = centerAll;

    el.addEventListener('click', function (e) {
      var item = e.target.closest('.ys-item');
      if (item) {
        var w = item.parentNode;
        var k = Number(item.getAttribute('data-k'));
        mark(w, k);
        w.scrollTo({ top: k * WH, behavior: 'smooth' });
        return;
      }
      if (e.target.closest('.ys-field')) { setPanel(el.querySelector('.ys-panel').hidden); return; }
      if (e.target.closest('.ys-apply')) {
        var b = { y: st.sel.y, m: st.sel.m, d: st.sel.m ? st.sel.d : 0 };
        if (b.m && b.d) b.d = Math.min(b.d, new Date(b.y, b.m, 0).getDate());
        el.querySelector('.ys-val').innerHTML = '<b>' + birthLabel(b) + '</b> · ' + yearInfo(b.y).gz + '년 ' + yearInfo(b.y).color + ' ' + st.z.name;
        var note = el.querySelector('.ys-note');
        if (b.m && (b.m === 1 || (b.m === 2 && b.d && b.d < 4))) {
          var pz = zodiacFromYear(b.y - 1);
          note.innerHTML = '💡 입춘(2월 4일경) 전 출생이라 정통 사주로는 <b>' + pz.name + '띠</b>에 가까워요. 위에서 ' + pz.name + '띠를 골라 함께 비교해 보세요.';
        } else if (b.m === 2 && !b.d) {
          note.innerHTML = '💡 2월 4일(입춘) 전 출생이면 앞 띠(' + zodiacFromYear(b.y - 1).name + '띠)로 보기도 해요.';
        } else note.innerHTML = '';
        setPanel(false);
        onPick(st.z, b);
        return;
      }
      if (e.target.closest('.ys-skip')) { setPanel(false); onSkip(); }
    });
    // 휠을 굴리면 가운데 칸이 선택됨
    el.addEventListener('scroll', function (e) {
      var w = e.target;
      if (!w.classList || !w.classList.contains('ys-wheel')) return;
      clearTimeout(w._t);
      w._t = setTimeout(function () {
        var k = Math.max(0, Math.min(w.children.length - 1, Math.round(w.scrollTop / WH)));
        mark(w, k);
      }, 90);
    }, true);
  }

  function openStrip(key, z, sel, scrollIntoView) {
    var st = strips[key];
    if (!st) return;
    if (typeof sel === 'number') sel = { y: sel, m: 0, d: 0 };
    st.z = z;
    st.el.innerHTML = yearStripHTML(z);
    st.el.hidden = false;
    st.el.classList.remove('is-open');
    void st.el.offsetWidth;
    st.el.classList.add('is-open');
    // 기본 선택: 고른 값, 없으면 1984년 근처
    var wy = st.el.querySelector('.ys-wheel[data-col="y"]');
    var target = sel && sel.y ? sel.y : 1984, bk = 0, bd = 1e9;
    Array.prototype.forEach.call(wy.children, function (c, k) {
      var dd = Math.abs(Number(c.getAttribute('data-v')) - target);
      if (dd < bd) { bd = dd; bk = k; }
    });
    st.mark(wy, bk);
    st.mark(st.el.querySelector('.ys-wheel[data-col="m"]'), sel && sel.m ? sel.m : 0);
    st.mark(st.el.querySelector('.ys-wheel[data-col="d"]'), sel && sel.d ? sel.d : 0);
    if (sel && sel.y) {
      st.el.querySelector('.ys-val').innerHTML = '<b>' + birthLabel(sel) + '</b> · ' + yearInfo(sel.y).gz + '년 ' + yearInfo(sel.y).color + ' ' + z.name;
      st.setPanel(false);
    } else {
      st.setPanel(true);
    }
    if (scrollIntoView) {
      var top = st.el.getBoundingClientRect().top + window.pageYOffset - 170;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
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
    openStrip('y2027', z, y, false);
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
      var zt = ZODIACS[Number(b.getAttribute('data-i'))];
      openStrip('today', zt, null, true);
      showToday(zt, null, true);
    });
    makeStrip('today', els.gridToday, function (z, b) { showToday(z, b); }, function () { scrollToResult(els.resToday); });

    els.grid2027.addEventListener('click', function (e) {
      var b = e.target.closest('.zodiac');
      if (!b) return;
      els.yearInput.value = '';
      els.yearHint.classList.remove('is-error');
      els.yearHint.textContent = '입춘(2월 4일경) 이전 출생은 전년 띠로 계산해 주세요. 음력 생일은 그 해 띠 기준입니다.';
      var z27 = ZODIACS[Number(b.getAttribute('data-i'))];
      openStrip('y2027', z27, null, true);
      show2027(z27, '', true);
    });

    makeStrip('y2027', els.grid2027, function (z, b) {
      els.yearInput.value = String(b.y);
      show2027(z, b.y, false, b);
    }, function () { scrollToResult(els.res2027); });

    if (els.gridMe && els.gridYou) {
      els.gridMe.innerHTML = zodiacButtons('me');
      els.gridYou.innerHTML = zodiacButtons('you');
      els.gridMe.addEventListener('click', function (e) {
        var b = e.target.closest('.zodiac');
        if (b) pickMatch('me', ZODIACS[Number(b.getAttribute('data-i'))]);
      });
      els.gridYou.addEventListener('click', function (e) {
        var b = e.target.closest('.zodiac');
        if (b) pickMatch('you', ZODIACS[Number(b.getAttribute('data-i'))]);
      });
      makeStrip('me', els.gridMe, function (z, b) { pickMatchYear('me', b); }, function () {
        if (matchSel.you) scrollToResult(els.resMatch);
        else window.scrollTo({ top: Math.max(0, els.gridYou.getBoundingClientRect().top + window.pageYOffset - 120), behavior: 'smooth' });
      });
      makeStrip('you', els.gridYou, function (z, b) { pickMatchYear('you', b); }, function () {
        if (matchSel.me) scrollToResult(els.resMatch);
      });
    }

    els.yearBtn.addEventListener('click', handleYear);
    els.yearInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); handleYear(); }
    });

    bindTabs();
    renderMonetize();
    loadAdsScript();
    loadAnalytics();
    bindClickTracking();
    route();
  }

  /* 카드뉴스 생성기(tools/cardnews.js)가 같은 운세를 쓰도록 공개 */
  window.UNSE_API = { ZODIACS: ZODIACS, SLUGS: SLUGS, TODAY: TODAY, todayFortune: todayFortune };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
