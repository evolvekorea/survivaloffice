const types = [
  {
    "image": "detail.webp",
    "name": "작은 흔적 수집가",
    "alt": "돋보기를 든 동료가 탁자 모서리에 걸린 붉은 리본을 살펴보는 그림",
    "description": "사람들이 먼저 빈자리를 볼 때, 당신은 탁자 모서리에 걸린 리본에 눈이 가요. 평소에도 회의 자료에서 달라진 숫자 하나나 약속 장소의 작은 표시를 잘 발견하는 편이에요.",
    "strength": "다들 같은 장면을 본 뒤에도 놓치기 쉬운 차이를 구체적으로 짚어요.",
    "watch": "눈에 띈 첫 단서에 오래 매달리면 더 평범하고 정확한 설명을 늦게 떠올릴 수 있어요.",
    "tip": "수상한 점을 발견하면 ‘실제로 본 것’과 ‘그래서 떠오른 생각’을 두 줄로 나눠 써보세요. 다음 단서가 들어왔을 때 어느 부분을 고칠지 금방 보여요."
  },
  {
    "image": "timeline.webp",
    "name": "시간표를 맞추는 편집자",
    "alt": "갈색 카디건을 입은 동료가 사진과 카드를 책상 위에 시간순으로 늘어놓는 그림",
    "description": "서로 다른 이야기가 들리면 머릿속에서 일어난 순서부터 맞춰요. 트로피가 사라진 장면에서는 ‘마지막으로 본 시간’과 ‘카트를 옮긴 시간’ 사이에 누가 무엇을 했는지가 궁금해지는 타입이에요.",
    "strength": "여러 사람이 기억하는 조각을 하나의 흐름으로 묶어서 빠진 구간을 찾아요.",
    "watch": "앞뒤로 이어졌다는 이유만으로 두 일이 서로 원인이라고 단정하기 쉬워요.",
    "tip": "사건을 시간순으로 적은 뒤, 확실한 시각에는 동그라미를 치고 짐작한 시각에는 물음표를 달아보세요. 물음표 하나만 더 확인해도 줄거리가 또렷해져요."
  },
  {
    "image": "dialogue.webp",
    "name": "한마디를 더 듣는 탐정",
    "alt": "사무실 휴게실에서 동료 두 사람이 마주 앉아 복도를 가리키며 이야기하는 그림",
    "description": "‘아까 카트를 봤어요’라는 말에서 그냥 넘어가지 않고, 어디서 무슨 일을 하다가 봤는지 이어서 물어요. 말투보다 상대가 어떤 장면을 기억하는지 차분히 따라가면서 놓쳤던 이야기를 끌어내는 편이에요.",
    "strength": "같은 일을 서로 다르게 본 이유를 알아차리고, 어긋난 기억도 부담 없이 확인해요.",
    "watch": "생생한 이야기부터 믿게 되면 실제 상황과 맞지 않는 부분이 지나갈 수 있어요.",
    "tip": "다음에 기억이 엇갈리면 ‘그때 어디에 서 있었어요?’부터 물어보세요. 들은 답을 상대에게 한 문장으로 돌려 말해주면 서로 다른 장면을 떠올렸는지 알 수 있어요."
  },
  {
    "image": "reenact.webp",
    "name": "직접 걸어보는 재현파",
    "alt": "청록색 옷을 입은 동료가 빈 쟁반을 들고 사무실 복도를 걷는 그림",
    "description": "‘카트가 그 문을 통과했을까?’ 싶으면 자리에서 일어나 길을 확인하고 싶어져요. 이야기 속 동선을 직접 따라가 보면, 쟁반을 든 채로 문을 열기 어렵다는 식의 뜻밖의 조건이 보이는 타입이에요.",
    "strength": "머릿속으로만 따지면 지나치기 쉬운 공간의 제약을 빠르게 찾아요.",
    "watch": "실제로 해보니 가능했다는 이유로, 그날도 똑같이 일어났다고 믿기 쉬워요.",
    "tip": "재현하기 전에 바뀐 조건 하나를 적어보세요. 그날 조명이나 카트에 실린 물건처럼 지금과 다른 점을 표시하면 다시 확인할 거리도 선명해져요."
  }
];

