const types = [
  {
    "image": "cake.webp",
    "name": "포근한 딸기 생크림 케이크",
    "alt": "하얀 생크림과 딸기를 층층이 샌드한 조각 케이크",
    "description": "포크를 옆으로 눕혀 빵과 크림, 딸기를 꼭 한 번에 떠먹는 편이군요. 처음부터 끝까지 한입의 비율이 딱 맞을 때 가장 행복해요.",
    "strength": "입에서 사르르 풀리는 시트 사이로 우유 향과 딸기 과즙이 함께 번지는 맛이에요.",
    "watch": "위에만 딸기가 있고 속은 잼으로 채운 케이크라면 몇 입 만에 달게 느껴질 수 있어요.",
    "tip": "쇼케이스에서 단면을 보세요. 얇은 빵 사이사이에 생딸기가 두 줄로 들어간 조각을 골라 따뜻한 홍차와 드셔 보세요."
  },
  {
    "image": "tart.webp",
    "name": "바삭한 딸기 타르트",
    "alt": "노릇한 주름 테두리 안에 생딸기를 빼곡히 올린 타르트",
    "description": "다들 딸기를 찜할 때 혼자 노릇한 가장자리를 눈여겨보셨죠? 부드럽다가도 와삭 하고 씹히는 순간을 기다리는 식감 수집가예요.",
    "strength": "버터 향이 남은 타르트 껍질과 매끈한 커스터드, 탱글한 딸기가 한입에 어우러지는 맛이에요.",
    "watch": "크림이 스며들어 바닥이 축축해지면 아무리 딸기가 달아도 재미가 반으로 줄어요.",
    "tip": "바로 먹을 거라면 테두리가 넉넉한 미니 타르트를 골라 보세요. 포장할 때는 크림과 과일을 언제 올렸는지 물어보세요."
  },
  {
    "image": "parfait.webp",
    "name": "산뜻한 딸기 요거트 파르페",
    "alt": "유리잔에 딸기와 요거트를 번갈아 담은 파르페",
    "description": "한 숟갈은 딸기만, 다음은 요거트를 듬뿍. 한 잔 안에서도 매번 다른 맛을 만드는 걸 좋아해요. 마지막까지 과일 맛이 선명해야 만족하죠.",
    "strength": "차가운 요거트의 새콤함 뒤에 잘 익은 생딸기의 단맛이 또렷하게 살아나는 조합이에요.",
    "watch": "딸기청과 시럽이 바닥에 몰리면 마지막 몇 숟갈이 유난히 달게 느껴져요.",
    "tip": "플레인 요거트에 생딸기를 올리고 소스는 따로 받아 보세요. 긴 스푼으로 잔 아래까지 떠 본 뒤 단맛을 더하면 딱 맞아요."
  },
  {
    "image": "choco.webp",
    "name": "진한 딸기 초콜릿 가토",
    "alt": "붉은 딸기를 올린 진한 초콜릿 가토 한 조각",
    "description": "마지막 한입을 남겨 두고 커피를 한 모금 더 마시는 사람이군요. 작은 조각이라도 여운이 길면 그날의 디저트는 대성공이에요.",
    "strength": "꾸덕한 초콜릿이 천천히 녹을 때 딸기의 산미가 톡 터져 쌉싸름한 카카오 향을 살려 줘요.",
    "watch": "달콤한 초코 소스에 딸기잼까지 더하면 기대했던 카카오 향이 묻힐 수 있어요.",
    "tip": "다크 초콜릿을 썼는지 확인하고 생딸기를 곁들인 조각을 골라 보세요. 딸기를 반으로 잘라 첫입과 마지막 한입에 나눠 드세요."
  }
];

const questions = [
  [
    "쇼케이스 앞",
    "딸기 카페 쇼케이스에서 가장 먼저 눈에 들어온 건?",
    [
      "빈틈없이 포개진 하얀 크림과 딸기 단면",
      "오븐에서 갓 나온 듯 노릇한 가장자리",
      "유리잔에 맺힌 물방울과 싱싱한 딸기",
      "짙은 갈색 위에 반짝이는 빨간 딸기 한 알"
    ]
  ],
  [
    "딸기 한 팩",
    "사무실에 딸기가 한 상자 도착했어요. 탕비실에서 하나만 더 꺼낸다면?",
    [
      "폭신한 빵 사이에 끼워 먹을 우유 크림",
      "잘게 부숴 딸기 위에 뿌릴 버터 쿠키",
      "딸기를 푹 찍어 먹을 차가운 그릭 요거트",
      "살짝 녹여 딸기에 입힐 다크 초콜릿"
    ]
  ],
  [
    "한입만 찬스",
    "친구가 자기 디저트에서 딱 한입만 떠 가래요. 어디를 공략할까요?",
    [
      "모든 층이 고르게 걸리는 가운데",
      "포크를 대면 파삭 갈라질 모서리",
      "과즙이 살짝 배어 나온 생딸기 옆",
      "소스가 가장 진하게 고인 곳"
    ]
  ],
  [
    "카페의 비밀 메뉴",
    "단골 카페에서 새 메뉴 이름을 공모해요. 이름만 듣고도 주문할 것 같은 건?",
    [
      "눈 내린 딸기 이불",
      "딸기밭의 바삭한 비밀",
      "새콤달콤 딸기 소나기",
      "한밤의 딸기 한 조각"
    ]
  ],
  [
    "예상 밖의 한입",
    "맛있게 먹던 중 살짝 아쉬워지는 순간은?",
    [
      "폭신해 보였던 빵이 목에 턱 막혀요",
      "바닥까지 눅눅해서 씹는 맛이 없어요",
      "달콤한 시럽 때문에 딸기 맛이 안 나요",
      "입에 넣자마자 녹아서 여운이 짧아요"
    ]
  ],
  [
    "딸기 뷔페",
    "두 번째 접시를 들고 돌아왔어요. 이번엔 어떻게 먹을까요?",
    [
      "처음에 제일 맛있던 조각을 하나 더 담아요",
      "견과류를 찾아서 부드러운 메뉴에 얹어요",
      "입안이 개운해지도록 생딸기와 셔벗을 담아요",
      "진한 커피에 어울리는 묵직한 한 조각을 찾아요"
    ]
  ],
  [
    "마지막 딸기",
    "아껴 둔 딸기 한 알이 굴러다녀요. 오늘의 마지막 한입은?",
    [
      "남은 크림을 싹 모아 딸기에 모자를 씌워요",
      "접시에 떨어진 고소한 부스러기를 묻혀요",
      "꼭지만 떼고 그대로 한입에 쏙 넣어요",
      "반으로 잘라 사이에 진한 초콜릿을 발라요"
    ]
  ],
  [
    "단골 예약",
    "다음 날 동료에게 어제 그 딸기 디저트를 추천하는 결정적인 한마디는?",
    [
      "“한 조각 다 먹어도 안 물려. 비율이 예술이야.”",
      "“첫입에 나는 소리부터 들려주고 싶어.”",
      "“딸기가 어찌나 싱싱한지 잠이 다 깨더라.”",
      "“어제 먹었는데 아직도 그 진한 향이 생각나.”"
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
 const title = '딸기 디저트 취향 테스트';
 const url = document.querySelector('link[rel=canonical]').href;
 const text = '내 입맛에 딱 맞는 디저트는 ' + $('type').textContent + '!';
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
       title:'내 입맛에 딱 맞는 디저트는 ' + $('type').textContent + '!',
       description:'딸기 디저트 취향 테스트 · 나도 해보기',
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
