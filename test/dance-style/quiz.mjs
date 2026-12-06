const types = [
  {
    "image": "steps.webp",
    "name": "한 동작씩 익히는 연습파",
    "alt": "파란 운동복을 입은 사람이 나무 바닥의 표시를 보며 발동작을 연습하는 그림",
    "description": "처음 보는 춤도 ‘오른발이 먼저, 그다음 팔’처럼 나누면 금방 따라가요. 헷갈리던 부분이 어느 순간 음악에 자연스럽게 붙을 때 가장 기분이 좋아요.",
    "strength": "한 번에 다 되지 않아도 헷갈린 부분을 골라 다시 연습할 수 있어요. 친구에게도 어느 동작부터 보면 되는지 차근차근 알려줘요.",
    "watch": "동작이 맞는지 신경 쓰다 보면 곡 전체를 즐길 틈이 줄어들 수 있어요.",
    "tip": "오늘은 어려운 동작 두 개를 골라 음악 없이 천천히 이어 보세요. 마지막에는 중간에 틀려도 곡 한 구절을 멈추지 말고 끝까지 움직여보세요."
  },
  {
    "image": "free.webp",
    "name": "박자에 답하는 즉흥파",
    "alt": "주황색 옷을 입은 사람이 빛이 들어오는 연습실에서 팔을 들어 자유롭게 움직이는 그림",
    "description": "노래를 틀어두면 예상 못 한 소리가 나올 때 몸이 먼저 반응해요. 같은 구간도 어제는 발이, 오늘은 어깨가 움직이는 게 재미있어요.",
    "strength": "동작이 잠깐 꼬여도 멈추지 않고, 그 순간에 떠오른 움직임으로 흐름을 이어가요.",
    "watch": "좋았던 동작을 나중에 다시 해보려면 어느 소리에서 나왔는지 기억이 안 날 수 있어요.",
    "tip": "좋아하는 곡의 짧은 구간을 한 번은 자유롭게 춰보세요. 두 번째에는 마음에 들었던 동작 하나만 같은 박자에 넣고 그 앞뒤를 바꿔보세요."
  },
  {
    "image": "together.webp",
    "name": "옆 사람과 맞추는 호흡파",
    "alt": "초록색 계열 옷을 입은 사람들이 연습실에서 서로를 보며 팔을 뻗는 그림",
    "description": "혼자 할 때는 대충 넘어가던 동작도 다 같이 같은 박자에 멈추면 갑자기 재미있어져요. 옆 사람의 시선이나 발소리만으로도 언제 다음 동작이 나올지 짐작하는 편이에요.",
    "strength": "일행이 잘 안 맞을 때 누가 틀렸는지보다 함께 시작할 신호가 있었는지부터 살펴요.",
    "watch": "모두에게 맞추다 보면 내가 가장 잘할 수 있는 움직임을 남 앞에서 보여주기 어려울 때가 있어요.",
    "tip": "다 함께 맞춰볼 때 시작 신호를 하나만 정해보세요. 중간에 각자 한 동작씩 제안하고 함께 따라 해보면 누구의 움직임도 묻히지 않아요."
  },
  {
    "image": "express.webp",
    "name": "움직임으로 말하는 표현파",
    "alt": "보랏빛 조명이 켜진 무대에서 분홍 옷을 입은 사람이 긴 천을 펼쳐 춤추는 그림",
    "description": "같은 손짓도 손을 뻗는 속도에 따라 인사가 되거나 작별이 될 수 있다고 느껴요. 어떤 동작을 할지보다 그 장면이 어떤 느낌으로 남았으면 좋을지 먼저 생각해요.",
    "strength": "말로 설명하기 애매한 기분을 속도, 시선, 멈춤 같은 작은 변화로 보여줘요.",
    "watch": "분위기를 살리다 보면 함께 추는 사람이 다음 동작을 알아보기 어렵거나 같은 흐름을 반복하기 어려울 수 있어요.",
    "tip": "같은 손짓을 ‘반갑다’와 ‘망설인다’ 두 가지 기분으로 해보세요. 시선이 가는 곳이나 멈추는 순간 하나만 바꿔도 어떻게 달라지는지 보여요."
  }
];

