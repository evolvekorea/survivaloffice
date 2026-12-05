const types = [
  {
    "image": "lights.webp",
    "name": "불빛 따라 걷는 야경파",
    "alt": "황금빛 전구가 걸린 겨울 산책로에서 크리스마스트리를 바라보는 사람",
    "description": "시장 입구에서 트리가 보이면 곧장 어디로 갈지 정하기 전에 한 바퀴 걷고 싶어요. 상점 유리나 젖은 바닥에 불빛이 비치는 곳에서 뜻밖에 오래 머물고, 집에 돌아와서는 어둠 속에서 하나둘 켜지던 조명이 먼저 떠올라요.",
    "strength": "별다른 준비 없이도 발걸음과 시선을 바꿔 같은 장소에서 다른 장면을 발견해요.",
    "watch": "사진 잘 나오는 자리를 고민하다 보면 카메라 밖에서 바뀌는 분위기를 놓칠 수 있어요.",
    "tip": "다음 마켓에서는 불빛이 예쁜 길 하나를 카메라 없이 먼저 걸어 보세요. 돌아오는 길에 가장 기억에 남은 곳에서만 한 장 남겨보세요."
  },
  {
    "image": "food.webp",
    "name": "따뜻한 한입을 찾는 먹거리파",
    "alt": "겨울 야외 부스 앞에서 두 친구가 김이 오르는 간식을 나누는 그림",
    "description": "군것질 냄새가 나면 어느 부스에서 나는지 자연스럽게 발길이 돌아가요. 특별히 큰 메뉴를 정해두기보다 종이봉투를 열어 친구와 한입씩 나누며 추위가 가시는 순간을 좋아해요.",
    "strength": "함께 온 사람이 뭘 좋아하는지 살피며 부담 없이 같이 즐길 만한 걸 찾아요.",
    "watch": "맛있어 보이는 곳마다 멈추다 보면 마켓을 걸을 시간이 줄고, 결국 보고 싶던 부스 앞을 그냥 지나갈 수 있어요.",
    "tip": "처음 돌 때 먼저 맛보고 싶은 곳을 두 군데만 골라 보세요. 마지막 간식은 처음 보는 것 중 하나로 남겨두면 구경하는 재미가 이어져요."
  },
  {
    "image": "ornament.webp",
    "name": "작은 장식을 고르는 소품파",
    "alt": "겨울 장터의 공방 부스에서 작은 황동 종 장식을 살펴보는 사람",
    "description": "멀리서 잘 보이는 조명도 좋지만, 진열대에 가까이 가서 장식 표면의 붓 자국을 보는 게 더 재미있어요. 집에 걸어둘지 작은 선물로 줄지 생각하며 물건을 고르고, 왜 하필 그런 모양으로 만들었는지 묻고 싶어져요.",
    "strength": "무심코 지나치기 쉬운 손길이나 재료의 차이를 알아차리고, 기억을 물건 하나에 담아요.",
    "watch": "이것도 저것도 마음에 들면 집에 가져가서 어디에 둘지가 나중 문제가 되기 쉬워요.",
    "tip": "마음에 드는 소품이 보이면 놓을 자리나 건넬 사람을 먼저 떠올려 보세요. 한 바퀴 더 돌고 나서도 같은 것이 생각나면 다시 보러 가세요."
  },
  {
    "image": "music.webp",
    "name": "공연 끝까지 듣는 무대파",
    "alt": "겨울 장터의 작은 무대에서 기타와 드럼 연주를 듣는 파란 목도리 차림의 관객",
    "description": "사람 사이에서 연주 소리가 들리면 어디서 나는지 찾아가요. 낯선 곡도 한 소절 듣다 보면 멈춰 서게 되고, 공연이 끝나 박수 소리가 날 때까지 그 자리를 떠나고 싶지 않아요.",
    "strength": "계획에 없던 공연을 발견해도 그 순간을 놓치지 않고, 일행과 함께 여운을 즐겨요.",
    "watch": "한 곡만 더 듣다가 일행과 보기로 한 부스나 만나기로 한 시간을 놓칠 수 있어요.",
    "tip": "도착하면 공연 시간 하나와 다시 만나기 좋은 장소 하나를 정해보세요. 잠깐 각자 관심 가는 곳을 둘러본 뒤에도 여유 있게 다시 합류할 수 있어요."
  }
];

