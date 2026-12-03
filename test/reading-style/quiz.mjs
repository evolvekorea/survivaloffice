const types = [
  {
    "image": "story.webp",
    "name": "한 장만 더 읽는 몰입파",
    "alt": "저녁 열차 안에서 붉은 옷을 입은 사람이 창가에 앉아 책을 읽는 그림",
    "description": "몇 장만 읽으려다 어느새 내려야 할 역에 도착해요. 인물이 내린 선택이 마음에 걸리면 책을 덮고 나서도 ‘그때 다른 말을 했다면?’ 하고 뒷이야기를 상상해요. 긴 책도 이야기에 들어가면 남은 쪽수가 덜 중요해져요.",
    "strength": "인물이 무엇을 원하고 왜 망설이는지 오래 붙들고 읽어요. 줄거리를 다 잊은 뒤에도 마음이 움직인 장면은 선명하게 떠올라요.",
    "watch": "다음 일이 궁금해 속도가 붙으면 앞에서 천천히 쌓아둔 복선이나 인물의 작은 변화가 눈에 안 들어올 때가 있어요.",
    "tip": "다음에 ‘한 장만 더’ 읽고 싶을 때, 책갈피를 꽂기 전에 앞에서 나온 작은 단서 하나만 떠올려 보세요. 끝까지 읽은 뒤 어디서 이어졌는지 다시 찾아보는 재미가 생겨요."
  },
  {
    "image": "sentence.webp",
    "name": "책갈피가 쌓이는 문장 수집가",
    "alt": "남색 카디건을 입은 사람이 펼친 책에 붉은 책갈피를 끼우는 그림",
    "description": "눈에 걸리는 문장을 만나면 읽는 속도가 느려져요. 비슷한 마음이어도 어떻게 말하느냐에 따라 전혀 다른 느낌이 드는 게 좋고, 앞뒤 문단보다 한 문장이 먼저 떠오를 때가 있어요.",
    "strength": "막연했던 느낌에 어울리는 말을 찾고, 짧은 글에서도 말의 온도나 리듬을 잘 느껴요.",
    "watch": "마음에 걸린 문장만 따로 저장하면 책 속에서 누가 어떤 사정으로 한 말이었는지 놓치기 쉬워요.",
    "tip": "표시한 문장 하나 옆에 ‘왜 지금 이 말에 멈췄지?’라고 적어 보세요. 다음 달 같은 문장을 읽었을 때 그때의 마음도 함께 떠올릴 수 있어요."
  },
  {
    "image": "question.webp",
    "name": "책에서 책으로 가는 질문 탐색가",
    "alt": "도서관 책상에서 한 권을 읽다가 다른 참고 책에 손을 뻗는 사람",
    "description": "책을 읽다 ‘이건 왜 이렇게 됐지?’ 하는 순간이 재미있어요. 처음 보는 동네나 시대가 나오면 지도나 다른 책을 찾아보고, 잠깐 길을 벗어났다가 원래 문장으로 돌아오면 더 넓게 보이는 느낌을 좋아해요.",
    "strength": "책에서 건진 질문을 다른 자료와 연결하고, 한 권을 여러 갈래로 읽는 방법을 찾아요.",
    "watch": "새로 궁금해진 것을 그때그때 찾아보다 보면 처음 읽던 책의 흐름이 끊길 수 있어요.",
    "tip": "궁금한 게 생기면 바로 검색하기 전에 여백에 질문만 적어보세요. 한 장을 다 읽고 나서도 남아 있는 질문 하나를 찾아보면 읽기의 흐름을 지킬 수 있어요."
  },
  {
    "image": "talk.webp",
    "name": "책 덮고 연락하는 대화파",
    "alt": "작은 카페에서 두 사람이 책을 사이에 두고 이야기를 나누는 그림",
    "description": "인상 깊은 장면에서 ‘이건 누구한테 꼭 얘기하고 싶다’는 생각이 들어요. 같은 인물에 대해 친구와 의견이 다르면 어느 쪽이 맞는지 따지기보다, 왜 다르게 읽혔는지가 궁금해져요.",
    "strength": "자기 생각을 말로 풀어내고 다른 사람의 해석을 들으면서, 혼자 읽었을 때 보지 못한 면을 발견해요.",
    "watch": "추천해야겠다는 생각이 너무 앞서면, 상대가 요즘 어떤 책을 읽고 싶은지 물어보는 걸 잊을 수 있어요.",
    "tip": "책을 추천하는 대신 스포일러 없는 질문 하나부터 건네 보세요. ‘너라면 그날 먼저 연락했을 것 같아?’처럼 이야기를 열면 읽은 사람도, 아직 안 읽은 사람도 답할 수 있어요."
  }
];