const questions = [
  [
    "송년회 20분 전",
    "별 모양 트로피가 탁자에서 사라졌다. 옆에는 리본 한 가닥만 남아 있다. 어디부터 볼까?",
    [
      "리본이 끊어졌는지, 매듭이 풀렸는지부터 본다.",
      "트로피가 마지막으로 찍힌 사진의 시각을 확인한다.",
      "행사 준비를 맡은 사람에게 마지막으로 본 장면을 묻는다.",
      "탁자에서 무대 쪽으로 트로피를 옮길 수 있는 길을 걸어본다."
    ]
  ],
  [
    "준비 사진",
    "단체 채팅방에 트로피가 찍힌 사진이 두 장 올라왔다. 무엇을 비교할까?",
    [
      "트로피 옆 소품의 위치가 미묘하게 달라졌는지.",
      "사진을 찍은 순서와 두 사진 사이의 시간.",
      "사진을 찍은 사람이 각자 뭘 하던 중이었는지.",
      "직접 찍힌 자리에 서면 어떤 문까지 보이는지."
    ]
  ],
  [
    "복도에서 들은 소리",
    "동료가 ‘아까 복도에서 덜컹 소리가 났어요’라고 한다. 무엇을 할까?",
    [
      "복도에서 바퀴 자국이나 떨어진 리본을 찾아본다.",
      "그 소리가 조명 테스트 전인지 후인지 적어둔다.",
      "소리를 들었을 때 동료가 서 있던 곳을 묻는다.",
      "빈 카트를 밀어보며 어느 지점에서 덜컹거리는지 듣는다."
    ]
  ],
  [
    "리본 두 가닥",
    "탕비실에서도 같은 색 리본을 찾았다. 이제 무엇이 궁금할까?",
    [
      "두 리본의 폭과 잘린 끝 모양이 같은지.",
      "탕비실에 리본을 가져다 둔 게 몇 시인지.",
      "리본을 마지막으로 만진 사람이 무엇을 포장했는지.",
      "빛을 등지고 보면 멀리서도 두 리본을 구별할 수 있는지."
    ]
  ],
  [
    "엇갈린 기억",
    "한 동료는 카트가 회의실로, 다른 동료는 무대로 갔다고 기억한다.",
    [
      "카트 손잡이에 남은 장식이 어디에 쓰였는지 본다.",
      "두 사람이 본 게 같은 시각인지 먼저 확인한다.",
      "각자 카트를 보기 직전에 뭘 했는지 다시 듣는다.",
      "두 곳을 잇는 길을 걸어 같은 카트를 볼 수 있는지 확인한다."
    ]
  ],
  [
    "좁은 무대 입구",
    "무대 옆의 문은 반쯤만 열려 있다. 카트가 지나갔다는 이야기부터 확인한다면?",
    [
      "문턱에 바퀴가 닿은 흔적이 있는지 살펴본다.",
      "행사 준비표에 문을 열어둔 시간이 적혀 있는지 본다.",
      "문을 마지막으로 만진 사람에게 어떻게 열어뒀는지 묻는다.",
      "카트가 들어갈 만큼 문이 열리는지 재본다."
    ]
  ],
  [
    "새로 온 사진",
    "조명 테스트 직전 사진에 무대 옆 커튼과 카트가 함께 찍혀 있다. 어디를 더 볼까?",
    [
      "커튼 아래에 반짝이는 모서리가 보이는지 확대한다.",
      "사진 시각이 복도의 덜컹 소리와 맞는지 본다.",
      "촬영한 사람에게 카트를 왜 거기 세웠는지 묻는다.",
      "사진을 찍은 위치에 서서 카트가 향한 방향을 짚어본다."
    ]
  ],
  [
    "시상식 직전",
    "커튼 옆에서 별 모양 트로피를 찾았다. 동료에게 과정 중 딱 하나를 말해준다면?",
    [
      "탁자 모서리의 리본이 계속 눈에 밟혔다는 얘기.",
      "사진 순서가 맞아떨어진 순간.",
      "같은 카트를 다른 순간에 본 두 사람의 얘기.",
      "복도에서 직접 걸어보니 이동 경로가 그려졌다는 얘기."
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
 $('result').querySelector('details').open = false;
 show('result');
 $('result').scrollIntoView({block:'start'});
 $('type').focus({preventScroll:true});
}
$('begin').onclick = () => { step = 0; picks.length = 0; render(); };
$('back').onclick = () => { if (step > 0) { step--; render(); } };
$('restart').onclick = () => { show('start'); $('begin').focus(); };
$('share').onclick = async () => {
 const title = '추리 성향 테스트';
 const url = document.querySelector('link[rel=canonical]').href;
 const text = '내 추리 성향은 ' + $('type').textContent + '!';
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
       title:'내 추리 성향은 ' + $('type').textContent + '!',
       description:'추리 성향 테스트 · 나도 해보기',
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
