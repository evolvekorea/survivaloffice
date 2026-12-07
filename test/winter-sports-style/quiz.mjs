const types = [
  {
    "image": "ski.webp",
    "name": "한 턴씩 다듬는 스키파",
    "alt": "주황색 옷을 입은 스키어가 눈 덮인 산비탈을 가로지르는 그림",
    "description": "처음 탄 날에도 ‘한 번은 내가 원하는 곳에서 멈췄다’ 같은 작은 진전이 오래 기억에 남아요. 같은 코스를 다시 탔을 때 어제보다 덜 긴장하고 내려오면, 그게 당신에게는 새 코스를 탄 것만큼 재미있어요.",
    "strength": "지난 시도에서 뭐가 달라졌는지 잘 알아차려요. 어려운 기술을 만나도 한 번에 하나씩 익히는 편이에요.",
    "watch": "하루 목표를 너무 많이 잡으면 쉬는 시간에도 자꾸 다음 연습을 생각하게 돼요.",
    "tip": "첫 방문이라면 초급 강습을 예약하고, 오늘의 목표를 ‘내가 원할 때 멈추기’처럼 하나로 정해 보세요. 여유가 남으면 한 번 더 타고 끝내도 충분해요."
  },
  {
    "image": "board.webp",
    "name": "새 감각을 찾는 스노보드파",
    "alt": "보랏빛 옷을 입은 스노보더가 눈가루를 튀기며 방향을 트는 그림",
    "description": "새 장비를 신는 순간부터 궁금한 게 생겨요. 같은 경사에서도 몸의 방향이나 속도가 달라질 때 느낌이 바뀌는 게 좋아서, 한 동작을 여러 방식으로 시도하는 재미에 빠지는 편이에요.",
    "strength": "어색했던 첫 시도도 다음에 써먹을 힌트로 잘 바꿔요. 배운 동작에서 나만의 리듬을 찾는 데 재미를 느껴요.",
    "watch": "새로운 동작이 눈에 들어오면 아직 익숙하지 않은 경사까지 따라가고 싶어질 수 있어요.",
    "tip": "처음이라면 평평한 연습 구간에서 장비에 익숙해지고, 초급 강습에서 방향 전환과 정지를 배워보세요. 오늘의 도전은 낮은 경사에서 한 가지면 충분해요."
  },
  {
    "image": "skate.webp",
    "name": "내 속도로 미끄러지는 스케이트파",
    "alt": "저녁 조명이 켜진 야외 링크에서 청록색 옷을 입은 스케이터가 활주하는 그림",
    "description": "기록이나 코스 길이보다 발밑이 부드럽게 이어지는 순간이 좋아요. 한 바퀴를 급하게 돌기보다는 적당한 속도를 찾고, 몸이 편해질 때까지 그 리듬을 유지하는 편이에요.",
    "strength": "몸이 굳었는지, 오늘은 얼마나 오래 움직이면 좋을지 감을 빨리 잡아요. 쉬었다 돌아와도 흐름을 다시 찾는 데 능해요.",
    "watch": "분위기가 좋으면 발이 불편하거나 추워진 뒤에도 한 바퀴 더 욕심낼 때가 있어요.",
    "tip": "대여할 때 발뒤꿈치가 들뜨지 않는지 확인하고, 첫 바퀴는 링크 진행 방향을 따라 천천히 돌아보세요. 중간에 쉬어도 여운이 남는 짧은 회차를 골라보세요."
  },
  {
    "image": "sled.webp",
    "name": "웃음부터 터지는 눈썰매파",
    "alt": "두 친구가 눈썰매장 각자의 레인에서 둥근 튜브를 타고 웃으며 내려오는 그림",
    "description": "오늘 얼마나 늘었는지보다 같이 간 사람이 얼마나 웃었는지가 중요해요. 길게 배워야 하는 종목보다 처음 만난 친구도 금방 낄 수 있고, 내려온 뒤 누구나 할 얘기가 생기는 코스를 좋아해요.",
    "strength": "일행 중 한 명이라도 부담스러워하면 다 같이 해볼 수 있는 일부터 찾아요. 덕분에 짧은 약속도 좋은 기억으로 남겨요.",
    "watch": "친구들 속도에 맞추다 보면 추위를 많이 타거나 한 번만 타고 싶은 사람을 놓칠 수 있어요.",
    "tip": "눈썰매장에 가면 각자 한 번씩 타본 뒤에 다음 회차를 정해 보세요. 덜 타고 싶은 친구도 함께할 수 있도록 근처에 따뜻하게 쉴 곳을 하나 찾아두면 좋아요."
  }
];

