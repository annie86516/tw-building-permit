'use strict';
for(const x of lawBooks.design.rows){
 if(['11','12','13'].includes(x.n))x.status='移至構造編';
 if(x.n==='59-2')x.status='施行期限屆滿';
}
const examplesFromOffice={
 'design/33':[12349,'樓梯和平台寬度可不可以只用住宅的標準？','函釋說明，梯寬、平台寬與每一階的高度和深度，都要看使用用途。先找會用到這座樓梯的人及所在用途，再對應表格。'],
 'design/35':[12350,'完工後才發現樓梯淨空不到 190 公分，可以算施工誤差嗎？','原案已領使用執照，仍發現一樓平台淨空不足。函釋指出這是最低值，不能用容許誤差抵減。施工前應把梁底和裝修完成面一起畫出來。'],
 'design/45':[10205,'隔著巷子和水溝，外牆就能直接開窗嗎？','本案的巷道與水溝沒有被認定為規則所稱道路、永久性空地或法定認定的現有巷道，仍須退縮。先取得道路及地界認定文件再決定窗的位置。'],
 'design/47':[16255,'要不要設廁所，走廊和車庫也要算進 30 平方公尺嗎？','函釋把這個門檻限於居室面積。走廊、車庫等非居室應分開填列，其他使用、衛生設備與無障礙規定仍須另外檢查。'],
 'design/79':[17086,'室外走廊放了展示櫃，還能按純通行空間處理嗎？','函釋區分外牆之外只供通行且保持淨空的部分，與放了商品、桌椅、櫃位的部分。後者有可燃物，須重新檢討防火區劃或依法辦理性能設計。'],
 'design/79-2':[17100,'管道間每層都封住，還算上下連通嗎？','原案討論連續的防火樓板及符合第 85 條的管線貫穿構造。兩項都確實做到、樓板沒有留下垂直缺口，才能按函釋判斷區劃要求。'],
 'design/92':[14100,'住宅和教室共用走廊，要用哪一種寬度？','住宅和 D-5 教室共用通往樓梯或電梯的走廊。先判斷該段是一側還是兩側有居室，再從兩種用途的要求取較寬者。'],
 'design/95':[12578,'變更使用時，圖上有兩座樓梯就夠了嗎？','函釋要求除了查樓梯座數，還要畫出居室到兩座梯的路線，量出兩條路在分開前共用的那一段。舊案的變更使用規定須對照申請當時版本。'],
 'design/96':[12585,'改為安全梯是否代表要再加一座樓梯？','這件舊函釋區分梯的數量和構造。現行案件先用第 95 條算座數，再依第 96 條及其他專章確認每座要採哪一種安全梯。'],
 'design/167-1':[14092,'有電梯但部分樓層還有高差，通路怎麼查？','函釋建議電梯盡量通達各層。仍有高低差時，要把門口到設施的整段路畫出來，查室內有沒有能讓行動不便者獨立通行的路。'],
 'equipment/37':[13885,'已經畫了廁所，還要再算便器嗎？','本案分開「應不應設廁所」和「裡面要裝幾個器具」兩個問題。確認要設廁所後，還要回到設備編，依適用類別逐項計算便器和洗面盆等數量。'],
 'design/2':[12238,'基地內的私設通路能否認作現有巷道？','原函釋區分特定人使用的通路與公眾通行的巷道。查案時要分清通行權、供公眾通行的證明及登記情形。'],
 'design/2-1':[12255,'已計入法定空地的通路可供鄰地使用嗎？','函釋討論通行同意、原基地權利與兩案執照加註。遇到相鄰開發案，應連同原核准資料一起查。'],
 'design/60':[12412,'車道面積如何納入停車空間檢討？','函釋案例把車道與停車空間一併檢視，並討論容積扣除範圍。實際計算仍應先分清法定車位及其他車位。'],
 'design/93':[12566,'兩座直通樓梯，步行距離要量到哪一座？','函釋以各點到較近直通樓梯口的可行路程，取其中最長者。兩座樓梯間的重複路徑仍須另外檢查。'],
 'design/162':[12840,'不規則形狀的梯廳，能否全部免計容積？','原函釋討論同一梯廳內各段淨深及面積上限。檢討圖宜畫出各段符合條件的區域和計算方式。'],
 'design/163':[11408,'基地外的通行空間能當作本基地法定空地嗎？','函釋區分基地內、外的通路，以及實施容積管制前後的適用差異。地籍界線與原照時間都須查清。']
};
Object.assign(examplesFromOffice,extraCases);
const linkedById=new Map();
for(const [key,note] of Object.entries(articleGuides)){
 for(const id of note[4]){
  if(!linkedById.has(id))linkedById.set(id,[]);
  linkedById.get(id).push(key);
 }
}
const itemByKey=id=>[...paperwork,...plans].find(r=>r[0]===id);
const ruleOf=(k,x)=>articleGuides[k+'/'+x.n];
const officialEx=key=>{
 const d=examplesFromOffice[key];return d?'<div class="agencyExample"><strong>官方函釋案例</strong><h4>'+esc(d[1])+'</h4><p>'+esc(d[2])+'</p>'+(d[3]?'<small>'+esc(d[3])+'</small><br>':'')+external('查閱原函與當時適用條文','https://www.nlma.gov.tw/ch/titlelist/interpcomp/'+d[0])+'</div>':'';
};
function relatedItem(row){
 const [id,name]=row;
 if(linkedById.has(id))return id;
 if(!row[5])return '';
 return [[/無障礙|無障害/,'accessible'],[/停車|車道/,'parking'],[/地基|鑽探|地質/,'geology'],[/結構計算|應力計算/,'calc'],[/結構|配筋|基礎平面/,'stru'],[/防火|避難|排煙/,'fireplan'],[/消防/,'detection'],[/通風|採光|日照/,'daylight'],[/建蔽|容積|面積計算/,'areaFig'],[/雨水|排水|污水|搭排/,'drain'],[/綠建築|節能|綠化/,'energy'],[/電氣|設備|電力/,'equip'],[/建築線|私設通路/,'bline'],[/平面圖/,'floor'],[/剖面/,'section'],[/立面/,'face'],[/施工說明/,'instructions'],[/配置圖/,'layout'],[/分區|編定/,'zoning'],[/用途|概要表/,'profile']].find(([pat,k])=>pat.test(name)&&linkedById.has(k))?.[1]||'';
}
function relatedButton(r){
 const id=relatedItem(r);return id?'<button class="textbtn" data-law-for="'+id+'">對照法規 '+icon('book')+'</button>':'';
}
function showMapped(id){
 const keys=linkedById.get(id)||[];
 modal('對照法規 · '+itemByKey(id)[1],'<p class="note">依檢討主題連結，請依用途、構造和案件階段選讀。涵蓋多種案型，並非每條都要檢附書件。</p><input id="filterLinked" type="search" aria-label="篩選相關條文" placeholder="輸入條號、用途或構造"><div id="linksMapped"></div>');
 function refresh(){
  const word=$('filterLinked').value.trim().toLowerCase();
  $('linksMapped').innerHTML=keys.map(k=>{
   const [bk,num]=k.split('/'),e=articleGuides[k];
   if(word&&!(bookLabels[bk]+num+e.slice(0,4).join('')).toLowerCase().includes(word))return '';
   const status=lawBooks[bk].rows.find(x=>x.n===num).status;
   return '<a class="mapped" href="#laws/'+k+'"><strong>'+bookLabels[bk]+' § '+num+(status?' · '+status:'')+'</strong><span>'+esc(e[0])+'</span></a>';
  }).join('')||'<p>沒有符合的對照條文。</p>';
 }
 $('filterLinked').oninput=refresh;
 $('linksMapped').onclick=e=>{if(e.target.closest('a'))$('dialog').close()};refresh();
}
function revealItem(id){
 const item=flat('doc').concat(flat('plan')).find(r=>r[0]===id);
 if(!item){
  const required=commonConditions[id];
  if(Array.isArray(required)){
   options();
   const label=$('caseDialog').querySelector('input[value="'+required[0]+'"]')?.parentElement;
   label?.scrollIntoView({block:'center'});
   label?.querySelector('input').focus({preventScroll:true});
  }
  return;
 }
 kind=flat('doc').some(r=>r[0]===id)?'doc':'plan';
 $('openOnly').checked=false;$('localOnly').checked=false;$('itemSearch').value='';renderRows();
 const btn=document.querySelector('[data-detail="'+id+'"]');if(!btn)return;
 const detail=$('more-'+id);detail.hidden=false;btn.setAttribute('aria-expanded','true');
 btn.closest('.row').classList.add('targetCheck');btn.scrollIntoView({block:'center'});btn.focus({preventScroll:true});
}
const olderAnimations={'design/1':'area','design/161':'area','design/93':'escape','design/41':'light','design/42':'light'};
function sceneFor(key){return basicScenes[key]||specialScenes[key]||frameScenes[key]||serviceScenes[key]||extraScenes[key]||moreDesign[key]||moreSystems[key]}
function hasScene(key){return !!(olderAnimations[key]||sceneFor(key))}
function isCurrent(k,x){return !x.status||x.status==='部分施行日另定'}
function readGuide(k,x){
 const note=ruleOf(k,x),key=k+'/'+x.n;
 if(x.status==='刪除')return '<section class="historical"><h3>已刪除的條號</h3><p>本版第 '+x.n+' 條沒有實質規定，不能據此要求新案繳交附件。若舊圖引用這個條號，先查核准時適用的歷史版本與後續修法，再找出現行依據。勿將相鄰條文直接當成替代規定。</p>'+external('查看法規沿革','https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode='+statutes[k][1])+'</section>';
 if(!note){const [hint,topic]=articleNotes(k,x);return '<p class="advice">'+esc(caseNotes[key]||hint)+' '+(topic?topicButton(topic,'相關圖解'):'')+'</p>'}
 const [easy,when,example,check,refs]=note;
 const mark=x.status?'<div class="historyNote">'+esc(x.status)+'。'+(x.status==='移至構造編'?'請改查構造編現行規定。':x.status==='施行期限屆滿'?'施行至民國 101 年 12 月 31 日，勿作為新案獎勵依據。':'須另查中央施行命令，不能直接當作已施行。')+'</div>':'';
 const chips=refs.map(id=>{
  const r=itemByKey(id);
  return '<a class="mappedCheck" href="#list/'+id+'">'+icon(paperwork.includes(r)?'doc':'plan')+esc(r[1])+' ↗</a>';
 }).join('');
 return mark+'<section class="explain"><div><h3>白話說明</h3><p>'+esc(easy)+'</p></div><div><h3>適用條件</h3><p>'+esc(when)+'</p></div><div class="worked"><h3>實務情境範例</h3><p>'+esc(example)+'</p></div>'+glossary(easy+when+example)+officialEx(key)+
 (hasScene(key)?'<div class="motionSlot" data-scene="'+key+'"></div>':'')+'<div class="submission"><h3>送件怎麼檢討</h3><p>'+esc(check)+'</p><div class="checkChips">'+chips+'</div><small>連到目前縣市的通用檢核。施工、驗收或使用階段的紀錄，請依實際繳交時點準備。</small></div></section>';
}
function fullArticle(k,x,open){
 const key=k+'/'+x.n,guide=ruleOf(k,x),preview=guide?.[0]||x.p.flat().join(' ').trim(),list=lawBooks[k].rows,idx=list.indexOf(x);
 const nav=[[-1,'← 上一條'],[1,'下一條 →']].map(([delta,label])=>list[idx+delta]?'<a href="#laws/'+k+'/'+list[idx+delta].n+'">'+label+'</a>':'<span></span>').join('');
 const links=x.files.map(([name,url])=>external(name,url)).join('');
 return '<details class="lawRow" '+(open?'open':'')+'><summary><b>第 '+x.n+' 條</b><div><small>'+esc(x.chapter+' '+x.section)+'</small>'+(x.status?'<span class="caution">'+esc(x.status)+'</span>':'')+(hasScene(key)?'<span class="hasScene">'+icon('play')+'動畫</span>':'')+'<div class="excerpt">'+esc(preview.slice(0,60))+(preview.length>60?'…':'')+'</div></div>'+icon('down')+'</summary><div class="lawBody">'+readGuide(k,x)+'<div class="original"><h3>條文原文</h3>'+x.p.map(p=>Array.isArray(p)?'<pre tabindex="0">'+esc(p[0])+'</pre>':'<p>'+esc(p)+'</p>').join('')+(links?'<div class="attach"><strong>官方附件與圖表</strong>'+links+'</div>':'')+'</div><div class="articleLinks">'+external('官方第 '+x.n+' 條',articleURL(k,x.n))+'<a href="#laws/'+key+'">本條連結</a></div><div class="readingNav">'+nav+'</div></div></details>';
}
function appendScene(slot){
 if(!slot||slot.children.length)return;
 const key=slot.dataset.scene,scene=sceneFor(key);
 if(scene){
  slot.innerHTML='<figure><div class="movieHeader"><h3>'+esc(scene.title)+'</h3><div><button class="textbtn enlargeMovie">放大</button><button class="textbtn playPause">暫停</button><button class="textbtn replay">重播</button></div></div><div class="movie">'+scene.svg+'</div><figcaption>'+esc(scene.caption)+'</figcaption></figure>';
  const m=slot.querySelector('.movie'),play=slot.querySelector('.playPause');
  function pause(stopped){
   m.classList.toggle('paused',stopped);const svg=m.querySelector('svg');
   if(stopped)svg?.pauseAnimations?.();else svg?.unpauseAnimations?.();
   play.textContent=stopped?'播放':'暫停';play.setAttribute('aria-pressed',String(stopped));
  }
  const zoom=slot.querySelector('.enlargeMovie');
  if(slot.closest('dialog'))zoom.remove();
  else zoom.onclick=()=>{pause(true);modal('放大圖解','<div class="motionSlot" id="zoomMovie" data-scene="'+key+'"></div>');$('dialog').classList.add('movieZoom');$('dialog').addEventListener('close',()=>{$('dialog').classList.remove('movieZoom');$('zoomMovie')?.replaceChildren()},{once:true});appendScene($('zoomMovie'))};
  play.onclick=()=>pause(!m.classList.contains('paused'));
  slot.querySelector('.replay').onclick=()=>{m.innerHTML=scene.svg;pause(false)};
  if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)pause(true);
 }else if(olderAnimations[key]){slot.innerHTML=topicButton(olderAnimations[key],'開啟互動圖解')}
}
function mountScenes(){
 const el=$('lawRows');
 el.querySelectorAll('.lawRow').forEach(node=>{
  const slot=node.querySelector('.motionSlot');if(!slot)return;
  node.ontoggle=()=>{if(node.open)appendScene(slot);else slot.replaceChildren()};
  if(node.open)appendScene(slot);
 });
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-law-for]');if(b)showMapped(b.dataset.lawFor)});

