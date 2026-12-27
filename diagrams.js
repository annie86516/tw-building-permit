// Local, illustrative examples. Actual limits and exemptions depend on the project.
function diagram(id) {
  if (!['area', 'escape', 'light'].includes(id)) return '';
  const css = `<style>
    .teach{container:lesson / inline-size;box-sizing:border-box;width:100%;min-width:0;margin:18px 0;color:#103d42;background:#f3f8f7;border:1px solid #d4e6e2;border-radius:14px;overflow:hidden;font-size:14px;line-height:1.6}
    .teach *{box-sizing:border-box}
    .teach .t-stage{display:grid;align-items:center;gap:8px;padding:12px 14px}
    .teach .t-art{display:block;margin:0 auto;width:100%;max-width:350px;height:auto;overflow:visible;color:#103d42}
    .teach .t-art text{font-family:inherit;font-size:13px;font-weight:600;fill:#103d42;letter-spacing:0}
    .teach .t-art .t-ochre{fill:#954514}
    .teach .t-panel{min-width:0;padding:5px 2px}
    .teach .t-pair,.teach .t-step{display:flex;align-items:center;justify-content:space-between;gap:10px}
    .teach .t-pair{font-size:14px;font-weight:650}
    .teach .t-pair output{font-size:18px;color:#08776e;font-weight:750;font-variant-numeric:tabular-nums}
    .teach .t-step{margin:7px 0 12px}
    .teach .t-step input[type=range]{min-width:0;flex:1;width:100%;height:34px;margin:0;padding:0;cursor:pointer;accent-color:#08776e}
    .teach button.t-btn{display:inline-flex;justify-content:center;align-items:center;gap:6px;min-height:36px;min-width:36px;padding:6px 10px;background:#fff;border:1px solid #adcfc7;border-radius:9px;box-shadow:none;color:#103d42;line-height:1.45;font:inherit;font-size:14px;font-weight:600;cursor:pointer}
    .teach button.t-btn:hover:not(:disabled){border-color:#08776e;background:#e2f3ef;color:#065f59}
    .teach button.t-btn:focus-visible,.teach .t-step input:focus-visible{outline:3px solid #00746b;outline-offset:3px}
    .teach .t-step button.t-btn{padding:0;width:36px;height:36px;font:500 21px/1 system-ui;flex:none}
    .teach button.t-btn:disabled{opacity:.45;cursor:default}
    .teach .t-stats{display:grid;grid-template-columns:1fr 1fr;gap:8px}
    .teach .t-value{padding:9px 10px;background:#fff;border:1px solid #daebe6;border-radius:9px;line-height:1.55}
    .teach .t-value span,.teach .t-value small{display:block;font-size:13px;color:#486560}
    .teach .t-value strong{display:block;color:#076d65;font-size:22px;font-weight:750;line-height:1.45;font-variant-numeric:tabular-nums}
    .teach .t-note{border-top:1px solid #d4e6e2;padding:10px 16px;font-size:13px;line-height:1.75;color:#365958;background:#edf5f3}
    .teach .t-key{display:flex;align-items:center;gap:9px;font-size:14px;line-height:1.5;margin:5px 0 9px}
    .teach .t-key::before{content:'';width:24px;flex:none;border-top:3px solid #08776e}
    .teach .t-key.t-bad::before{border-top:2px dashed #b45422}
    .teach .t-tools{display:flex;gap:7px;flex-wrap:wrap;margin-top:15px}
    .teach .t-tools .t-btn:first-child{background:#08776e;color:white;border-color:#08776e}
    .teach .t-tools .t-btn svg{height:15px;width:15px;flex:none}
    .teach .t-layer{transition:transform .23s ease,opacity .2s ease}
    .teach .t-layer.t-off{transform:translateY(-8px);opacity:0}
    .teach .t-compare[hidden]{display:none}
    @container lesson (min-width:490px){
      .teach .t-stage{grid-template-columns:1.23fr 1fr;gap:16px;padding:16px}
      .teach .t-note{padding:11px 18px}
    }
    @media(prefers-reduced-motion:reduce){
      .teach .t-layer{transition:none}
    }
    @media print{
      .teach{break-inside:avoid;print-color-adjust:exact}
      .teach .t-tools,.teach .t-step{display:none}
    }
  </style>`;
  const svg = (alt, contents) => `<svg class="t-art" viewBox="0 0 300 200" role="img" aria-label="${alt}" xmlns="http://www.w3.org/2000/svg">${contents}</svg>`;
  const range = (title, unit, min, max, val) => `
    <div class="t-pair"><span>${title}</span><output data-num>${val} ${unit}</output></div>
    <div class="t-step">
      <button type="button" class="t-btn" data-delta="-1" aria-label="減少 1 ${unit}">−</button>
      <input type="range" min="${min}" max="${max}" value="${val}" step="1" aria-label="${title}" aria-valuetext="${val} ${unit}" data-unit="${unit}">
      <button type="button" class="t-btn" data-delta="1" aria-label="增加 1 ${unit}">＋</button>
    </div>`;
  let art, panel, note, title;
  if (id === 'area') {
    title = '建蔽率與容積率試算';
    // 15 × 20 m parcel, 10 × 12 m footprint. Equal horizontal scales on both axes.
    const p = (x,y,z=0) => [132-7*x+7*y,186-2.6*(x+y)-z].map(n=>+n.toFixed(2)).join(',');
    const poly = (pts, fill, edge='#256b66', w=.9) => `<polygon points="${pts.map(v=>p(...v)).join(' ')}" fill="${fill}" stroke="${edge}" stroke-width="${w}" stroke-linejoin="round"/>`;
    const plan = (x,y,w,d,z,c,s) => poly([[x,y,z],[x+w,y,z],[x+w,y+d,z],[x,y+d,z]],c,s);
    let scene = plan(0,0,15,20,0,'#dceee8','#74aaa0');
    scene += `<path d="M27 147l105 39 140-52" fill="none" stroke="#80b8ae" stroke-width="2.3"/>
      <path d="M35 147l97 35.8 132-48.8-97-35.9Z" fill="none" stroke="#85aca7" stroke-dasharray="3 3" stroke-width=".85"/>`;
    scene += plan(1.9,4.6,10,12,0,'#badbd1','none');
    for (let i=0;i<6;i++) {
      const b=i*15, top=b+14;
      let layer=poly([[2.5,4,b],[12.5,4,b],[12.5,4,top],[2.5,4,top]],'#a3d5cb');
      layer+=poly([[2.5,4,b],[2.5,16,b],[2.5,16,top],[2.5,4,top]],'#589e96');
      for(let j=0;j<5;j++){
        const a=2.95+j*1.92;
        layer+=poly([[a,4,b+3],[a+1.24,4,b+3],[a+1.24,4,b+11],[a,4,b+11]],'#f6fcf9','#487f7a',.55);
      }
      for(let j=0;j<6;j++){
        const a=4.45+j*1.94;
        layer+=poly([[2.5,a,b+3],[2.5,a+1.28,b+3],[2.5,a+1.28,b+11],[2.5,a,b+11]],'#d0eee5','#216860',.55);
      }
      layer+=plan(2.4,3.9,10.2,12.2,top,'#f0b881','#8c623f');
      layer+=plan(2.87,4.37,9.26,11.26,top+.1,'#ffdfb8','#d49662');
      scene+=`<g class="t-layer${i<3?'':' t-off'}" data-floor="${i+1}">${layer}</g>`;
    }
    scene+=`<g fill="none" stroke="#426e6d" stroke-width="1.1"><path d="M68 28H90L148 96.5" data-roof-line/><circle cx="148" cy="96.5" r="2.7" fill="#103d42" data-roof-dot/>
      <path d="M233 143l17 24h35"/><circle cx="233" cy="143" r="2.6" fill="#08776e"/></g>
      <text x="13" y="22">每層</text><text x="13" y="40">120 m²</text>
      <text x="289" y="186" text-anchor="end">基地 300 m²</text>`;
    art=svg('立體樓層示意，基地 300 平方公尺，每層 120 平方公尺，共 3 層。',scene);
    panel=range('樓層數','層',1,6,3)+`<div class="t-stats" aria-live="polite" aria-atomic="true">
      <div class="t-value"><span>建蔽率</span><strong>40%</strong><small>120 ÷ 300</small></div>
      <div class="t-value"><span>容積率</span><strong data-result>120%</strong><small data-math>360 ÷ 300</small></div>
    </div>`;
    note='假設建築面積與每層樓地板面積均為 120 m²，且各層全數計入容積。加蓋一層時，建蔽率不變，容積率增加 40 個百分點。圖示未檢核基地可建上限。';
  } else if (id === 'escape') {
    title='避難步行路徑比較';
    const route='M44 58H90V146H214V107';
    const steps=Array.from({length:9},(_,i)=>`<path d="M193 ${51+i*7}h43"/>`).join('');
    art=svg('居室起點與樓梯之間有隔間。實線穿過門口，沿走廊轉彎至直通樓梯第一階。虛線會穿牆，不能作為步行距離。',`
      <path d="M14 17H286V179H14Z" fill="#fff"/>
      <path d="M15 108H285V178H15Z" fill="#ddeeea"/>
      <path d="M124 19H180V106H124Z" fill="#e4ebea"/>
      <path d="M193 51h43v56h-43zm45 0h36v56h-36z" fill="#e9f4f1"/>
      <g stroke="#789d98" fill="none" stroke-width="1">${steps}
        <path d="M238 51h36v56h-36zM238 58h36m-36 7h36m-36 7h36m-36 7h36m-36 7h36m-36 7h36m-36 7h36"/>
        <path d="M214 99V59m-4 5 4-5 4 5" stroke="#315b59" stroke-width="1.7"/>
      </g>
      <g stroke="#254e50" fill="none" stroke-width="4.5" stroke-linejoin="miter">
        <path d="M14 17H286V179H14ZM14 107H74M106 107H193M236 107H286M123 17V107M181 17V107"/>
      </g>
      <path d="M74 107V77M106 107a32 30 0 0 0-32-30" fill="none" stroke="#88aaa5" stroke-width="1.25"/>
      <path d="M193 107h43" stroke="#08776e" stroke-width="2.5"/>
      <text x="29" y="42">起點</text><text x="232" y="39" text-anchor="middle">直通樓梯</text>
      <text x="151.5" y="43" text-anchor="middle">隔間</text><text x="40" y="151" text-anchor="middle">走廊</text>
      <text x="226" y="131">第一階</text>
      <g class="t-compare">
        <path d="M44 58 214 107" stroke="#b45422" stroke-width="2.1" stroke-dasharray="5 4" fill="none"/>
        <circle cx="123" cy="80.8" r="10" fill="#ffebd9" stroke="#c47649"/>
        <path d="M119 77l8 8m-8 0 8-8" stroke="#a54416" stroke-width="2.7" stroke-linecap="round"/>
      </g>
      <path d="${route}" fill="none" stroke="#afdcd3" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="${route}" class="t-route" fill="none" stroke="#08776e" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="44" cy="58" r="5.5" stroke="#fff" stroke-width="2" fill="#08776e"/>
      <path d="M208.5 115 214 106l5.5 9z" fill="#08776e"/>
      <path d="M146 141l7 5-7 5" fill="none" stroke="#08776e" stroke-linecap="round" stroke-width="2.6"/>
    `);
    panel=`<div class="t-key">通過門口，沿走廊到樓梯</div>
      <div class="t-key t-bad">穿牆直線不可採用</div>
      <div class="t-tools">
        <button type="button" class="t-btn" data-replay><svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 16 16"><path d="M4 2 14 8 4 14Z" fill="currentColor"/></svg>播放動線</button>
        <button type="button" class="t-btn" data-compare aria-pressed="true">隱藏直線</button>
      </div>`;
    note='從居室任一點沿隔間後可通行的路徑量至直通樓梯第一階。若為安全梯，可量至進入樓梯間的防火門。此圖未按比例，實際距離上限須依用途、樓層與構造檢討。';
  } else {
    title='住宅居室採光試算';
    let hatch='';
    for(let x=1;x<189;x+=9){
      const a=Math.max(43,x),b=Math.min(188,x+44);
      if(a<b) hatch+=`M${a} ${168-(a-x)}L${b} ${168-(b-x)}`;
    }
    art=svg('落地窗正面示意。從地板面往上 75 公分內的窗面不列入採光面積。上方窗面須再核對有效採光範圍。',`
      <path d="M25 18H205V169H25Z" fill="#fff" stroke="#d1e3de" stroke-width="1.5"/>
      <path d="M43 32H188V124H43Z" fill="#cbebe4"/>
      <circle cx="153" cy="60" r="15" fill="#fff9e9"/>
      <path d="M44 101 62 88 85 103 112 82 152 103 175 84 188 94V124H44Z" fill="#a2d5ca"/>
      <path d="M43 110 82 99 113 115 151 104 188 110V124H43Z" fill="#74b8ab"/>
      <path d="M43 124H188V168H43Z" fill="#ffdfba"/>
      <path d="${hatch}" stroke="#d08a50" stroke-width="1" opacity=".75"/>
      <g fill="none" stroke="#214f50"><path d="M43 168V32H188V168" stroke-width="3.5"/><path d="M115 32V168" stroke-width="3"/><path d="M45 35H185V168H45Z" stroke-width="1"/></g>
      <path d="M14 169H282" stroke="#214f50" stroke-width="3"/>
      <path d="M17 124H206" fill="none" stroke="#a85824" stroke-width="1.8" stroke-dasharray="5 3"/>
      <path d="M192 124h24m-24 45h24m-7-45v45m-4-40 4-5 4 5m-8 35 4 5 4-5" stroke="#9c501d" stroke-width="1.35" fill="none"/>
      <path d="M151 81H201L214 66H282" fill="none" stroke="#287a70" stroke-width="1.25"/><circle cx="151" cy="81" r="3" fill="#08776e"/>
      <text x="249" y="44" text-anchor="middle">再核對有效</text><text x="249" y="60" text-anchor="middle">採光範圍</text>
      <text x="222" y="151" class="t-ochre">75 cm</text>
      <rect x="85" y="134" width="61" height="24" rx="5" fill="#fff2e2"/>
      <text x="115.5" y="151" text-anchor="middle" class="t-ochre">不計入</text>
      <text x="30" y="190">地板面</text>
    `);
    panel=range('居室樓地板面積','m²',8,48,24)+`<div class="t-value" aria-live="polite" aria-atomic="true">
      <span>所需最小採光面積</span><strong data-result>3 m²</strong><small data-math>24 m² ÷ 8</small>
    </div>`;
    note='住宅居室按樓地板面積的 1/8 試算。地板面以上 75 cm 內的窗或開口面積不得計入。上方窗面仍須依第 42 條核對有效採光範圍與折算條件。';
  }
  return `<div class="teach" data-lesson="${id}" role="group" aria-label="${title}">${css}<div class="t-stage">${art}<div class="t-panel">${panel}</div></div><div class="t-note">${note}</div></div>`;
}

