const types = [
  {
    "image": "craft.webp",
    "name": "한 땀을 즐기는 의상 제작형",
    "alt": "작업대에서 보랏빛 망토 가장자리를 손바느질하는 의상 제작자",
    "description": "행사 전날 작업대 위에서 옷의 마지막 실밥을 정리할 때 마음이 제일 뜁니다. 비슷한 천도 실제로 주름을 잡아보면 느낌이 달라서, 머릿속에 있던 의상이 눈앞의 물건으로 바뀌는 과정에 빠져요.",
    "strength": "옷감이나 장식이 장면의 분위기를 어떻게 바꾸는지 잘 알아차려요. 집에 있는 재료로도 그 느낌을 살릴 방법을 찾아요.",
    "watch": "눈에 잘 띄지 않는 곳까지 손보다 보면 의상을 입고 편하게 움직이는지 확인할 시간이 모자랄 수 있어요.",
    "tip": "다음 의상은 브로치나 망토처럼 한 부분만 직접 만들어 보세요. 완성 전에 입고 앉거나 팔을 들어보면 사진에서 보이지 않는 불편까지 고칠 수 있어요."
  },
  {
    "image": "stage.webp",
    "name": "캐릭터로 살아보는 무대 몰입형",
    "alt": "주황색 망토를 두른 사람이 조명이 비치는 무대에서 팔을 펼치는 그림",
    "description": "의상을 입자마자 캐릭터라면 어떻게 걸어 들어올지 생각해요. 무대든 친구 앞이든, 시선이 향하는 곳과 잠깐의 멈춤으로 성격이 드러나는 순간이 제일 짜릿해요.",
    "strength": "복잡한 설정을 늘어놓지 않아도 동작 두세 개로 어떤 인물인지 느끼게 해요.",
    "watch": "멋진 장면을 욕심내다 보면 이동 동선이나 망토가 발에 걸리는지 놓칠 수 있어요.",
    "tip": "첫 무대라면 입장, 인사, 마지막 포즈를 넣은 15초 동작부터 만들어 보세요. 실제 의상을 입고 찍어 보면 불편한 부분과 관객에게 잘 보이는 자세를 함께 찾을 수 있어요."
  },
  {
    "image": "frame.webp",
    "name": "빛으로 이야기를 만드는 촬영형",
    "alt": "행사장 창가에서 카메라로 하늘색 망토를 입은 참가자를 촬영하는 사람",
    "description": "의상이 완성되면 곧바로 ‘어디에서 찍으면 이 인물처럼 보일까?’를 생각해요. 같은 옷과 포즈도 창문 그림자나 카메라 높이 하나로 전혀 다른 장면이 되는 게 재미있어요.",
    "strength": "배경과 주인공 사이에 남겨 둘 공간을 잘 찾아요. 촬영하는 사람과 포즈를 잡는 사람이 원하는 분위기를 말로 맞추는 데도 능해요.",
    "watch": "완벽한 한 컷을 고집하면 촬영 시간이 길어져 함께하는 사람의 체력이 먼저 떨어질 수 있어요.",
    "tip": "촬영 전에 원하는 분위기를 한 문장으로 맞추고 꼭 찍을 컷을 두 장만 정해 보세요. 현장에서 다른 참가자를 찍거나 사진을 공개할 때는 먼저 동의를 구해 주세요."
  },
  {
    "image": "team.webp",
    "name": "친구와 세계를 만드는 팀 코스형",
    "alt": "색이 다른 망토를 입은 친구들이 서로의 의상을 정리하며 웃는 그림",
    "description": "혼자 완벽하게 준비한 날보다, 모두의 의상을 처음 한 자리에 모아 놓은 날이 더 선명해요. 각자 다른 역할을 맡아도 공통 색이나 소품 하나로 한 팀처럼 보이는 순간을 좋아해요.",
    "strength": "하고 싶은 역할이 겹치거나 준비 속도가 달라도, 각자 즐길 자리를 찾도록 대화를 이어가요.",
    "watch": "여럿의 준비를 챙기다 보면 비용이나 일정이 부담되는 사람의 말을 듣기 전에 일을 맡길 수 있어요.",
    "tip": "첫 팀 코스는 공통 색 하나와 각자 쓸 수 있는 예산만 합의해 보세요. 행사 전 짧게 만나 함께 서 보고, 당일 쉬는 시간과 모일 장소도 정해두면 편해요."
  }
];

