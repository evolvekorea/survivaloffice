'use strict';

const $ = id => document.getElementById(id);
const slug = 'santa-delivery';
const inviteUrl = document.querySelector('link[rel=canonical]').href + '?challenge=friend';
function track(name, extra = {}) {
  gtag('event', name, {content_id: slug, ...extra});
}

$('invite').hidden = !invited;
if (invited && performance.getEntriesByType('navigation')[0]?.type === 'navigate'
    && !document.referrer.startsWith(location.origin + '/')) {
  // Only count entries for which the visit can be deduplicated.
  try {
    const key = 'challenge_visit:' + slug;
    if (!sessionStorage.getItem(key)) {
      sessionStorage.setItem(key, '1');
      track('challenge_visit');
    }
  } catch {}
}

const ctx = document.querySelector('canvas').getContext('2d');
ctx.scale(3, 3);
const sky = new Image(), sled = new Image();
sky.src = 'night.webp';
sled.src = 'sled.webp';
Promise.all([sky.decode(), sled.decode()]).then(() => {
  $('start').textContent = invited ? '친구 기록에 도전하기' : '배달 시작하기';
  $('start').disabled = false;
}).catch(() => {
  $('start').textContent = '그림 다시 불러오기';
  $('start').onclick = () => location.reload();
  $('start').disabled = false;
});

const bestKey = slug + ':best';
let best = 0;
try { best = Number(localStorage.getItem(bestKey)) || 0; } catch {}
const points = n => n.toLocaleString('ko-KR') + '점';
$('best').textContent = points(best);

const roofs = [65, 180, 295], total = 12, rim = 260;
let phase = 'start', sent, score, hits, perfect, streak, chain;
let x, direction, drift, target, now, last, elapsed, parcel, aligned;
const aimError = () => Math.abs(x + drift - target);
const height = () => 122 + Math.sin(now * 3) * 3;

function stats() {
  $('score').textContent = points(score);
  $('left').textContent = total - sent + '개';
  $('streak').textContent = streak + '회';
}

function next() {
  const options = roofs.filter(v => v !== target);
  target = options[Math.floor(Math.random() * options.length)];
  // Wind blows outwards at the side chimneys so that every shot is reachable.
  const side = Math.sign(target - 180) || (Math.random() < .5 ? -1 : 1);
  drift = side * (sent < 4 ? 0 : sent < 8 ? 22 : 36);
  $('wind').textContent = !drift ? '바람 없음' :
    (drift < 0 ? '← 왼쪽' : '오른쪽 →') + (sent < 8 ? ' 약풍' : ' 강풍');
  $('hint').textContent = drift ? '바람만큼 밀려요! 점선 끝을 보세요' : '점선 끝을 별이 뜬 굴뚝에 맞추세요';
  $('feedback').textContent = '';
  $('drop').removeAttribute('aria-disabled');
  aligned = null;
  phase = 'aim';
}

function show(id) {
  for (const part of ['welcome', 'play', 'finish']) $(part).hidden = part !== id;
  $('deck').scrollIntoView({block:'start'});
}

function start() {
  if (phase !== 'start' && phase !== 'finish') return;
  score = sent = hits = perfect = chain = streak = now = 0;
  direction = 1;
  x = 54;
  target = undefined;
  $('manual').hidden = true;
  $('notice').textContent = '';
  show('play');
  stats();
  next();
  track('game_start', {source: invited ? 'challenge' : 'page'});
  if (!invited && document.referrer && Date.now() < Date.parse("2027-01-02T00:00:00+09:00")) {
    import('/home-cards.mjs').then(m => m.trackHomeStart()).catch(() => {});
  }
  last = performance.now();
  requestAnimationFrame(frame);
}

function drop() {
  if (phase !== 'aim') return;
  parcel = {x, y: height(), error: aimError()};
  phase = 'fall';
  elapsed = 0;
  $('drop').classList.remove('aligned');
  $('drop').setAttribute('aria-disabled', 'true');
  $('drop').textContent = '배달 중…';
}

function land() {
  sent++;
  if (parcel.error <= 30) {
    const center = parcel.error <= 10;
    const earned = (center ? 150 : 100) + Math.min(5, streak) * 10;
    hits++;
    if (center) perfect++;
    chain = Math.max(chain, ++streak);
    score += earned;
    $('feedback').textContent = (center ? '정중앙!' : '배달 성공!') + ' +' + earned;
  } else {
    streak = 0;
    $('feedback').textContent = '아깝다!';
  }
  stats();
  elapsed = 0;
  phase = 'feedback';
}

