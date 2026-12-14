// Compose locally. User answers, photos and results are never uploaded.
export async function makeStory({title,result,caption,picture}) {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1920;
  const c = canvas.getContext('2d');
  function box(x,y,w,h,r,fill) {
    c.beginPath();
    c.roundRect(x,y,w,h,r);
    c.fillStyle=fill;
    c.fill();
  }
  const font = (size,weight=700) => { c.font=weight+' '+size+'px system-ui, sans-serif'; };
  function text(value,y,size,lines,color='#153d37') {
    c.fillStyle=color;
    c.textAlign='center';
    font(size);
    const rows=[];
    let line='';
    for (const word of value.split(/\s+/)) {
      const next=line ? line+' '+word : word;
      if (line && c.measureText(next).width>800) {rows.push(line);line=word;}
      else line=next;
    }
    if(line) rows.push(line);
    rows.slice(0,lines).forEach((s,i)=>c.fillText(s+(i===lines-1 && rows.length>lines ? '…':''),540,y+size*1.35*i,810));
  }
  const gradient=c.createLinearGradient(0,0,1080,1920);
  gradient.addColorStop(0,'#14594d');
  gradient.addColorStop(1,'#0b302e');
  box(0,0,1080,1920,0,gradient);
  c.strokeStyle='#ffffff14'; c.lineWidth=2;
  for(let i=0;i<1920;i+=64){c.beginPath();c.moveTo(0,i);c.lineTo(1080,i);c.moveTo(i,0);c.lineTo(i,1920);c.stroke();}
  box(72,194,936,1460,52,'#fffaf0');
  box(408,169,264,54,18,'#e3f58c');
  text('SURVIVAL OFFICE',305,32,1);
  text(title,396,55,1);
  const art = new Image();
  art.src=picture;
  await art.decode();
  const scale=Math.min(808/art.width,740/art.height);
  const w=art.width*scale,h=art.height*scale;
  c.save();
  box(540-w/2,854-h/2,w,h,34,'#fff');
  c.clip();
  c.drawImage(art,540-w/2,854-h/2,w,h);
  c.restore();
  text(result,1310,61,1);
  text(caption || '친구에게 도전장을 보내고 결과를 비교해 보세요.',1390,36,3,'#475852');
  box(195,1540,690,82,42,'#e3f58c');
  text('나도 도전하기   ↗   survivaloffice.com',1595,33,1);
  return new Promise((resolve,reject)=>canvas.toBlob(b=>b ? resolve(b) : reject(new Error('PNG')), 'image/png'));
}
