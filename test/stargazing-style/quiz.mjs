const types = [
  {
    "image": "chart.webp",
    "name": "한 별씩 찾아가는 별지도형",
    "alt": "겨울 언덕에서 붉은 조명을 켜고 별지도를 펼쳐 본 사람",
    "description": "눈에 띈 별 하나에서 시작해 그 옆의 별까지 이어질 때 제일 재미있어요. 처음에는 비슷해 보이던 점들이 어느 순간 별자리로 읽히면, 익숙한 동네에서 새 길을 발견한 기분이 들어요.",
    "strength": "모르는 걸 그냥 지나치지 않고, 위치나 모양을 작은 단서로 삼아 스스로 답을 찾아요.",
    "watch": "이름을 확인하느라 화면만 들여다보면 눈앞에 잠깐 지나가는 빛을 놓칠 수 있어요.",
    "tip": "밝은 별 하나와 그 주변 모양만 미리 확인해 보세요. 밖에서는 화면 밝기를 낮춘 뒤, 눈으로 먼저 찾고 지도는 맞춰볼 때만 꺼내보세요."
  },
  {
    "image": "photo.webp",
    "name": "한 장면을 남기는 별사진형",
    "alt": "겨울 언덕에서 비스듬한 소나무와 별빛을 카메라에 담는 사람",
    "description": "별이 몇 개 보이는지보다 그날 밤을 한 컷으로 남기고 싶어요. 별만 가득한 하늘도 좋지만, 사진 한쪽에 익숙한 나무나 친구의 뒷모습이 들어오면 그날의 공기까지 기억나요.",
    "strength": "주변 사람은 지나치는 풍경에서도 눈길이 머무는 지점을 찾아요. 별이 잘 안 보여도 사진에 담을 다른 장면을 떠올려요.",
    "watch": "별똥별만 기다리며 촬영 화면을 보고 있으면 촬영에 성공하고도 밤하늘을 본 기억이 별로 없을 수 있어요.",
    "tip": "휴대폰을 삼각대나 단단한 받침에 고정하고, 나무 한 그루와 하늘을 함께 담아 보세요. 촬영을 시작하고 나면 화면에서 잠깐 눈을 떼고 하늘을 직접 보세요."
  },
  {
    "image": "quiet.webp",
    "name": "고요에 머무는 맨눈형",
    "alt": "잔잔한 호숫가에 기대 앉아 별이 뜬 겨울 하늘을 보는 사람",
    "description": "별 이름을 몇 개 알아내는 것보다, 고개를 들고 가만히 있는 시간이 좋아요. 처음엔 하늘이 텅 빈 것처럼 보여도 눈이 어둠에 익숙해지면서 작은 빛이 하나씩 드러나는 순간을 즐겨요.",
    "strength": "특별한 준비나 성과가 없어도 기다리는 시간에서 재미를 찾는 편이에요.",
    "watch": "분위기에 빠져 있다가 추워진 줄 뒤늦게 알아차리거나, 주변이 얼마나 어두워졌는지 잊기 쉬워요.",
    "tip": "야간 출입이 가능한 익숙한 장소에서 따뜻하게 입고 15분만 머물러 보세요. 휴대폰은 주머니에 두고 하늘 한 점보다 눈에 들어오는 넓은 영역을 바라보세요."
  },
  {
    "image": "together.webp",
    "name": "발견을 나누는 별친구형",
    "alt": "언덕 벤치에 앉은 세 친구가 같은 방향의 별똥별을 바라보는 그림",
    "description": "별을 보러 가자고 하면 누구와 갈지가 먼저 떠올라요. 한 사람이 ‘저기!’ 하고 외쳐 다 같이 고개를 돌리는 순간이나, 아무것도 못 본 친구에게 그 장면을 설명해 주는 시간까지 즐겨요.",
    "strength": "처음 별을 보러 온 사람도 대화에 낄 수 있게, 어려운 이름보다 ‘나무 오른쪽 위’ 같은 기준을 잘 찾아요.",
    "watch": "이야기에 집중하다가 조용히 별을 보고 싶은 사람이나 일찍 돌아가고 싶은 사람의 기분을 놓칠 수 있어요.",
    "tip": "같이 간다면 각자 볼 하늘 방향을 하나씩 맡고, 보이는 순간에만 기준물과 방향을 짧게 말해 보세요. 기다리는 시간과 돌아갈 시간도 만나기 전에 가볍게 정해두면 좋아요."
  }
];