const questions = [
  [
    "첫 연습실",
    "친구가 같이 춤을 배워보자고 한다. 뭘 하면 시작하기 편할까?",
    [
      "선생님이 발을 디디는 순서부터 보여준다.",
      "먼저 곡을 들으며 각자 가볍게 몸을 움직인다.",
      "둘이 나란히 서서 신호에 맞춰 첫발을 뗀다.",
      "오늘 춤이 어떤 기분을 담고 있는지 들어본다."
    ]
  ],
  [
    "까다로운 구간",
    "음악이 빨라지자 배운 동작이 헷갈렸다. 어떻게 이어갈까?",
    [
      "헷갈린 앞뒤 동작만 떼어서 느린 속도로 해본다.",
      "떠오른 다른 동작으로 이어가다가 다음 박자에 돌아온다.",
      "옆 사람이 다시 박자를 잡는 순간에 같이 들어간다.",
      "표현하고 싶은 느낌이 이어지도록 동작 크기를 조절한다."
    ]
  ],
  [
    "음악만 들리는 시간",
    "안무 없이 후렴이 한 번 나온다. 무엇부터 할까?",
    [
      "방금 배운 손동작을 박자에 맞춰 다시 해본다.",
      "가장 먼저 들린 악기 소리에 맞춰 즉석에서 움직인다.",
      "친구와 마주 보고 한 번씩 같은 동작을 주고받는다.",
      "노래가 가장 고조되는 곳까지 움직임을 조금씩 키운다."
    ]
  ],
  [
    "연습 영상",
    "친구가 찍어준 영상에서 어느 부분을 다시 보고 싶을까?",
    [
      "발의 방향이 생각한 대로 갔는지.",
      "계획하지 않았는데 재미있게 움직인 장면이 있는지.",
      "여럿이 동시에 멈출 때 박자가 맞았는지.",
      "움직임만 보고도 장면의 분위기가 느껴지는지."
    ]
  ],
  [
    "천 한 장",
    "연습실에 가벼운 천이 있다. 춤에 써본다면?",
    [
      "팔을 올리고 내릴 때 천이 언제 따라오는지 반복해서 본다.",
      "흔들어보고 천이 움직이는 방향에 맞춰 나도 돌아본다.",
      "친구와 번갈아 천을 받아 같은 속도로 펼쳐본다.",
      "천을 조심스럽게 놓는 동작으로 아쉬운 마음을 표현한다."
    ]
  ],
  [
    "다 같이 맞춰보기",
    "여럿이 같은 순서를 추는데 마지막이 자꾸 어긋난다.",
    [
      "끝의 두 동작을 나눠 한 번씩 맞춰본다.",
      "딱 맞추기 쉬운 새 동작을 그 자리에서 제안한다.",
      "누구나 들을 수 있게 마지막 직전에 신호를 정한다.",
      "춤의 마지막이 빠르게 끝날지 여운을 남길지부터 얘기한다."
    ]
  ],
  [
    "구경하다가",
    "작은 무용 공연을 보고 나왔다. 어떤 장면이 떠오를까?",
    [
      "빠른 장단에도 발을 정확히 디디던 순간.",
      "갑자기 몸의 방향을 바꿔 다음 동작이 궁금해진 순간.",
      "무용수들이 떨어져 있었는데 동시에 한 걸음 내디딘 순간.",
      "팔을 천천히 거두는 모습만으로 이야기가 전해진 순간."
    ]
  ],
  [
    "다음에 또 춘다면",
    "다음 연습에서 다시 만나고 싶은 순간은?",
    [
      "어려웠던 동작이 음악 안에 딱 들어가는 때.",
      "같은 노래에 지난번과 전혀 다른 동작이 나오는 때.",
      "친구와 시선이 마주치고 동시에 움직이는 때.",
      "하고 싶었던 말이 춤으로 나온 것처럼 느껴지는 때."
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
 $('question').focus({preventScroll:true});
}
function result() {
 const counts = types.map((_, i) => picks.filter(p => p === i).length);
 const most = Math.max(...counts);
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
$('share').onclick = async () => {
 const title = '춤 성향 테스트';
 const url = document.querySelector('link[rel=canonical]').href;
 const text = '내 춤 성향은 ' + $('type').textContent + '!';
 if (navigator.share) {
   try { await navigator.share({title, text, url}); return; }
   catch (error) { if (error.name === 'AbortError') return; }
 }
 const message = title + '\n' + text + '\n' + url;
 try {
   await navigator.clipboard.writeText(message);
   $('share-status').textContent = '결과와 테스트 링크를 복사했어요.';
 } catch {
   $('share-text').value = message;
   $('share-text').hidden = false;
   $('share-text').select();
   $('share-status').textContent = '아래 결과를 복사해 주세요.';
 }
};
$('share-kakao').onclick = () => {
 const status = $('share-status');
 const url = document.querySelector('link[rel=canonical]').href;
 const link = {mobileWebUrl:url, webUrl:url};
 try {
   const sdk = window.Kakao;
   if (!sdk?.Share?.sendDefault) throw new Error('KakaoTalk share SDK unavailable');
   if (!sdk.isInitialized()) sdk.init('eee6c2e01641161de9f217ba99c6a0da');
   sdk.Share.sendDefault({
     objectType:'feed',
     content:{
       title:'내 춤 성향은 ' + $('type').textContent + '!',
       description:'춤 성향 테스트 · 나도 해보기',
       imageUrl:new URL($('portrait').getAttribute('src'), url).href,
       link,
     },
     buttons:[{title:'테스트 하러 가기', link}],
   });
   status.textContent = '';
 } catch {
   status.textContent = '카카오톡 공유를 열지 못했어요. 다른 방법으로 공유해 주세요.';
 }
};