const questions = [
  [
    "단체방에 뜬 제안",
    "친구가 다음 행사에 코스프레로 가보자고 한다. 제일 기대되는 건?",
    [
      "천이랑 단추를 사서 의상의 한 부분부터 만들어 보는 일.",
      "캐릭터 특유의 인사나 걸음걸이를 해보는 일.",
      "어떤 조명과 배경에서 찍을지 떠올리는 일.",
      "친구들이 고른 배역이 한자리에 모이는 순간."
    ]
  ],
  [
    "준비할 시간은 한 시간",
    "퇴근하고 딱 한 시간이 비었다. 오늘은 무엇부터 할까?",
    [
      "가슴 장식의 모양을 그리고 종이로 먼저 만들어 본다.",
      "캐릭터가 나타나 인사하는 짧은 장면을 연습한다.",
      "집 근처에서 의상 색이 잘 살아날 배경을 찾아본다.",
      "친구들과 준비 사진을 나누고 빠진 역할이 있는지 본다."
    ]
  ],
  [
    "리허설 사진",
    "처음 의상을 입어봤다. 가장 먼저 확인하는 건?",
    [
      "움직여도 매듭과 장식이 제자리에 있는지.",
      "표정과 몸짓만 봐도 어떤 캐릭터처럼 느껴지는지.",
      "사진으로 찍었을 때 의상과 배경이 잘 어울리는지.",
      "일행끼리 나란히 섰을 때 각자의 색이 잘 보이는지."
    ]
  ],
  [
    "한 번만 다시",
    "의상이나 동선 하나를 바꿀 수 있다면 어느 쪽이 끌릴까?",
    [
      "대충 넘어갔던 망토 가장자리를 제대로 마감한다.",
      "등장할 때 캐릭터를 바로 보여줄 몸짓을 넣는다.",
      "빛이 얼굴에 더 부드럽게 닿는 위치를 찾아본다.",
      "각자 할 일이 한 사람에게 몰리지 않게 다시 나눈다."
    ]
  ],
  [
    "행사 한가운데",
    "잠깐 여유가 생겼다. 무엇을 하고 싶을까?",
    [
      "창작 부스를 돌며 다른 사람들은 재료를 어떻게 썼는지 본다.",
      "무대에서 짧은 동작으로 객석을 사로잡는 장면을 본다.",
      "촬영 가능한 곳에서 배경이 깔끔한 자리를 찾아본다.",
      "일행과 만나서 각자 재밌게 본 걸 얘기한다."
    ]
  ],
  [
    "뜻밖의 변수",
    "예정했던 공간을 쓰기 어렵다. 무엇으로 아쉬움을 달랠까?",
    [
      "실내에서도 편한 차림으로 소품에 들어간 디테일을 구경한다.",
      "작게라도 캐릭터 대사와 포즈를 친구에게 보여준다.",
      "다른 자리에 빛이 드는지 살피고 한 컷을 새로 구상한다.",
      "일행이 하고 싶은 걸 하나씩 물어보고 같이 움직인다."
    ]
  ],
  [
    "사진을 보내온 친구",
    "집에 오자 친구가 행사 사진을 보냈다. 첫 반응은?",
    [
      "천 끝에 바느질한 부분, 저렇게 보이니까 뿌듯하다.",
      "저때 표정이 딱 생각한 인물이었네.",
      "빛이랑 배경이 맞아서 장면이 영화처럼 나왔다.",
      "다 같이 멋 부리다가 웃음 터진 이 사진이 제일 좋다."
    ]
  ],
  [
    "다음번의 재미",
    "한 번 더 코스프레를 한다면, 꼭 해보고 싶은 건?",
    [
      "만들어 본 적 없는 소품 하나를 완성한다.",
      "한 장면을 제대로 연기해서 기억에 남긴다.",
      "의상 분위기에 꼭 맞는 빛과 장소를 찾아 찍는다.",
      "친구들과 큰 주제 하나를 골라 각자의 버전을 만든다."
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
 const title = '코스프레 성향 테스트';
 const url = document.querySelector('link[rel=canonical]').href;
 const text = '나의 코스프레 성향은 ' + $('type').textContent + '!';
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
       title:'나의 코스프레 성향은 ' + $('type').textContent + '!',
       description:'코스프레 성향 테스트 · 나도 해보기',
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
