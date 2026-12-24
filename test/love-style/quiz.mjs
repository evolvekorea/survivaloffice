const types = [
  {
    "image": "r0.webp",
    "name": "첫눈에 쓴 연애편지",
    "alt": "한강의 분홍 노을 아래 토끼에게 하트 편지를 건네는 여우",
    "description": "집에 돌아와서 ‘그때 말할걸’ 하고 싶지 않아요. 눈이 내리면 “눈 온다” 다음에 “너랑 봐서 더 좋다”가 따라붙죠. 좋아하는 마음에 꼭 그 사람만 아는 이유를 한 줄 덧붙여요.",
    "strength": "상대가 용기 내서 한 말에 답을 아끼지 않아요. ‘나만 들떴나?’ 하던 사람도 당신 곁에선 안심하고 웃어요.",
    "watch": "메시지를 보낸 뒤 답이 짧으면 내 말이 너무 무거웠나 싶어 급히 농담을 덧붙이곤 해요.",
    "tip": "오늘 좋았던 장면 하나만 골라 보내 보세요. “아까 내 쪽으로 우산을 기울여 줄 때 설렜어.” 그리고 다음 말은 상대에게 맡겨 봐요."
  },
  {
    "image": "r1.webp",
    "name": "두 손에 쥔 코코아",
    "alt": "눈 쌓인 매점 앞에서 여우와 토끼가 따뜻한 코코아 잔을 함께 감싸는 모습",
    "description": "코코아 주문을 앞두고 지난번에 들은 ‘난 단 게 조금만 들어가야 좋아’가 생각나요. 한참 지나 상대가 “그걸 기억했어?” 하고 놀랄 때, 그제야 오늘 데이트가 성공한 기분이에요.",
    "strength": "추워서 주머니로 들어가는 손을 금방 알아봐요. 함께 보낸 시간이 길어질수록 둘만의 작은 습관이 쌓여요.",
    "watch": "내가 원하는 건 말하지 않고 상대도 알아채 주길 기다리다 서운해질 때가 있어요.",
    "tip": "다음 주문은 부탁해 보세요. “나는 마시멜로 두 개 올린 게 좋아. 이번엔 네가 골라 줄래?” 상대에게도 챙겨 줄 기회를 주세요."
  },
  {
    "image": "r2.webp",
    "name": "빙판 위의 두 바퀴",
    "alt": "파란 겨울 하늘 아래 앞발을 맞잡고 스케이트를 타는 여우와 토끼",
    "description": "멋진 야경보다 둘 다 펭귄처럼 걸었던 첫 스케이트가 더 오래 남아요. 어설픈 순간도 나중에 둘만 알아듣는 농담이 되거든요. 당신에게 ‘같이 해 볼래?’는 꽤 진지한 고백이에요.",
    "strength": "계획이 어긋난 날에도 새로 해 볼 일을 찾아요. 잘해야 한다는 부담을 먼저 웃음으로 풀어 주죠.",
    "watch": "상대가 속상한 이야기를 꺼낼 때도 기분부터 바꿔 주고 싶어 서둘러 다음 장소를 찾곤 해요.",
    "tip": "무언가 제안하기 전에 “조금 더 얘기할까, 걸으면서 바람 쐴까?” 하고 물어보세요. 그날의 속도를 둘이 같이 정할 수 있어요."
  },
  {
    "image": "r3.webp",
    "name": "달빛 아래 한 담요",
    "alt": "보랏빛 강을 바라보며 한 담요를 나눠 덮은 벤치 위의 여우와 토끼",
    "description": "공연이 끝나고 다들 돌아갈 때가 오히려 기다려져요. 나란히 앉아 강물을 보다 보면 낮엔 못 했던 말이 툭 나오니까요. 말 사이에 긴 틈이 생겨도 편한 게 당신에겐 가장 큰 설렘이에요.",
    "strength": "한참 전 끊긴 이야기로 자연스럽게 돌아가요. 쉽게 말을 꺼내지 못하는 사람도 자기 속도대로 마음을 보여 줄 수 있어요.",
    "watch": "푹 빠져 듣느라 표정이 진지해지면 상대는 지루한 건지 눈치를 볼 수 있어요.",
    "tip": "헤어지기 전에 기억에 남은 말 한 가지를 돌려주세요. “네가 어릴 때 눈 오는 날마다 아빠랑 걸었다는 얘기, 참 좋았어.”"
  }
];