const questions = [
  [
    "서점 한 바퀴",
    "낯선 책이 가지런히 놓인 테이블 앞이다. 어떤 책을 먼저 열어볼까?",
    [
      "첫 장부터 어떤 일이 벌어질지 궁금한 소설.",
      "아무 데나 펼쳐도 한 문장쯤 간직하고 싶은 책.",
      "평소 알쏭달쏭했던 주제를 파고드는 책.",
      "같이 읽으면 얘기가 길어질 것 같은 책."
    ]
  ],
  [
    "딱 15분",
    "약속까지 15분이 남아 읽던 책을 꺼냈다. 무엇부터 할까?",
    [
      "책갈피를 뽑고 곧장 인물의 다음 행동을 읽는다.",
      "전에 밑줄 친 문단을 다시 천천히 읽고 넘긴다.",
      "남겨둔 질문 한 가지를 다시 확인하고 이어 읽는다.",
      "친구가 먼저 읽고 좋았다는 장면을 찾아본다."
    ]
  ],
  [
    "중간에서 멈췄다",
    "예상과 다른 장면이 나온다. 어떤 반응에 가장 가까울까?",
    [
      "‘그 일이 이렇게 이어진다고?’ 하며 다음 장을 편다.",
      "표현이 마음에 남아 방금 본 문장을 두 번 읽는다.",
      "이 장면의 배경을 더 알면 어떻게 읽힐지 궁금해진다.",
      "친구라면 이 인물 편을 들지 물어보고 싶어진다."
    ]
  ],
  [
    "퇴근길 메모",
    "책을 잠깐 덮어야 한다. 어디까지 읽었는지 표시할 때 무얼 남길까?",
    [
      "다음에 바로 몰입할 수 있게 방금 무슨 일이 있었는지 짧게 적는다.",
      "잊기 싫은 표현 한 줄을 기록한다.",
      "나중에 확인하고 싶은 낯선 단어 하나에 표시한다.",
      "누군가와 나누고 싶은 장면에 작은 종이를 끼워둔다."
    ]
  ],
  [
    "한 권을 덮은 밤",
    "마지막 장을 덮은 뒤 가장 하고 싶은 건?",
    [
      "마음에 걸린 인물의 그다음 하루를 상상한다.",
      "내가 가장 오래 머문 문장으로 한 번 돌아간다.",
      "다음에 읽어볼 책을 마지막 참고 목록에서 찾아본다.",
      "읽은 친구에게 ‘넌 결말 어땠어?’라고 보낸다."
    ]
  ],
  [
    "독서 모임의 질문",
    "모임에서 한 사람씩 질문할 차례다. 무엇을 묻고 싶을까?",
    [
      "‘어느 순간부터 이 인물 편이 됐어요?’",
      "‘책갈피를 한 군데만 꽂는다면 어디예요?’",
      "‘이 책에서 더 찾아보고 싶은 이야기가 있었어요?’",
      "‘오늘 들은 얘기 중 내 생각과 가장 달랐던 건 뭐예요?’"
    ]
  ],
  [
    "한 달이 지났다",
    "책을 다시 보니 어떤 기억이 가장 먼저 돌아올까?",
    [
      "주인공이 마음을 정할 때 보였던 표정과 장면.",
      "왜 그렇게 마음에 걸렸는지 아직도 모르겠는 한 문장.",
      "책 때문에 처음 알게 돼서 이어서 찾아본 이야기.",
      "같이 읽은 사람과 한참 얘기했던 날."
    ]
  ],
  [
    "다음에 읽을 책",
    "다음 한 권으로 어떤 경험을 다시 해보고 싶을까?",
    [
      "주말 한나절을 잊을 만큼 깊이 빠지는 경험.",
      "나도 써보고 싶은 말투를 한 문장 만나는 경험.",
      "하나의 질문에서 전혀 다른 세계로 이어지는 경험.",
      "한 권을 읽고 각자 다른 얘기를 꺼내는 경험."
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
 const title = '독서 성향 테스트';
 const url = document.querySelector('link[rel=canonical]').href;
 const text = '내 독서 성향은 ' + $('type').textContent + '!';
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
       title:'내 독서 성향은 ' + $('type').textContent + '!',
       description:'독서 성향 테스트 · 나도 해보기',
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