const questions = [
  [
    "입구에서",
    "퇴근하고 친구와 크리스마스 마켓에 들어섰다. 어디로 먼저 걸어갈까?",
    [
      "나무 사이로 따뜻한 전구가 이어진 길.",
      "김이 모락모락 올라오는 간식 부스.",
      "손으로 만든 장식을 펼쳐둔 나무 가판대.",
      "리허설 소리가 흘러나오는 작은 무대."
    ]
  ],
  [
    "사진 한 장",
    "오늘의 첫 사진을 남기려 한다. 무엇을 찍고 싶을까?",
    [
      "멀리 있는 트리까지 불빛이 이어지는 길.",
      "추운 손으로 감싼 종이컵과 갓 나온 간식.",
      "작은 장식들이 저마다 다른 색으로 반짝이는 진열대.",
      "연주가 시작되기 전 무대와 귀 기울이는 사람들."
    ]
  ],
  [
    "딱 한 자리",
    "잠깐 쉬어갈 수 있다면 어디에 자리를 잡을까?",
    [
      "트리와 거리 조명을 한번에 볼 수 있는 벤치.",
      "갓 산 간식을 나눠 먹을 수 있는 테이블.",
      "장식을 만드는 손이 잘 보이는 공방 앞자리.",
      "노랫소리가 또렷하게 들리는 무대 옆자리."
    ]
  ],
  [
    "20분만 남았다",
    "다른 약속 전에 20분이 남았다. 그 시간을 어떻게 쓸까?",
    [
      "아직 걸어보지 않은 조명 골목으로 간다.",
      "제일 궁금했던 먹거리 하나를 골라본다.",
      "마음에 걸린 장식이 있던 부스로 돌아간다.",
      "막 시작한 공연의 한 곡을 끝까지 듣는다."
    ]
  ],
  [
    "친구가 묻는다",
    "입구에서 다시 만난 친구가 ‘어디가 제일 좋았어?’라고 묻는다. 뭐라고 답할까?",
    [
      "‘가로등 꺼진 쪽에서 보면 나무 조명이 길게 이어져.’",
      "‘저기서 막 구운 거 하나 사서 같이 먹자.’",
      "‘유리 공방 쪽에 모양이 다 다른 작은 종이 있어.’",
      "‘작은 무대에서 방금 처음 듣는 곡을 연주했어.’"
    ]
  ],
  [
    "집에 가져갈 것",
    "오늘 기분을 떠올릴 만한 걸 하나 남긴다면?",
    [
      "흰 조명이 유리창에 비친 사진 한 장.",
      "내일 차와 함께 먹을 구움과자 한 봉지.",
      "집 손잡이에 걸 수 있는 작은 종 장식.",
      "공연에서 우연히 들은 곡의 제목."
    ]
  ],
  [
    "나가는 길",
    "날이 더 추워져 슬슬 집에 갈 때다. 마지막으로 들르고 싶은 곳은?",
    [
      "입구보다 조용해서 트리가 잘 보이는 뒤편 길.",
      "따뜻한 음료 한 잔을 테이크아웃할 수 있는 부스.",
      "처음 볼 때 놓친 작은 장식 코너.",
      "마지막 곡과 박수가 울리는 무대 근처."
    ]
  ],
  [
    "다음에 또 간다면",
    "다음 크리스마스 마켓을 고를 때 무엇이 가장 기대될까?",
    [
      "밤에 걸으면 다른 도시처럼 보이는 조명 거리.",
      "이번에는 뭐가 제철 간식으로 나올지.",
      "다른 곳에서는 보기 힘든 손작업 소품.",
      "그날만 만날 수 있는 작은 공연."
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
 const title = '크리스마스 마켓 취향 테스트';
 const url = document.querySelector('link[rel=canonical]').href;
 const text = '내 크리스마스 마켓 취향은 ' + $('type').textContent + '!';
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
       title:'내 크리스마스 마켓 취향은 ' + $('type').textContent + '!',
       description:'크리스마스 마켓 취향 테스트 · 나도 해보기',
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
