const types = [
  {
    "image": "observe.webp",
    "name": "잎을 읽는 관찰파",
    "alt": "창가에서 아이보리 카디건을 입은 사람이 화분에 돋은 작은 잎을 살펴보는 그림",
    "description": "커피가 식는 동안 창가에 서서 어제와 다른 곳이 없는지 보는 사람이에요. 새잎이 나오기 전 봉긋해진 줄기나 잎이 기울기 시작한 방향을 먼저 알아차려요. 새 화분을 사러 가서도 살아온 자국이 있는 잎에 정이 가요.",
    "strength": "매일 보던 식물에서도 달라진 부분을 알아보고, 손을 대기 전에 한 번 더 살펴요.",
    "watch": "작은 변화가 보일 때마다 화분 자리나 관리 방법을 바꾸면 원래 어떤 변화였는지 비교하기 어려울 수 있어요.",
    "tip": "같은 잎을 같은 자리에서 한 번 찍고 며칠 뒤 다시 찍어 보세요. 그 사이에 바꾼 것이 있다면 사진에 메모 한 줄을 붙여 보세요."
  },
  {
    "image": "journal.webp",
    "name": "화분 일기 기록파",
    "alt": "나무 책상에서 작은 화분의 사진 두 장을 비교하며 노트에 잎을 그리는 사람",
    "description": "식물을 데려온 날짜나 첫 새잎이 나온 날을 메모해두는 사람이에요. 지난 사진을 다시 보다가 새잎이 며칠 전부터 고개를 내밀고 있었다는 걸 알아차리는 순간이 좋아요. 며칠 집을 비울 때 어디까지만 부탁할지도 명확히 전하는 편이에요.",
    "strength": "시간이 지나 흐릿해진 기억을 사진이나 간단한 기록으로 되짚을 수 있어요.",
    "watch": "기록을 완벽하게 채우려 하면 분량이 일이 되고, 노트의 날짜만 보고 지금 눈앞의 식물 상태를 지나칠 수도 있어요.",
    "tip": "이번 주에는 화분 하나만 골라 ‘오늘 눈에 띈 점’ 한 줄만 남겨 보세요. 달력에 날짜가 비어 있어도 다음에 보인 것부터 적으면 돼요."
  },
  {
    "image": "layout.webp",
    "name": "창가 배치 연구파",
    "alt": "햇살이 드는 창가에서 키가 다른 화분 사이에 청록색 화분을 옮기는 사람",
    "description": "같은 화분도 높은 선반에 둘 때와 낮은 창틀에 둘 때 잎 모양이 다르게 보여요. 자리가 바뀌면 새로 꾸민 방처럼 보이는 맛에, 빈 모서리나 오후에 빛이 닿는 곳을 유심히 보는 편이에요.",
    "strength": "물건을 늘리지 않고도 높이와 여백을 바꿔 식물이 잘 보이는 자리를 찾아요.",
    "watch": "방이 보기 좋아지면 그 자리가 식물에 어떤지도 충분히 살피기 전에 화분을 한꺼번에 옮기기 쉬워요.",
    "tip": "바꿔 보고 싶은 자리를 오전과 오후에 한 번씩 보세요. 화분 하나만 옮겨 그 자리에서 며칠 동안 빛과 잎 상태를 살피면 이전 자리와 비교하기 쉬워요."
  },
  {
    "image": "share.webp",
    "name": "작은 화분 나눔 메이트",
    "alt": "동네 작업실에서 두 사람이 뿌리가 보이는 작은 유리병 화분을 건네는 그림",
    "description": "새잎이 펴지면 이름표보다 먼저 떠오르는 사람이 있어요. ‘네가 준 애가 이렇게 컸어’ 하며 사진을 보내고, 식물을 처음 키우는 친구의 고민도 같이 들어줘요. 누가 건넸는지가 잎 모양만큼 오래 기억나는 편이에요.",
    "strength": "식물 이야기를 주고받으면서 혼자였으면 지나쳤을 변화와 경험을 함께 기억해요.",
    "watch": "선물하는 마음이 앞서면 상대가 화분을 둘 자리나 돌볼 여유가 있는지 묻는 걸 잊을 수 있어요.",
    "tip": "식물을 건네기 전에 ‘창가에 빈자리가 있어?’라고 가볍게 물어보세요. 직접 쓰는 관리 메모가 있다면 길게 복사하기보다 관찰할 점 하나를 골라 함께 건네보세요."
  }
];