const questions = [
  [
    "하얘진 주말",
    "토요일 아침에 눈이 왔다. 어디부터 찾아볼까?",
    [
      "초보가 한 가지씩 배울 수 있는 강습",
      "이전엔 안 해본 장비를 써볼 수 있는 곳",
      "한 시간쯤 가볍게 돌 수 있는 동네 링크",
      "친구들이 처음 가도 바로 같이 놀 수 있는 곳"
    ]
  ],
  [
    "첫 시도",
    "장비를 처음 착용했다. 출발 전에 뭘 확인하고 싶을까?",
    [
      "출발할 때와 멈출 때의 자세를 하나씩 알려달라고 한다.",
      "몸을 어느 쪽으로 움직일 때 느낌이 달라지는지 궁금하다.",
      "발이 편한지 살피고 천천히 움직여본다.",
      "친구들 준비도 됐는지 보고 다 같이 첫 순서를 잡는다."
    ]
  ],
  [
    "약속한 한 시간",
    "도착해 보니 할 수 있는 시간이 한 시간뿐이다.",
    [
      "쉬운 구간에서 지난번에 어려웠던 것 하나를 해본다.",
      "짧아도 한 번도 안 해본 동작이나 방식을 골라본다.",
      "혼자 페이스를 잡을 수 있는 코스에서 가볍게 돈다.",
      "일행 누구도 구경만 하지 않는 활동을 고른다."
    ]
  ],
  [
    "친구가 찍은 영상",
    "집에 돌아와 짧은 영상 네 개 중 하나를 저장한다면?",
    [
      "첫 시도보다 마지막에 눈에 띄게 안정된 장면.",
      "눈 위에 생각지 못한 곡선이 그려진 장면.",
      "발밑 소리와 움직임이 부드럽게 이어진 장면.",
      "서로 얼굴을 보고 웃기 시작한 장면."
    ]
  ],
  [
    "다시 한 번",
    "같은 구간을 한 번 더 갈 수 있다. 어떤 이유로 탈까?",
    [
      "아까 멈추기로 한 지점에서 이번엔 제대로 멈추고 싶어서.",
      "같은 길이어도 다른 느낌으로 움직여보고 싶어서.",
      "드디어 긴장이 풀려 지금 속도가 딱 좋아서.",
      "이번엔 친구가 먼저 내려가는 모습을 보고 싶어서."
    ]
  ],
  [
    "잠깐의 휴식",
    "따뜻한 음료를 마시며 친구에게 가장 먼저 할 말은?",
    [
      "처음엔 못 했는데 방금 딱 한 번 성공했어.",
      "한쪽으로 몸을 돌렸더니 느낌이 완전히 다르더라.",
      "아까 조용한 구간에서 천천히 갈 때 정말 좋았어.",
      "우리 내려오면서 동시에 소리 지른 거 들었어?"
    ]
  ],
  [
    "다음 주 약속",
    "친구가 다음 주에도 가자며 계획을 맡겼다.",
    [
      "초급 강습과 자유 연습 시간의 균형을 맞춰본다.",
      "처음과 다른 장비나 체험을 해볼 수 있는 곳을 고른다.",
      "제일 편했던 시간대와 덜 붐비는 회차를 알아본다.",
      "이동과 준비가 쉬워서 모두가 올 수 있는 곳을 먼저 찾는다."
    ]
  ],
  [
    "오늘의 하이라이트",
    "겨울 운동을 마친 뒤 어떤 기분이면 제일 만족스러울까?",
    [
      "작은 기술 하나를 익혀 다음번에 곧바로 해보고 싶다.",
      "처음 느낀 움직임이 신기해서 집에 가서도 떠오른다.",
      "몸이 편안하고, 눈이나 얼음 위를 지나던 리듬이 남아 있다.",
      "특별한 실력 없이도 다 같이 잔뜩 웃었다."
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
 const title = '겨울 스포츠 성향 테스트';
 const url = document.querySelector('link[rel=canonical]').href;
 const text = '내 겨울 스포츠 유형은 ' + $('type').textContent + '!';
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
       title:'내 겨울 스포츠 유형은 ' + $('type').textContent + '!',
       description:'겨울 스포츠 성향 테스트 · 나도 해보기',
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
