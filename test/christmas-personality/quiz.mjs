const types = [
  {
    "image": "fox.webp",
    "name": "식탁을 차리는 여우",
    "alt": "초록 조끼를 입고 솔잎으로 크리스마스 식탁을 꾸미는 여우",
    "description": "친구들은 “어쩜 딱 맞춰 다 따뜻하지?” 하고 놀라요. 손님이 신발을 벗는 순간에 맞춰 오븐 타이머를 맞춰 둔 사람은 따로 있죠. 당신은 여유로운 저녁을 미리 준비해 두는 여우예요.",
    "strength": "할 일이 엉키기 전에 순서를 정해요. 늦는 친구가 있어도 같이 케이크를 자를 방법을 금방 찾죠.",
    "watch": "시간표에서 10분만 벗어나도 마음이 급해져, 정작 내가 준비한 음식을 서서 먹곤 해요.",
    "tip": "파티 전에 꼭 지키고 싶은 순간을 하나만 정해 보세요. 촛불을 다 같이 끄기로 했다면 식사 시간은 조금 느슨해도 괜찮아요."
  },
  {
    "image": "otter.webp",
    "name": "숟가락 마이크 수달",
    "alt": "빨간 스웨터를 입고 나무 숟가락을 마이크 삼아 노래하는 수달",
    "description": "캐럴 전주만 들어도 손에 든 숟가락이 마이크가 돼요. 웃긴 건 노래를 끝까지 부르지도 못한다는 것. 친구들이 후렴을 먼저 뺏어 가니까요. 어색한 자리에 첫 웃음을 꺼내는 수달이에요.",
    "strength": "잘 모르는 사이에도 함께 웃을 구실을 만들어요. 케이크가 기울어져 와도 그 자리에서 이름을 지어 주죠.",
    "watch": "잠깐 조용해지면 뭘 더 해야 할 것 같아요. 가끔은 다들 음식이 맛있어서 말이 없는 건데도요.",
    "tip": "첫 곡은 직접 고르고 다음 곡은 옆 사람에게 맡겨 보세요. 조용히 듣고 싶은 친구에게는 박수만 쳐도 되는 자리를 남겨 주세요."
  },
  {
    "image": "bear.webp",
    "name": "두 손 가득 코코아 곰",
    "alt": "겨자색 니트를 입고 따뜻한 코코아를 내미는 곰",
    "description": "친구가 “난 아무거나”라고 하면 작년에 우유 대신 두유를 찾던 장면부터 떠올라요. 요란한 인사보다 손 시린 친구 앞에 따뜻한 잔을 슬쩍 밀어 두는 곰이에요.",
    "strength": "모두가 선물 뜯는 데 정신이 팔려도 혼자 포장지를 주워 담는 사람을 알아봐요. 그 곁에 조용히 앉아 주죠.",
    "watch": "남은 케이크를 나눠 주고 나서야 내 몫이 없다는 걸 깨닫기도 해요. 그러다 집에 가는 길에 조금 서운해져요.",
    "tip": "이번에는 가장 먹고 싶은 한 조각을 먼저 골라 보세요. “이건 내 거!”라고 말하면 친구들도 당신의 취향을 기억할 수 있어요."
  },
  {
    "image": "rabbit.webp",
    "name": "한 장을 남기는 토끼",
    "alt": "푸른 카디건을 입고 창가에서 즉석 사진을 바라보는 흰 토끼",
    "description": "단체 사진보다 다 같이 초를 불다가 웃음이 터진 바로 다음 장면이 더 마음에 들어요. 남들이 지나친 표정과 한마디를 오래 기억했다가 잊을 만할 때 꺼내 주는 토끼예요.",
    "strength": "소란스러운 자리에서도 작은 변화를 잘 봐요. 그날 흘러나온 곡 한 소절로 겨울밤을 통째로 떠올리게 해요.",
    "watch": "좋은 장면을 담는 데 집중하다 보면 사진첩 안에 내 얼굴만 빠져 있을 때가 많아요.",
    "tip": "올해는 타이머를 켜고 친구들 사이에 들어가 보세요. 사진을 보낼 때 오늘 제일 웃겼던 말 한 줄을 붙이면 다들 한 번 더 웃을 거예요."
  }
];