function finish() {
  phase = 'finish';
  const record = score > best;
  best = Math.max(score, best);
  let saved = true;
  try { localStorage.setItem(bestKey, String(best)); } catch { saved = false; }
  $('badge').textContent = hits === total ? '전설의 북극 특급' :
    hits >= 8 ? '별빛 배달의 달인' : hits >= 4 ? '눈꽃 우편 배달부' : '첫 출근한 꼬마 산타';
  $('points').textContent = points(score);
  $('record').textContent = (record ? '신기록! ' : '') + '내 최고 기록 ' + points(best) + (saved ? '' : ' (이번 접속만)');
  $('hits').textContent = hits + ' / ' + total;
  $('perfect').textContent = perfect + '회';
  $('chain').textContent = chain + '회';
  $('advice').textContent = hits < 8 ? '점선 끝의 고리가 초록색으로 바뀌면 톡! 썰매가 돌아오길 기다려도 돼요.' :
    perfect === total ? '열두 번 모두 정중앙! 이 기록에 도전할 친구에게 초대장을 보내 보세요.' :
    '정중앙은 50점 추가! 연속 성공하면 한 번에 최대 50점을 더 받아요.';
  show('finish');
  $('points').focus({preventScroll:true});
  track('game_complete', {score});
}

$('start').onclick = $('restart').onclick = start;
$('stage').onclick = $('drop').onclick = drop;
document.addEventListener('keydown', e => {
  if (e.code === 'Space' && !['start','finish'].includes(phase)) {
    e.preventDefault();
    if (!e.repeat) drop();
  }
});
document.addEventListener('visibilitychange', () => { last = performance.now(); });

async function share(copy) {
  if (phase !== 'finish') return;
  const text = '산타 선물 배달 게임에서 ' + hits + '개 배달, ' + points(score) + '! 내 기록에 도전해 봐요.';
  const message = text + '\n' + inviteUrl;
  const native = !copy && !!navigator.share;
  track('share_click', {method: copy ? 'copy' : 'challenge'});
  $('notice').textContent = '';
  $('manual').hidden = true;
  try {
    if (native) await navigator.share({title:'산타 선물 배달 게임', text, url:inviteUrl});
    else {
      await navigator.clipboard.writeText(message);
      $('notice').textContent = '점수와 도전 링크를 복사했어요.';
    }
  } catch (e) {
    if (e.name === 'AbortError' || phase !== 'finish') return;
    $('notice').textContent = '아래 내용을 복사해 친구에게 보내세요.';
    $('manual').value = message;
    $('manual').hidden = false;
    $('manual').select();
  }
}
$('share').onclick = () => share(false);
$('copy').onclick = () => share(true);

// Scene coordinates are in 360 logical pixels regardless of screen density.
function box(x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}
function oval(x, y, rx, ry, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI*2);
  ctx.fill();
}
function star(x, y, size) {
  ctx.save();
  ctx.translate(x, y);
  ctx.shadowColor = '#ffad22';
  ctx.shadowBlur = size * 2;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? size * .5 : size;
    ctx.lineTo(r * Math.sin(i * Math.PI/5), -r * Math.cos(i * Math.PI/5));
  }
  ctx.closePath();
  ctx.strokeStyle = '#fff9c8';
  ctx.lineWidth = size * .13;
  ctx.stroke();
  ctx.fillStyle = '#ffd232';
  ctx.fill();
  ctx.restore();
}

function gift(x, y, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  box(-13,-9,26,22,3,'#053b51');
  box(-12,-7,24,18,2,'#0d9386');
  box(-10,-4,5,13,1,'#36c2aa');
  box(-14,-10,28,6,2,'#69e1ca');
  box(-3,-10,6,22,1,'#ffae26');
  box(-3,-10,3,21,1,'#ffe280');
  for (const d of [-1,1]) {
    ctx.save();
    ctx.rotate(d*.45);
    oval(d*2,-13,6,4,'#ffcb46');
    oval(d*2,-13,3,1.5,'#ac5123');
    ctx.restore();
  }
  oval(0,-11,3,3,'#fff39e');
  ctx.restore();
}

