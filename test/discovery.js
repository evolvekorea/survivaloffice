(() => {
  const $ = selector => document.querySelector(selector);
  const canonical = $('link[rel="canonical"]').href;
  const id = new URL(canonical).pathname.split('/')[2];
  const title = $('meta[property="og:title"]').content.split(/[·|]/)[0].trim();
  const tools = $('.so-tools');
  const modern = Boolean($('#begin'));
  const game = id === 'spot-difference';
  const start = $('#begin, #start-btn, #startButton, #startBtn');
  const outcome = modern ? $('#result') : game ? $('#finishScreen') :
    id === 'candy' ? $('article.result') : $('#result-screen, #resultScreen, #result-container, #result');
  const visible = el => !!el && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
  if (!tools || !start || !outcome) return;
  const track = (event, extra = {}) => window.gtag?.('event', event, {content_id:id, ...extra});
  const status = document.createElement('p');
  status.setAttribute('role','status');
  const heading = document.createElement('strong');
  const tip = document.createElement('p');
  const actions = document.createElement('div');
  actions.className = 'so-actions';
  tools.append(heading,tip,actions,status);
  const first = document.querySelector('body > .so-first');
  const invite = new URLSearchParams(location.search).get('challenge');
  const labels = [...document.querySelectorAll('.so-preview strong')].map(el => el.textContent);
  const friend = labels.find((_,i) => invite === 'r'+i);
  if (invite === 'friend' || friend) {
    const banner = document.createElement('p');
    banner.className = 'so-invite';
    banner.textContent = friend ? '친구의 결과는 ‘'+friend+'’! 나는 어떤 유형일까요?' : '친구가 도전장을 보냈어요. 이번엔 내 차례!';
    ($('.so-title') || $('h1')).after(banner);
  }
  let started = false, completed = false;
  let result = '', caption = '', picture = '', variant = -1;
  function getResult() {
    const bucket = $('#result-image')?.dataset.bucket;
    const row = bucket && [...document.querySelectorAll('[data-bucket]')].find(el => el.tagName === 'LI' && el.dataset.bucket === bucket);
    const img = modern ? $('#portrait') : outcome.querySelector('#result-image, #img, #resultImage, #resultLeafImage');
    const art = modern && img?.tagName === 'DIV' ? 'card-'+outcome.dataset.type+'.webp' : img?.getAttribute('src');
    const fallback = $('meta[property="og:image"]').content;
    const url = new URL(art && !art.startsWith('data:') && !art.startsWith('blob:') ? art : fallback,canonical);
    picture = url.hostname.replace(/^www\./,'') === 'survivaloffice.com' ? url.pathname : new URL(fallback).pathname;
    result = modern ? $('#type').textContent : row ? row.querySelector('strong').textContent :
      game ? $('#finishTitle').textContent+' · '+$('#finalTime').textContent :
      id === 'mi' && typeof window.currentScore === 'number' ? '미룬이 점수 '+window.currentScore+'점' :
      id === 'egenteto' ? (picture.includes('egenteto') ? '에겐과 테토 반반' : picture.includes('egen') ? '에겐 유형' : '테토 유형') :
      id.startsWith('eyetest') ? title+' 통과' :
      id === 'mentalmath1' ? '암산 테스트 전부 정답!' :
      id === 'candy' && window.currentMbti ? window.currentMbti+' 캔디' :
      outcome.querySelector('#resultName, #result-name, #level-name, #result-text')?.textContent.trim() ||
      (img?.alt && !/^(결과|result)/i.test(img.alt) ? img.alt.replace(/ 결과$/,'') : title);
    variant = labels.indexOf(result);
    caption = modern ? $('#desc').textContent : row ? row.querySelector('p').textContent :
      outcome.querySelector('#resultDesc,#resultDescription,#result-description,#result-desc')?.textContent.trim() || '';
    heading.textContent = row || id === 'candy' ? result : '';
    tip.textContent = row ? caption : '';
    if (id === 'hsp') caption = $('#level-desc').textContent;
    if (friend) heading.textContent = friend === result ? '친구와 같은 유형이에요!' : '친구는 '+friend+' · 나는 '+result;
    if (game) {
      try {
        const best = localStorage.getItem('spot-best-v1');
        if ($('#finishTitle').textContent === '전부 찾았어요' && (!best || $('#finalTime').textContent < best)) {
          localStorage.setItem('spot-best-v1',$('#finalTime').textContent);
          heading.textContent = '나의 최고 기록을 갱신했어요!';
        } else if (best) heading.textContent = '나의 최고 기록 '+best;
      } catch {}
    }
  }
  if (game) {
    try { const best = localStorage.getItem('spot-best-v1'); if (best) $('#so-best').textContent = '나의 최고 기록 '+best; } catch {}
  }
  function check() {
    if (!started && !completed) return;
    if (visible(outcome) && started && !completed) {
      completed = true;
      document.body.classList.remove('so-answering');
      getResult();
      tools.hidden = false;
      if (id.startsWith('eyetest')) outcome.scrollIntoView({block:'center'});
      track(game ? 'game_complete' : 'test_complete', game ? {success:$('#finishTitle').textContent === '전부 찾았어요'} : {});
    } else if (!visible(outcome) && (completed || (started && visible(start) && !game))) {
      completed = started = false;
      document.body.classList.remove('so-answering');
      tools.hidden = true;
      status.replaceChildren();
      if (first) first.hidden = false;
    }
  }
  const observer = new MutationObserver(check);
  for (const el of [outcome,start,start.closest('section,article,#start-screen')].filter(Boolean)) {
    observer.observe(el,{attributes:true, attributeFilter:['style','hidden','class']});
  }
  document.addEventListener('click', event => {
    const el = event.target.closest('button,a');
    if (!el) return;
    if (el === start || (game && el.id === 'restartButton')) {
      requestAnimationFrame(() => {
        if (!game && visible(start) && !visible(outcome)) return;
        started = true;
        document.body.classList.add('so-answering');
        completed = false;
        tools.hidden = true;
        status.replaceChildren();
        if (first) first.hidden = true;
        track(game ? 'game_start' : 'test_start', {source:friend || invite === 'friend' ? 'challenge' : 'page'});
        if (!invite && document.referrer && Date.now() < Date.parse("2027-01-02T00:00:00+09:00")) {
          import('/home-cards.mjs').then(m => m.trackHomeStart()).catch(() => {});
        }
        check();
      });
    }
    if (el.closest('.so-related')) track('related_click',{destination:el.pathname});
    if (!modern && el.matches('#share-kakao,#shareKakao,#shareBtn')) track('share_click',{method:'kakao'});
  }, true);

  function button(text,handler) {
    const b=document.createElement('button');
    b.type='button';
    b.textContent=text;
    b.addEventListener('click',handler);
    actions.append(b);
  }
  async function share(challenge) {
    const method = challenge ? 'challenge' : 'link';
    track('share_click',{method});
    const url = challenge ? canonical+'?challenge='+(variant >= 0 ? 'r'+variant : 'friend') : canonical;
    const text = (result === title ? title : '내 결과는 '+result+'!')+(challenge ? ' 너도 도전해 볼래?' : '');
    const notice = modern && !challenge ? $('#share-status') : status;
    const message = title+'\n'+text+'\n'+url;
    notice.replaceChildren();
    if (navigator.share) {
      try {
        await navigator.share({title,text,url});
        track('share',{method,content_type:'quiz_or_game',item_id:id});
        return;
      } catch(e) { if (e.name==='AbortError') return; }
    }
    try {
      await navigator.clipboard.writeText(message);
      notice.textContent = challenge ? '도전 링크를 복사했어요. 친구에게 보내 보세요.' : '결과와 링크를 복사했어요.';
      track('share_copy',{method});
    } catch {
      const field = document.createElement('textarea');
      field.readOnly = true;
      field.value = message;
      field.setAttribute('aria-label','공유할 내용');
      notice.textContent = '아래 내용을 복사해 주세요.';
      notice.append(field);
      field.select();
    }
  }
  if (modern) {
    $('#share').onclick = () => share(false);
    $('#share-kakao').onclick = () => {
      track('share_click',{method:'kakao'});
      const link = {webUrl:canonical,mobileWebUrl:canonical};
      const sdk = window.Kakao;
      const notice = $('#share-status');
      notice.replaceChildren();
      try {
        if (!sdk.isInitialized()) sdk.init('eee6c2e01641161de9f217ba99c6a0da');
        sdk.Share.sendDefault({
          objectType:'feed',
          content:{title:'내 결과는 '+result+'!',description:title+' · '+caption.slice(0,64),imageUrl:new URL(picture,canonical).href,link},
          buttons:[{title:'내 유형도 알아보기',link}]
        });
      } catch { notice.textContent = '카카오톡을 열지 못했어요. 링크로 공유해 주세요.'; }
    };
  } else button('결과 공유하기',()=>share(false));
  button('친구에게 도전장 보내기',()=>share(true));
  button('스토리 이미지 저장',async event => {
    const btn=event.currentTarget;
    btn.disabled=true;
    try {
      const {makeStory}=await import('/test/story-card.mjs');
      const blob=await makeStory({title,result,caption,picture});
      const link=document.createElement('a');
      link.href=URL.createObjectURL(blob);
      link.download=id+'-story.png';
      link.textContent='이미지 다시 열기';
      link.target='_blank';
      status.textContent='인스타그램 스토리용 이미지가 준비됐어요. ';
      status.append(link);
      link.click();
      track('story_save');
      setTimeout(()=>{URL.revokeObjectURL(link.href);link.remove();},120000);
    } catch { status.textContent='이미지를 만들지 못했어요. 링크로 공유해 주세요.'; }
    finally { btn.disabled=false; }
  });
})();
