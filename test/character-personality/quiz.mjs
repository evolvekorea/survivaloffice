const types = [
  {
    "image": "lantern.webp",
    "alt": "청록색 조끼를 입은 수달이 작은 다리에 등불을 다는 모형",
    "name": "등불 수달",
    "description": "문제가 생기면 먼저 누가 당황했는지 살펴요. 팀 채팅에 ‘괜찮아요?’ 한마디를 보내는 수달이에요. 계획이 어긋난 날에도 그 한마디 덕분에 사람들이 다시 말을 꺼내요.",
    "strength": "표정과 말투가 달라진 사람을 일찍 알아채요. 다들 눈치만 보는 자리에서 조용히 말을 붙여줄 수 있어요.",
    "watch": "도와 달라는 말을 기다리지 않고 나서다 보면 내 몫의 일이 저녁까지 밀려요.",
    "tip": "다음에 도움을 줄 때 ‘지금 10분 같이 볼게요’라고 범위를 먼저 정해 보세요. 나머지가 필요하면 서로 시간을 다시 잡을 수 있어요."
  },
  {
    "image": "compass.webp",
    "alt": "파란 외투를 입은 여우가 갈림길에서 지도와 나침반을 펼친 모형",
    "name": "나침반 여우",
    "description": "머릿속이 복잡해지면 우선 지금 정할 것과 나중에 봐도 될 것을 나눠요. 길을 잃었을 때도 우선 어디서부터 헷갈렸는지 되짚는 여우예요.",
    "strength": "회의가 제자리걸음일 때 ‘그래서 이번 주 안에 뭘 정해야 하죠?’처럼 구체적인 질문을 던져요.",
    "watch": "계획이 충분히 갖춰지길 기다리다 보면 우연히 들어온 좋은 제안을 흘려보낼 수 있어요.",
    "tip": "작업을 시작하기 전에 반드시 정할 두 가지를 적어 보세요. 세 번째부터는 15분 동안 해본 뒤 정해도 되는지 살펴보세요."
  },
  {
    "image": "patch.webp",
    "alt": "파란 조각보 앞치마를 입은 토끼가 작업대에서 종이별을 수선하는 모형",
    "name": "패치 토끼",
    "description": "막히는 부분이 보이면 일단 손에 잡히는 재료로 작은 시제품을 만들어 봐요. 어디서 시작할지 막막할 때도 작은 시안을 보여주면 다 같이 의견을 내기 쉬워진다고 생각하는 토끼예요.",
    "strength": "두루뭉술한 요청을 샘플 하나로 바꿔 이야기의 속도를 높여요.",
    "watch": "손이 빠른 만큼 상대가 기대한 것이 따로 있다는 걸 늦게 깨달을 때도 있어요.",
    "tip": "첫 시안을 완성하는 데 20분만 쓰고 ‘이 방향이면 될까요?’라고 물어보세요. 고치기 쉬울 때 확인하면 공들인 작업을 다시 할 일이 줄어요."
  },
  {
    "image": "cloud.webp",
    "alt": "크림색 목도리를 두른 보랏빛 고슴도치가 종이 구름을 끄는 모형",
    "name": "구름 고슴도치",
    "description": "당장 답이 나오지 않을 때 잠깐 창밖을 보거나 주변을 한 바퀴 돌아요. 다른 사람들이 지나친 단서를 한발 물러나 바라보면 서로 관계없어 보이던 일이 이어지기도 하는 고슴도치예요.",
    "strength": "너무 빨리 결론을 낸 자리에서 다른 가능성을 한 가지 더 떠올려요.",
    "watch": "생각하는 동안 조용해져서 함께 일하는 사람은 언제 답을 받을 수 있는지 모를 수 있어요.",
    "tip": "바로 대답하기 어려울 때는 ‘오늘 세 시까지 한 번 살펴보고 말해줄게요’라고 알려 보세요. 그 사이 메모에 가능한 답을 두 줄만 적어두면 돌아오기 쉬워요."
  }
];

