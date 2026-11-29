const types = [
  {
    "image": "chant.webp",
    "name": "응원석 박자 대장",
    "alt": "야구장 관중석에서 붉은 옷을 입은 팬이 응원봉을 들고 환호하는 그림",
    "description": "첫 응원가가 나오면 몸이 먼저 반응해요. 응원봉을 들고 옆 사람과 박자를 맞추다 보면 낯선 관중도 잠깐 같은 편처럼 느껴져요. 연속 삼진 뒤에 나온 안타 하나에도 가장 먼저 박수를 보내는 타입이에요.",
    "strength": "기세가 꺾인 순간에도 작은 좋은 장면을 찾아 응원석 분위기를 살려요.",
    "watch": "함께 간 친구가 조용히 보고 싶을 때도 내 박자에 맞추고 있다고 생각하기 쉬워요.",
    "tip": "첫 직관인 친구와 간다면 응원가 하나만 같이 골라보세요. 처음 나올 때는 듣고, 두 번째에는 후렴만 같이 따라 해도 충분히 신나요."
  },
  {
    "image": "score.webp",
    "name": "한 줄 더 적는 기록파",
    "alt": "야구장을 내려다보며 노트에 경기 기록을 남기는 황갈색 옷 차림의 팬",
    "description": "홈런만큼 그전에 이어진 볼넷과 진루가 기억나요. 타순이 한 바퀴 돌면 같은 타자가 첫 타석과 어떻게 달라졌는지도 궁금해요. 다음 날 어제 경기 이야기를 할 때 몇 회에 흐름이 바뀌었는지 짚어주는 타입이에요.",
    "strength": "여러 플레이 사이에서 승부가 바뀐 이유를 찾아내요. 처음 보는 사람에게도 간단하게 설명할 수 있어요.",
    "watch": "매 장면을 다 적으려다가 눈앞에서 나온 수비나 관중의 환호를 놓칠 때가 있어요.",
    "tip": "다음 경기엔 ‘흐름이 바뀐 순간’ 딱 하나만 적어보세요. 경기장에서 직접 본 움직임 한 줄이면 나중에 되돌아보기 좋아요."
  },
  {
    "image": "snack.webp",
    "name": "간식 돌리는 직관 메이트",
    "alt": "청록색 야구장 관중석에서 친구 두 사람이 만두가 담긴 간식 상자를 나누는 그림",
    "description": "경기가 있는 날에는 누구와 갈지가 먼저 떠올라요. 옆자리 친구와 간식을 나눠 먹고, 친구가 놓친 장면에 ‘방금 엄청 잘 잡았어’라고 한마디 건네요. 점수는 잊어도 같이 웃었던 순간은 오래 기억하는 타입이에요.",
    "strength": "야구 룰을 잘 모르는 친구도 자기 방식으로 즐길 수 있게 챙겨요.",
    "watch": "대화와 간식에 집중하면 갑자기 시작되는 승부처가 지나가기도 해요.",
    "tip": "간식은 이닝 사이에 같이 나눠보세요. 돌아오는 길에 각자 가장 기억나는 플레이 하나를 고르면 직관 이야깃거리가 남아요."
  },
  {
    "image": "ninth.webp",
    "name": "9회말 몰입파",
    "alt": "밤 야구장 높은 관중석에서 모자를 가슴에 쥔 팬이 마지막 승부를 지켜보는 그림",
    "description": "한 점 차에 주자가 나가면 자연스럽게 말수가 줄어요. 타자만 보는 대신 주자가 다음 베이스로 움직이는지, 수비가 한 발씩 어디로 가는지 눈에 들어와요. 마지막 아웃카운트가 올라갈 때까지 흐름을 놓치고 싶지 않은 타입이에요.",
    "strength": "승부가 팽팽한 순간에 다른 소리가 들려도 중요한 움직임을 잘 봐요.",
    "watch": "결과가 아쉬우면 즐거웠던 앞 이닝마저 잘 떠오르지 않을 수 있어요.",
    "tip": "경기가 끝나면 점수 얘기 전에 오늘 끝까지 보길 잘했다고 느낀 플레이 하나를 떠올려 보세요. 이기고 진 날 모두 기억에 남는 장면이 생겨요."
  }
];