const questions = [
  [
    "약속 한 시간 전",
    "한강 데이트 날, 눈이 오기 시작해요. 제일 먼저 보낼 메시지는?",
    [
      "“오늘 너랑 첫눈 보나 봐. 벌써 설렌다.”",
      "“강바람 차대. 핫팩 두 개 챙겼어!”",
      "“우리 발자국으로 눈밭에 하트 그릴까?”",
      "“눈 소리 들으면서 천천히 걸어도 좋겠다.”"
    ]
  ],
  [
    "역 앞에서",
    "나를 발견하고 뛰어오다 머쓱하게 웃는 그 사람. 나는?",
    [
      "“나 보고 그렇게 반가웠어? 나도!”",
      "어깨에 쌓인 눈을 살살 털어 준다",
      "나도 두 팔을 벌리고 뛰어가는 시늉을 한다",
      "눈을 맞추고 웃으며 보폭을 맞춘다"
    ]
  ],
  [
    "붕어빵 한 봉지",
    "붕어빵이 딱 하나 남았어요. 내 마음이 가장 잘 드러나는 행동은?",
    [
      "“너 주려고 남겨 놨지.” 하고 건넨다",
      "바삭한 꼬리를 좋아하니까 그쪽을 떼어 준다",
      "반으로 갈라 팥이 더 많은 쪽이 소원 빌기!",
      "반씩 나눠 먹으며 아까 하다 만 얘기를 듣는다"
    ]
  ],
  [
    "공연 취소",
    "기다리던 야외 공연이 취소됐어요. 상대가 유독 아쉬워한다면?",
    [
      "“네가 이 노래 좋아한대서 나도 매일 들었어.”",
      "실내에서 볼 수 있는 다음 공연을 찾아본다",
      "이어폰을 한 쪽씩 나눠 끼고 둘만의 무대를 연다",
      "가장 듣고 싶었던 곡이 뭔지 물어본다"
    ]
  ],
  [
    "스케이트장 앞",
    "“나 사실 한 번도 안 타 봤어.” 이 말을 들은 나는?",
    [
      "“처음 같이 타는 사람이 나라서 좋다.”",
      "장갑 대여부터 가능한지 확인한다",
      "“그럼 펭귄 걸음으로 딱 한 바퀴만 어때?”",
      "“타 보고 싶어? 난 여기서 구경해도 좋아.”"
    ]
  ],
  [
    "벤치에 나란히",
    "“요즘 회사에서 좀 힘들어.” 내 입에서 먼저 나올 말은?",
    [
      "“그 와중에 만나러 와 줘서 고마워.”",
      "“오늘은 내가 집까지 데려다줄게.”",
      "“우리 저 강에다 대고 한 번 소리 질러 볼까?”",
      "“그랬구나. 오늘은 어떤 하루였어?”"
    ]
  ],
  [
    "집에 가는 길",
    "반대 방향 지하철을 타기 전, 5분이 남았어요. 나는?",
    [
      "오늘 제일 두근거렸던 순간을 털어놓는다",
      "돌아가는 길에 쓸 보조 배터리를 빌려준다",
      "둘이 똑같은 표정으로 기념사진을 찍는다",
      "한적한 의자에 앉아 어깨를 맞댄다"
    ]
  ],
  [
    "다음 날 아침",
    "어제 데이트를 떠올리며 받은 한마디. 가장 기분 좋은 말은?",
    [
      "“네가 좋다고 말해 준 순간이 자꾸 생각나.”",
      "“네가 챙겨 준 핫팩, 집에 갈 때까지 따뜻했어.”",
      "“어제 우리 걷는 거 생각나서 또 웃었어.”",
      "“어제는 이상하게 내 얘기가 술술 나오더라.”"
    ]
  ]
];

const $ = id => document.getElementById(id);
const picks = [];
let step = 0;
function show(id) {
 for (const panel of ['start','quiz','result']) $(panel).hidden = panel !== id;
}
function render() {
 show('quiz');
 $('step').textContent = String(step + 1) + ' / ' + questions.length;
 $('scene').textContent = questions[step][0];
 $('progress').value = step + 1;
 $('question').textContent = questions[step][1];
 $('back').disabled = step === 0;
 $('answers').replaceChildren(...Array.from({length:4}, (_, position) => {
   const type = (position + step) % 4;
   const button = document.createElement('button');
   button.textContent = questions[step][2][type];
   button.setAttribute('aria-pressed', String(picks[step] === type));
   button.addEventListener('click', () => {
     picks[step++] = type;
     if (step === questions.length) result();
     else render();
   });
   return button;
 }));
 if ($('quiz').getBoundingClientRect().top < 0) $('quiz').scrollIntoView({block:'start'});
 $('question').focus({preventScroll:true});
}
function result() {
 const counts = types.map((_, i) => picks.filter(p => p === i).length);
 const most = Math.max(...counts);
 // A tie goes to the most recent pick among the leaders.
 const winner = [...picks].reverse().find(i => counts[i] === most);
 const type = types[winner];
 $('portrait').src = type.image;
 $('portrait').alt = type.alt;
 $('result').dataset.type = winner;
 $('strength').textContent = type.strength;
 $('watch').textContent = type.watch;
 $('type').textContent = type.name;
 $('desc').textContent = type.description;
 $('tip').textContent = type.tip;
 $('share-status').textContent = '';
 $('share-text').hidden = true;
 show('result');
 $('result').scrollIntoView({block:'start'});
 $('type').focus({preventScroll:true});
}
$('begin').onclick = () => { step = 0; picks.length = 0; render(); };
$('back').onclick = () => { if (step > 0) { step--; render(); } };
$('restart').onclick = () => { show('start'); $('begin').focus(); };