function chimney(cx) {
  const lit = target === cx;
  ctx.save();
  ctx.translate(cx, rim);
  if (lit) {
    const glow = ctx.createRadialGradient(0,0,5,0,0,70);
    glow.addColorStop(0,'#ffdd62f0');
    glow.addColorStop(1,'#ff992200');
    ctx.fillStyle = glow;
    ctx.fillRect(-70,-70,140,140);
  }
  box(-29,6,58,75,2,lit ? '#753028' : '#333754');
  for (let row = 0; row < 5; row++) {
    let left = -27;
    while (left < 26) {
      const width = Math.min(27-left, left === -27 && row%2 ? 12 : 26);
      box(left,14+row*12,width,10,1.5,lit ? '#d55539' : '#805060');
      box(left,14+row*12,width,2,1,lit ? '#ef8852' : '#a06c6f');
      left += width + 2;
    }
  }
  box(-35,0,70,16,4,lit ? '#983622' : '#553c57');
  box(-35,-6,70,15,6,lit ? '#ffba3b' : '#b6d8f5');
  box(-31,-4,62,10,5,'#1a1426');
  box(-36,5,72,6,3,'#fffefa');
  for (const i of [-34,-28,16,24]) box(i,6,7,i===24 ? 14 : 9,4,'#fffefa');
  if (lit) star(0,-31+Math.sin(now*5)*2,16);
  ctx.restore();
}

function paint() {
  ctx.drawImage(sky,0,-105,360,540);
  for (let i=0; i<60; i++) {
    oval((i*137 + now*7)%360,(i*93 + now*(10+i%11))%360,i%3*.5+.5,i%3*.5+.5,'#ffffffaa');
  }
  for (const cx of roofs) chimney(cx);
  box(0,329,360,40,0,'#193853');
  for (let i=0; i<15; i++) {
    const y = 325 + 3*Math.cos(i*2);
    oval(i*26,y+6,32,11,'#a3cbeb');
    oval(i*26,y,31,10,'#fffefd');
    oval(i*26+9,346,3,4,i%2 ? '#ed6054' : '#ffdd76');
  }

  ctx.save();
  ctx.translate(x,height()-46);
  ctx.scale(direction,1);
  ctx.drawImage(sled,-54,-36,108,72);
  ctx.restore();
  if (phase === 'aim') {
    for (let i=0; i<11; i++) {
      const t = (i + (now*4)%1)/11;
      oval(x+drift*t,height()+(rim-height())*t,2,2,aligned ? '#74ffe3' : '#fff9d8');
    }
    ctx.beginPath();
    ctx.ellipse(x+drift,rim,10,5,0,0,Math.PI*2);
    ctx.lineWidth = 3;
    ctx.strokeStyle = aligned ? '#5bffb1' : '#fff9de';
    ctx.stroke();
    gift(x,height(),Math.sin(now*5)*.08);
  } else if (phase === 'fall') {
    const t = elapsed/.43;
    gift(parcel.x+drift*t*t,parcel.y+(rim-parcel.y)*t*t,t*.2*direction);
  } else if (streak) {
    for (let i=0; i<9; i++) {
      const a = i*Math.PI/8, t = elapsed/.64;
      star(target+Math.cos(a)*60*t,rim-Math.sin(a)*85*t+15*t*t,(1-t)*7);
    }
  } else {
    gift(parcel.x+drift, rim + Math.min(42,elapsed*125),elapsed*4);
  }
}

function frame(time) {
  const dt = Math.max(0,Math.min(.05,(time-last)/1000));
  last = time;
  now += dt;
  elapsed += dt;
  x += direction * (110 + sent * 10) * dt;
  if (x >= 306 || x <= 54) {
    x = Math.min(306,Math.max(54,x));
    direction *= -1;
  }
  if (phase === 'fall' && elapsed >= .43) land();
  if (phase === 'feedback' && elapsed >= .64) {
    if (sent === total) return finish();
    next();
  }
  if (phase === 'aim' && aligned !== (aimError() <= 30)) {
    aligned = aimError() <= 30;
    $('drop').classList.toggle('aligned', aligned);
    $('drop').textContent = aligned ? '지금! 선물 떨어뜨리기' : '선물 떨어뜨리기';
  }
  paint();
  requestAnimationFrame(frame);
}