const questions = [
  [
    "입장 직후",
    "처음 간 야구장에서 자리를 잡았다. 어디에 눈이 갈까?",
    [
      "응원단이 박수로 호흡을 맞추는 곳.",
      "선수 이름과 타순이 뜨는 전광판.",
      "친구와 뭘 나눠 먹을지 고를 수 있는 매점.",
      "타석과 베이스가 한눈에 들어오는 각도."
    ]
  ],
  [
    "1회 첫 타석",
    "친구가 휴대폰을 꺼낸다. 첫 사진으로 뭘 찍자고 할까?",
    [
      "응원봉을 들고 함께 박수 치는 우리.",
      "오늘의 선발 명단과 경기장 전광판.",
      "자리에 앉기 전에 다 같이 찍는 인증샷.",
      "마운드에서 첫 공을 던지는 투수."
    ]
  ],
  [
    "3회초",
    "우리 팀 타자가 오래 버티다 볼넷을 골랐다. 어떤 반응이 먼저 나올까?",
    [
      "‘좋다!’ 외치고 다음 타자 응원가를 준비한다.",
      "앞에서 본 공이 몇 개였는지 세어본다.",
      "옆자리 친구에게 볼넷이 뭔지 한마디로 알려준다.",
      "출루한 타자가 1루에서 얼마나 떨어져 서는지 본다."
    ]
  ],
  [
    "이닝 교대",
    "경기가 잠깐 쉬어 간다. 지금 하고 싶은 건?",
    [
      "응원단 동작을 보고 다음 박자를 맞춰본다.",
      "지난 이닝 출루 순서를 노트에 정리한다.",
      "친구들과 간식을 꺼내 골고루 돌린다.",
      "다음 이닝에 나올 투수의 몸 푸는 동작을 본다."
    ]
  ],
  [
    "6회말",
    "앞 타자가 살아 나가자 다음 타자가 들어선다. 가장 기대하는 순간은?",
    [
      "응원가 후렴을 관중석 전체가 같이 부르는 때.",
      "다음 타자의 타석이 앞선 타석과 달라지는 때.",
      "옆자리 친구가 처음으로 스스로 응원에 끼는 때.",
      "주자와 수비가 동시에 방향을 바꾸는 때."
    ]
  ],
  [
    "8회 한 점 차",
    "팽팽한 순간, 친구가 ‘지금 뭐가 제일 재밌어?’라고 묻는다.",
    [
      "‘박수 소리가 점점 커지는 거!’",
      "‘몇 이닝째 이어진 투수와 타자의 흐름.’",
      "‘같이 봐서 계속 얘기할 게 생기는 거.’",
      "‘공 하나에 바로 분위기가 바뀌는 거.’"
    ]
  ],
  [
    "마지막 아웃카운트",
    "딱 한 장면만 돌려볼 수 있다면?",
    [
      "안타 뒤에 모두 자리에서 벌떡 일어난 순간.",
      "득점으로 이어진 주루와 다음 타석 장면.",
      "같이 간 사람들이 한꺼번에 웃은 순간.",
      "마지막 타구가 글러브에 들어가기까지의 몇 초."
    ]
  ],
  [
    "집에 가는 길",
    "오늘 경기를 떠올리게 할 기념품을 고른다면?",
    [
      "경기 내내 박자를 맞췄던 응원봉.",
      "내가 적은 짧은 경기 기록지.",
      "친구가 나눠 준 간식 상자와 함께 찍은 사진.",
      "9회에 손에 꼭 쥐고 있던 야구 모자."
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
 const title = '야구 응원 스타일 테스트';
 const url = document.querySelector('link[rel=canonical]').href;
 const text = '내 야구 응원 스타일은 ' + $('type').textContent + '!';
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
       title:'내 야구 응원 스타일은 ' + $('type').textContent + '!',
       description:'야구 응원 스타일 테스트 · 나도 해보기',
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
