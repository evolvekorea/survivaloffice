const types = [
  {
    "image": "steady.webp",
    "name": "같은 길이 좋은 꾸준파",
    "alt": "겨울 아침에 붉은 바람막이를 입고 공원 길을 한 바퀴 도는 사람",
    "description": "평소 달리던 길의 첫 벤치가 보이면 몸이 한결 가벼워져요. 이 길이 얼마나 걸릴지 알고 있으니 퇴근 후에도 신발을 꺼내기 편해요. 비슷한 하루를 여러 번 보내면서 어제보다 여유로웠던 순간을 알아차려요.",
    "strength": "할 일이 많은 날에도 크게 준비하지 않고 익숙한 방식으로 시작해요.",
    "watch": "쉬는 날에도 정해둔 계획을 채워야 한다는 생각이 들면 달리기가 할 일처럼 느껴질 수 있어요.",
    "tip": "시간이 빠듯한 날에는 같은 길을 산책으로 돌아보세요. 익숙한 장소를 다른 속도로 지나가면 평소 못 보던 게 눈에 들어와요."
  },
  {
    "image": "records.webp",
    "name": "어제의 나와 뛰는 기록파",
    "alt": "저녁 운동장 트랙 옆에서 손목시계를 확인하는 남색 바람막이 차림의 러너",
    "description": "같은 거리를 달려도 오늘은 어느 구간이 유난히 길게 느껴졌는지 궁금해요. 러닝 앱에 남은 예전 기록을 열어보고, 시간이 조금씩 쌓이는 걸 보는 재미로 다시 신발을 신어요.",
    "strength": "막연히 잘 달렸다는 느낌을 구체적인 장면과 숫자로 기억하고, 지난번과 달라진 점을 찾아요.",
    "watch": "매번 지난 기록을 넘기려다 보면 그날의 여유나 달리는 재미가 뒷전이 될 수 있어요.",
    "tip": "기록을 남길 때 시간 옆에 ‘오늘 가장 편했던 구간’도 한 줄 적어보세요. 숫자에서 빠지는 경험까지 기억할 수 있어요."
  },
  {
    "image": "route.webp",
    "name": "갈림길이 반가운 탐험파",
    "alt": "겨울 갈대가 늘어선 강변 갈림길을 달리며 굽은 새 길을 바라보는 사람",
    "description": "늘 지나던 난간 너머 작은 길을 보면 한번 가보고 싶어져요. 약속 없는 아침에는 처음 보는 풍경 덕분에 시간이 금방 가요. 기록보다 다리 밑에서 본 노을이나 강가로 내려가는 계단이 먼저 기억나요.",
    "strength": "낯선 코스에서도 달리는 이유를 발견해, 반복되던 달리기에 새로운 재미를 찾아요.",
    "watch": "새 길을 따라가다 보면 돌아갈 거리나 시간을 늦게 생각할 때가 있어요.",
    "tip": "새로운 길을 고를 땐 돌아오는 지점 하나를 미리 정해 보세요. 마음에 들었던 풍경 한 곳을 사진이나 지도에 남겨두면 다시 찾아가기 쉬워요."
  },
  {
    "image": "crew.webp",
    "name": "같이 뛰면 신나는 메이트",
    "alt": "겨울 강변에서 친구 세 명이 대화하며 나란히 달리는 그림",
    "description": "혼자 준비할 땐 미루다가 ‘오늘 같이 뛸래?’라는 메시지에 신발부터 신어요. 제일 가벼웠던 순간을 떠올려 보면 함께 웃거나 이야기를 나눈 구간인 경우가 많아요.",
    "strength": "먼저 말을 걸고 서로 다른 페이스를 맞추면서, 처음 나오는 친구도 어색하지 않게 도와요.",
    "watch": "일행을 따라가다 보면 내가 하고 싶었던 거리나 속도가 무엇이었는지 뒤로 미룰 때가 있어요.",
    "tip": "같이 뛰기 전에 ‘오늘은 얘기하면서 가고 싶어’처럼 바라는 속도를 먼저 말해보세요. 각자 달린 뒤 같은 곳에서 만나도 함께한 기분이 들어요."
  }
];