function startDiagram(root) {
  const items=root.matches?.('.teach[data-lesson]')?[root]:root.querySelectorAll('.teach[data-lesson]');
  items.forEach(box=>{
    if(box.dataset.ready) return;
    box.dataset.ready='1';
    const find=sel=>box.querySelector(sel);
    const id=box.dataset.lesson;
    if(id==='escape'){
      const replay=find('[data-replay]'),toggle=find('[data-compare]'),route=find('.t-route');
      const reduced=()=>window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const compare=()=>{const active=toggle.getAttribute('aria-pressed')!=='true';
        toggle.setAttribute('aria-pressed',String(active));
        toggle.textContent=active?'隱藏直線':'顯示直線';
        find('.t-compare').toggleAttribute('hidden',!active);
      };
      toggle.addEventListener('click',compare);
      if(reduced() || !route.animate) replay.remove();
      else replay.addEventListener('click',()=>{
        route.getAnimations().forEach(animation=>animation.cancel());
        if(reduced()) return;
        const len=route.getTotalLength();
        route.animate([{strokeDasharray:String(len),strokeDashoffset:String(len)},{strokeDasharray:String(len),strokeDashoffset:'0'}],{duration:1800,easing:'ease-in-out'});
      });
      return;
    }
    const field=find('input[type=range]'),buttons=box.querySelectorAll('[data-delta]');
    function refresh(){
      const n=field.valueAsNumber;
      const text=n+' '+field.dataset.unit;
      field.setAttribute('aria-valuetext',text);
      find('[data-num]').textContent=text;
      buttons.forEach(b=>{b.disabled=Number(b.dataset.delta)<0?n<=Number(field.min):n>=Number(field.max);});
      if(id==='area'){
        box.querySelectorAll('[data-floor]').forEach(layer=>layer.classList.toggle('t-off',Number(layer.dataset.floor)>n));
        const y=141.5-n*15;
        find('[data-roof-dot]').setAttribute('cy',y);
        find('[data-roof-line]').setAttribute('d','M68 28H90L148 '+y);
        find('.t-art').setAttribute('aria-label',`立體樓層示意，基地 300 平方公尺，每層 120 平方公尺，共 ${n} 層。`);
        find('[data-result]').textContent=n*40+'%';
        find('[data-math]').textContent=n*120+' ÷ 300';
      }else{
        find('[data-result]').textContent=n/8+' m²';
        find('[data-math]').textContent=n+' m² ÷ 8';
      }
    }
    field.addEventListener('input',refresh);
    buttons.forEach(b=>b.addEventListener('click',()=>{field.value=field.valueAsNumber+Number(b.dataset.delta);refresh();}));
    refresh();
  });
}