const questions = [
  [
    "수리점에 도착",
    "문 앞에 길을 잃은 손님이 서 있다. 가장 먼저 할 일은?",
    [
      "밖이 추웠겠다며 따뜻한 자리를 내준다.",
      "어디서부터 길이 꼬였는지 물어본다.",
      "종이와 펜을 꺼내 손님에게 약도를 그려준다.",
      "숨을 고를 때까지 곁에서 잠깐 기다린다."
    ]
  ],
  [
    "첫 번째 의뢰",
    "별 모양 간판이 반으로 갈라졌다. 어떻게 도울까?",
    [
      "간판에 어떤 추억이 있는지 주인에게 묻는다.",
      "조각을 맞춰 보고 어떤 부분이 비는지 정리한다.",
      "작은 종이 조각을 대서 접합부터 시험한다.",
      "벽에 떨어진 그림자를 보고 새 모양을 상상한다."
    ]
  ],
  [
    "팀 채팅",
    "한 시간 뒤에 모두 모이기로 했는데 한 명이 늦는다고 한다.",
    [
      "늦은 사람 몫의 간식도 챙기자고 한다.",
      "먼저 할 수 있는 일과 같이 할 일을 나눈다.",
      "기다리는 동안 필요한 재료를 직접 꺼내 둔다.",
      "문이 열릴 때까지 주변 상점을 잠깐 둘러본다."
    ]
  ],
  [
    "갈림길",
    "약속 장소로 가는 골목이 공사 중이다. 어떻게 움직일까?",
    [
      "같이 걷던 사람이 오래 걸어도 괜찮은지 묻는다.",
      "지도에서 돌아가는 길 두 개를 비교한다.",
      "큰길 쪽으로 한 블록 걸으면서 통로를 찾아본다.",
      "담장 너머 들리는 소리를 따라 다른 골목을 본다."
    ]
  ],
  [
    "점심시간",
    "수리점에서 딱 30분을 자유롭게 쓸 수 있다면?",
    [
      "혼자 점심 먹는 동료에게 같이 앉자고 한다.",
      "오후에 끝낼 일 하나를 골라 작은 순서를 짠다.",
      "남은 재료로 책상에 둘 고리를 하나 만든다.",
      "창 가까운 자리에 앉아 한동안 밖을 바라본다."
    ]
  ],
  [
    "바뀐 주문",
    "거의 완성했는데 손님이 다른 색을 부탁한다.",
    [
      "마음에 걸린 부분을 편하게 말해 달라고 한다.",
      "정해진 색과 바꿔도 되는 부분을 먼저 확인한다.",
      "남는 조각에 새 색을 칠해서 바로 보여준다.",
      "빛이 달라지는 창가에 두고 두 색을 다시 본다."
    ]
  ],
  [
    "하루가 끝날 때",
    "오늘 받은 쪽지 중 가장 기억에 남을 한 줄은?",
    [
      "‘먼저 말 걸어줘서 마음이 놓였어요.’",
      "‘당신이 순서를 잡아줘서 다 끝냈어요.’",
      "‘직접 보여주니 무슨 말인지 알겠어요.’",
      "‘잠깐 나가보자는 말 덕분에 아이디어가 났어요.’"
    ]
  ],
  [
    "퇴근길",
    "다음 날 문을 열기 전에 한 가지를 준비한다면?",
    [
      "힘들었던 동료에게 건넬 한 줄짜리 쪽지.",
      "일이 몰릴 때도 찾을 수 있는 우선순위 목록.",
      "재료가 부족할 때 써 볼 새로운 수리 샘플.",
      "잠깐 바깥을 보고 올 조용한 산책길."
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
 const title = '캐릭터 성격 테스트';
 const url = document.querySelector('link[rel=canonical]').href;
 const text = '나와 닮은 캐릭터는 ' + $('type').textContent + '!';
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
       title:'나와 닮은 캐릭터는 ' + $('type').textContent + '!',
       description:'캐릭터 성격 테스트 · 나도 해보기',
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