const questions = [
  [
    "운동화 앞에서",
    "시간이 난 토요일 아침이다. 어떤 생각이 들면 신발을 신게 될까?",
    [
      "늘 돌던 공원 한 바퀴면 아침이 개운해질 것 같다.",
      "지난번 기록과 비교해보고 싶은 구간이 떠오른다.",
      "강 건너 보이던 산책로를 오늘은 가보고 싶다.",
      "친구가 근처에서 가볍게 뛰자고 연락했다."
    ]
  ],
  [
    "달리기 시작",
    "익숙한 길에서 달리기 시작했다. 처음 무엇을 할까?",
    [
      "평소처럼 첫 벤치가 나올 때까지 가볍게 달린다.",
      "앱이나 시계로 달리기 시간을 재기 시작한다.",
      "오늘은 어디에서 옆길로 빠질지 둘러본다.",
      "같이 달리는 사람에게 오늘 기분이 어떤지 묻는다."
    ]
  ],
  [
    "길이 갈라진다",
    "오른쪽은 늘 가던 길, 왼쪽은 처음 보는 길이다. 뭘 고를까?",
    [
      "늘 가던 길. 오늘은 익숙한 흐름이 좋다.",
      "지난번과 같은 코스. 오늘 기록과 비교하고 싶다.",
      "처음 보는 길. 굽은 길 너머 풍경이 궁금하다.",
      "일행이 가보고 싶던 쪽을 먼저 물어본다."
    ]
  ],
  [
    "한 주가 바쁘다",
    "평소보다 시간이 없는 평일이다. 달리기를 어떻게 즐길까?",
    [
      "집 근처에 정해둔 짧은 코스를 한 바퀴 돈다.",
      "짧게 달린 시간도 별도로 남겨둔다.",
      "장 보러 가는 길에 새로 열린 산책로를 들러본다.",
      "친구에게 주말에 부담 없이 뛰자고 연락한다."
    ]
  ],
  [
    "달리기 끝",
    "신발 끈을 풀자마자 가장 하고 싶은 일이 뭘까?",
    [
      "늘 앉는 벤치에서 숨을 돌리며 오늘도 한 바퀴 돌았다고 생각한다.",
      "뛴 거리와 걸린 시간을 가볍게 확인한다.",
      "길에서 본 나무나 풍경의 사진을 저장한다.",
      "같이 달린 사람에게 오늘 좋았던 순간을 얘기한다."
    ]
  ],
  [
    "처음 뛰는 친구",
    "친구가 같이 뛰어보고 싶다고 한다. 무엇을 제안할까?",
    [
      "시작과 끝이 익숙한 동네 공원을 가볍게 돌자.",
      "오늘 뛴 시간을 남겨서 다음에 함께 보고 싶어.",
      "구경할 게 있는 강변 길에 같이 가보자.",
      "뛰다가 대화하기 힘들면 쉬어가면서 같이 가자."
    ]
  ],
  [
    "한 달 뒤",
    "한 달 동안 달린 날들을 떠올렸다. 무엇이 가장 기억날까?",
    [
      "바쁜 날도 익숙한 공원에 잠깐 나갈 수 있었던 일.",
      "같은 길이 지난달보다 조금 편해졌다는 점.",
      "어쩌다 들어선 길에서 발견한 새 풍경.",
      "함께 달린 덕분에 친해진 사람과 나눈 얘기."
    ]
  ],
  [
    "다음 러닝",
    "다음 달리기를 떠올릴 때 무엇이 가장 기다려질까?",
    [
      "출발 전에 이미 떠올릴 수 있는 익숙한 길.",
      "달리고 나면 확인할 수 있는 나만의 기록.",
      "다음 모퉁이에서 처음 보게 될 장면.",
      "같은 시간에 만나기로 한 사람."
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
 const title = '러닝 성향 테스트';
 const url = document.querySelector('link[rel=canonical]').href;
 const text = '내 러닝 성향은 ' + $('type').textContent + '!';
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
       title:'내 러닝 성향은 ' + $('type').textContent + '!',
       description:'러닝 성향 테스트 · 나도 해보기',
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