const questions = [
  [
    "첫 화분을 고를 때",
    "작은 식물 가게에 들렀다. 어떤 화분에 먼저 손이 갈까?",
    [
      "새잎이 막 올라와 자라는 모습이 궁금한 화분.",
      "이름과 키워온 기록을 함께 볼 수 있는 화분.",
      "집 창틀에 올려두는 모습이 바로 그려지는 화분.",
      "친구가 ‘나도 키워봤어’라며 얘기해준 화분."
    ]
  ],
  [
    "집에 온 첫날",
    "화분을 집에 들여놓고 가장 먼저 하고 싶은 일은?",
    [
      "잎과 줄기를 찬찬히 보며 지금 모습을 익힌다.",
      "데려온 날과 그날 찍은 사진을 저장한다.",
      "방을 둘러보며 화분이 어울리는 자리를 골라본다.",
      "식물을 키우는 친구에게 새 식구 사진을 보낸다."
    ]
  ],
  [
    "평일 아침",
    "출근 준비 중 5분이 남았다. 화분 쪽으로 가면 뭘 할까?",
    [
      "어제 접혀 있던 새잎이 얼마나 폈는지 본다.",
      "며칠 전 찍은 사진을 찾아 오늘과 비교한다.",
      "아침 햇살에 화분 그림자가 닿는 곳을 본다.",
      "친구가 보내준 자기 화분 사진에 답한다."
    ]
  ],
  [
    "잎 하나가 달라졌다",
    "평소보다 한 잎이 축 늘어져 보인다. 무엇부터 확인할까?",
    [
      "같은 줄기의 다른 잎도 달라졌는지 본다.",
      "최근 상태와 관리 내용을 적어둔 메모를 찾는다.",
      "그 자리에 드는 햇빛이나 바람이 달라졌는지 본다.",
      "비슷한 경험이 있는 사람에게 뭘 먼저 봤는지 묻는다."
    ]
  ],
  [
    "창가를 정리하는 날",
    "창틀에서 책 두 권을 빼자 작은 자리가 생겼다. 뭘 해볼까?",
    [
      "평소 잘 안 보이던 화분을 올려 잎을 가까이 본다.",
      "화분 사진을 일정한 구도로 찍는 자리로 정한다.",
      "키가 낮은 화분을 놓고 옆 화분과 높이를 맞춘다.",
      "친구에게 받은 작은 화분을 올려둔다."
    ]
  ],
  [
    "오래된 화분",
    "오랜만에 처음 들인 식물을 들여다본다. 무엇이 가장 기억에 남을까?",
    [
      "첫 잎이 노랗게 변했을 때 바로 옆에서 올라오던 새잎.",
      "첫 사진과 지금 사진을 나란히 봤을 때의 차이.",
      "이사한 집 창가에 처음 놓았던 순간.",
      "그 식물을 주면서 친구가 해줬던 이야기."
    ]
  ],
  [
    "친구의 첫 식물",
    "친구가 첫 화분을 샀다며 사진을 보냈다. 어떤 말을 먼저 건넬까?",
    [
      "‘아래쪽에 작은 새잎 하나 보이는데, 나중에 어떻게 될지 궁금하다.’",
      "‘오늘이 첫날이니까 사진을 저장해두면 비교하기 좋아.’",
      "‘집에 어디 둘 거야? 창가 사진도 보고 싶다.’",
      "‘우리 다음에 각자 화분 사진 들고 만나자.’"
    ]
  ],
  [
    "한 계절이 지나서",
    "나에게 이 화분을 키우는 재미는 무엇일까?",
    [
      "보던 잎에서 내가 먼저 변화를 알아보는 순간.",
      "한동안 쌓인 사진을 보며 자란 시간을 떠올리는 일.",
      "자리가 달라지면서 방의 분위기까지 변하는 느낌.",
      "식물 덕분에 친구나 동료와 나눌 이야기가 생기는 일."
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
 const title = '반려식물 성향 테스트';
 const url = document.querySelector('link[rel=canonical]').href;
 const text = '내 반려식물 성향은 ' + $('type').textContent + '!';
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
       title:'내 반려식물 성향은 ' + $('type').textContent + '!',
       description:'반려식물 성향 테스트 · 나도 해보기',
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