const questions = [
  [
    "별 보러 가자는 연락",
    "친구가 이번 주에 별똥별을 보러 가자고 한다. 가장 먼저 떠오르는 건?",
    [
      "그날 어떤 별자리를 찾을 수 있을지 궁금하다.",
      "별과 지상의 풍경이 함께 담길 장소를 떠올린다.",
      "하늘이 트이고 잠깐 앉아 있을 만한 곳을 생각한다.",
      "누가 같이 갈 수 있는지 단체방에 물어본다."
    ]
  ],
  [
    "도착 직후",
    "도시 불빛을 조금 벗어났다. 짐에서 딱 하나를 먼저 꺼낸다면?",
    [
      "미리 저장한 별지도",
      "흔들림을 줄여줄 작은 삼각대",
      "가만히 앉을 때 덮을 담요",
      "함께 마실 따뜻한 차가 든 보온병"
    ]
  ],
  [
    "길게 기다리는 밤",
    "20분째 아직 별똥별이 보이지 않는다. 그동안 뭘 할까?",
    [
      "이미 보이는 밝은 별을 기준으로 다른 별을 찾아본다.",
      "나무나 산등성이를 넣어 밤하늘 사진을 먼저 찍는다.",
      "휴대폰을 넣어두고 눈이 어둠에 익숙해지기를 기다린다.",
      "일행과 보는 방향을 나누고 조용히 기다린다."
    ]
  ],
  [
    "순식간에 지나간 빛",
    "시야 한쪽에서 빛줄기가 휙 지나갔다. 어떤 생각이 먼저 들까?",
    [
      "어느 별 근처에서 어느 방향으로 움직였지?",
      "지금 찍은 사진 안에 그 빛이 들어왔으려나?",
      "정말 짧았는데 아직 눈앞에 남아 있는 것 같다.",
      "방금 저거 나 말고 또 본 사람 있어?"
    ]
  ],
  [
    "구름이 들어온다",
    "하늘의 반에 구름이 낀다. 남은 시간에는 어떻게 할까?",
    [
      "구름이 걷힌 쪽에서 새로 보이는 별을 찾아본다.",
      "구름 사이 별빛과 어두운 능선을 한 컷에 담아본다.",
      "보이는 만큼 보다 추워지기 전에 돌아간다.",
      "친구들도 더 기다리고 싶은지 물어보고 함께 정한다."
    ]
  ],
  [
    "친구의 질문",
    "옆 사람이 ‘하늘에 점만 보여. 어디부터 봐?’라고 묻는다.",
    [
      "가장 밝은 별 하나를 기준으로 주변 모양을 설명한다.",
      "나무 꼭대기와 별이 함께 들어오는 방향을 짚어 준다.",
      "조금만 더 눈을 어둠에 익숙하게 두고 같이 보자고 한다.",
      "서로 먼저 발견한 별을 한 개씩 가리켜 보자고 한다."
    ]
  ],
  [
    "다음 날 아침",
    "어젯밤을 떠올리며 하나를 남긴다면?",
    [
      "발견한 별 이름과 대략의 시간을 메모한다.",
      "하늘과 주변 풍경이 가장 잘 어울린 사진을 고른다.",
      "가만히 앉아 있던 순간을 기억에 담아둔다.",
      "함께 본 빛줄기 얘기를 친구에게 메시지로 보낸다."
    ]
  ],
  [
    "또 별을 보러 간다면",
    "다음번에 가장 기대되는 순간은?",
    [
      "지난번엔 몰랐던 별자리를 혼자 찾아내는 때.",
      "하늘도 풍경도 내 마음에 드는 한 장면이 되는 때.",
      "주변이 조용해지고 별이 하나둘 또렷해지는 때.",
      "나와 친구가 동시에 같은 빛을 발견하는 때."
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
 const title = '별 보기 성향 테스트';
 const url = document.querySelector('link[rel=canonical]').href;
 const text = '나의 별 보기 성향은 ' + $('type').textContent + '!';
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
       title:'나의 별 보기 성향은 ' + $('type').textContent + '!',
       description:'별 보기 성향 테스트 · 나도 해보기',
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