const questions = [
  [
    "파티 초대장",
    "크리스마스 홈파티 단톡방이 열렸어요. 내가 제일 먼저 올릴 말은?",
    [
      "“다들 몇 시에 와? 음식 나올 시간 맞춰 볼게.”",
      "“올해도 양말 제일 웃긴 사람 뽑자!”",
      "“못 먹는 음식 있으면 나한테 살짝 알려 줘.”",
      "“작년 이맘때 찍은 사진 찾았다. 이거 기억나?”"
    ]
  ],
  [
    "퇴근길",
    "약속 장소까지 딱 한 정거장. 가방 안에서 달그락거리는 건?",
    [
      "케이크 자를 칼과 여분의 접시",
      "반짝이는 루돌프 머리띠 네 개",
      "손이 찬 친구에게 줄 작은 보온병",
      "필름을 새로 넣은 즉석 카메라"
    ]
  ],
  [
    "초인종",
    "친구 집에 도착했더니 트리 전구가 절반만 켜져요. 나는?",
    [
      "불이 들어오는 쪽을 거실로 돌린다",
      "어두운 쪽에 얼굴을 대고 유령 흉내를 낸다",
      "한참 꾸몄을 친구에게 예쁜 장식을 콕 집어 칭찬한다",
      "불이 은은한 쪽에 종이별을 걸어 그림자를 본다"
    ]
  ],
  [
    "첫 손님",
    "처음 보는 친구의 동료가 어색하게 서 있어요. 어떻게 말을 걸까요?",
    [
      "“저랑 같이 접시 좀 놓아 주실래요?”",
      "“산타 모자랑 사슴뿔 중에 하나 고르셔야 해요!”",
      "“밖에 추웠죠? 따뜻한 거 한 잔 드릴까요?”",
      "“방금 이 노래 따라 부르셨죠? 저도 좋아해요.”"
    ]
  ],
  [
    "저녁 식탁",
    "배달 온 케이크가 한쪽으로 기울었어요. 내 첫 반응은?",
    [
      "“잠깐 냉장고에 넣자. 크림이 굳으면 자르기 편해.”",
      "“올해 케이크 제목은 눈사태입니다!”",
      "“가져오느라 고생했지? 일단 앉아서 먹자.”",
      "“이 모양은 내년에 얘기해도 못 믿겠다. 한 장만!”"
    ]
  ],
  [
    "선물 교환",
    "똑같이 포장한 선물 네 개. 어떻게 나눠야 재밌을까요?",
    [
      "번호표를 뽑아서 차례대로 하나씩",
      "캐럴 한 소절이 끝날 때마다 옆으로 돌리기",
      "각자 받고 싶은 선물을 말하고 서로 바꿀 기회 주기",
      "익명으로 쓴 카드만 읽고 누가 준비했는지 맞히기"
    ]
  ],
  [
    "밤 열한 시",
    "캐럴이 끝나고 잠깐 조용해진 거실. 이때 나는?",
    [
      "막차 시간을 확인하고 같이 갈 사람을 찾는다",
      "빈 숟가락을 들고 앙코르 공연을 시작한다",
      "소파에서 졸고 있는 친구에게 담요를 건넨다",
      "창가에 맺힌 김 위에 오늘 날짜를 적는다"
    ]
  ],
  [
    "다음 날 아침",
    "어제 파티를 마치고 받은 메시지 중 가장 오래 남을 말은?",
    [
      "“네 덕분에 이번엔 다 같이 앉아서 먹었어.”",
      "“어제 네 생각나서 지하철에서 혼자 웃었다.”",
      "“나 사실 어제 좀 힘들었는데, 너랑 있으니 편했어.”",
      "“네가 보내 준 그 사진, 내 배경 화면으로 해 놨어.”"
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
 if ($('quiz').getBoundingClientRect().top < 0) $('quiz').scrollIntoView({block:'start'});
 $('question').focus({preventScroll:true});
}
function result() {
 const counts = types.map((_, i) => picks.filter(p => p === i).length);
 const most = Math.max(...counts);
 // A tie goes to the most recent pick among the leaders.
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
