const types = [
  {
    "image": "striker.webp",
    "name": "한 박자 빠른 공격수",
    "alt": "붉은 유니폼을 입고 공중에서 발리슛을 날리는 공격수",
    "description": "다들 공이 어디로 갈지 볼 때, 벌써 공이 떨어질 자리에 가 계시네요. 한 번 놓쳐도 다음 기회에 또 패스를 달라고 손을 드는 스트라이커예요.",
    "strength": "수비가 잠깐 고개를 돌릴 때 골문 앞으로 파고들어요. 내가 공을 못 받아도 따라온 수비 덕에 동료가 비죠.",
    "watch": "급하게 앞으로만 뛰면 공을 가진 동료가 고개를 들 때쯤 이미 너무 멀리 가 있어요.",
    "tip": "다음 경기엔 패스를 받으러 두 걸음 다가갔다가, 동료와 눈이 마주칠 때 방향을 바꿔 보세요. 그때가 수비 뒤로 달려갈 타이밍이에요."
  },
  {
    "image": "midfield.webp",
    "name": "빈틈을 잇는 미드필더",
    "alt": "중앙선에서 동료에게 방향을 가리키며 패스하는 미드필더",
    "description": "동료 두 명이 동시에 손을 들면 그 사이의 빈자리까지 눈에 들어오시죠? 꽉 막힌 경기에서 패스 한 번으로 모두가 뛸 길을 여는 중원 사령관이에요.",
    "strength": "적당히 속도를 늦춰 동료를 기다릴 줄 알아요. 오른쪽에 상대가 몰리면 왼쪽으로 단번에 공을 보내죠.",
    "watch": "더 좋은 길을 한 번 더 찾다가 바로 옆 동료가 잠깐 열어 둔 길을 놓칠 수 있어요.",
    "tip": "공이 오기 전에 어깨 너머를 한 번 보세요. 당장 줄 곳 한 군데와 급할 때 돌려줄 곳 한 군데만 정해 두면 첫 터치가 가벼워져요."
  },
  {
    "image": "defender.webp",
    "name": "한 수 앞선 수비수",
    "alt": "보랏빛 하늘 아래 몸을 낮춰 상대의 패스를 끊는 수비수",
    "description": "우리 팀이 골을 넣을 순간에도 ‘잠깐, 저쪽 한 명 남는데?’ 하는 생각이 드시죠. 위험한 장면 자체를 지워서 다시 보기엔 잘 안 잡히는 센터백이에요.",
    "strength": "상대가 공을 받기 전에 길목을 먼저 차지해요. 옆 동료가 과감하게 전진해도 뒤를 채워 주죠.",
    "watch": "빈 곳이 전부 내 몫처럼 느껴지면 정작 맡고 있던 선수가 슬며시 빠져나가요.",
    "tip": "옆 수비수와 경기 전에 ‘한 명이 나가면 한 명은 뒤로’만 맞춰 보세요. 먼저 나설 땐 ‘내가 갈게!’ 한마디도 잊지 마세요."
  },
  {
    "image": "keeper.webp",
    "name": "끝까지 읽는 골키퍼",
    "alt": "노란 유니폼을 입은 골키퍼가 골문 앞에서 몸을 날려 공을 잡는 모습",
    "description": "다들 슛에 숨을 삼키는 순간 오히려 차분해지는 편이군요. 공을 잡자마자 누가 먼저 달려가는지 살피는, 우리 팀 역습의 첫 번째 주자예요.",
    "strength": "경기장 전체를 보면서 동료가 못 보는 사람을 알려 줘요. 위기일수록 말이 짧고 정확해져요.",
    "watch": "실점 한 장면을 머릿속에서 계속 돌려 보다가 바로 다음 플레이를 놓칠 때가 있어요.",
    "tip": "골을 내준 뒤엔 골대 가운데에 서서 숨을 한 번 내쉬고, 동료 이름을 불러 보세요. ‘지수야, 오른쪽 한 명!’처럼 바로 할 일을 전해 보세요."
  }
];

const questions = [
  [
    "8강 선발 발표",
    "퇴근 후 사내 축구 대회 8강! 첫 선발로 나선 내가 제일 기대하는 순간은?",
    [
      "내 발을 떠난 공이 골망을 흔들 때",
      "내 패스 하나로 앞이 뻥 뚫릴 때",
      "상대 에이스가 내 앞에서 돌아설 때",
      "다들 골인 줄 알았던 슛을 쳐낼 때"
    ]
  ],
  [
    "전반 5분",
    "첫 출전인 동료가 긴장해서 공을 놓쳤어요. 내가 건넬 한마디는?",
    [
      "“다음엔 앞으로 툭 차 줘. 내가 뛸게!”",
      "“나랑 짧게 두 번만 주고받자.”",
      "“괜찮아. 네 뒤는 내가 볼게.”",
      "“고개 들어 봐. 여기선 다 잘 보여!”"
    ]
  ],
  [
    "전반 12분",
    "비가 살짝 내려 공이 잔디에서 빨라졌어요. 뭐부터 살필까요?",
    [
      "낮게 차면 골대 앞에서 얼마나 미끄러질지",
      "평소보다 패스에 힘을 얼마나 뺄지",
      "상대가 길게 찬 공이 어디까지 흐를지",
      "한 번 튄 공이 가슴까지 올라올지"
    ]
  ],
  [
    "전반 20분",
    "옆 팀에서 경기 영상을 찍어 준대요. 꼭 남기고 싶은 내 장면은?",
    [
      "수비 사이로 쏙 빠져나가는 첫 세 걸음",
      "뒤를 보지 않고도 딱 맞게 건넨 패스",
      "끝까지 쫓아가 발끝으로 걷어 낸 공",
      "온몸을 쭉 뻗어 손끝으로 바꾼 공의 방향"
    ]
  ],
  [
    "하프타임",
    "작전판에 자석이 다닥다닥 붙어 있어요. 하나만 움직인다면?",
    [
      "상대 골대 옆, 아무도 안 보는 쪽으로",
      "공을 받기 편한 삼각형의 꼭짓점으로",
      "우리 진영에 혼자 남은 상대 곁으로",
      "맨 뒤에서 양쪽이 다 보이는 중앙으로"
    ]
  ],
  [
    "후반 10분",
    "한 골 뒤지던 우리 팀이 동점을 만들었어요. 제일 먼저 누구에게 달려갈까요?",
    [
      "세 번 놓치고도 네 번째 슛을 넣은 동료",
      "수비 세 명 사이로 공을 찔러 준 동료",
      "역습을 끊고 공을 되찾아 온 동료",
      "직전에 일대일 위기를 막아 낸 동료"
    ]
  ],
  [
    "추가 시간",
    "마지막 코너킥을 얻자 벤치가 술렁여요. 머릿속에 떠오른 건?",
    [
      "사람들 뒤로 돌아 멀리 날아온 공을 노리자",
      "둘이 짧게 주고받아 슛 각도를 바꾸자",
      "상대가 걷어 내면 달려 나갈 선수부터 찾자",
      "다들 올라갔으니 뒤에서 위치를 불러 주자"
    ]
  ],
  [
    "경기 종료",
    "승부차기 끝에 4강 진출! 내일 회사 메신저에 어떤 말이 오면 기쁠까요?",
    [
      "“그 상황에 네가 차겠다고 해서 살았다.”",
      "“너랑 뛰니까 내가 갑자기 잘하는 줄!”",
      "“너 있는 쪽은 진짜 한 번을 못 뚫더라.”",
      "“마지막 키커가 찰 방향은 어떻게 알았어?”"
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
