'use strict';
const bookRequirements={khAgency:'agency',ty1:'addition',ty2:'change',ty3:'demo'};
const bookView={sheets:[],at:0,key:'',style:'standard',start:null};
function routeLabel(){
 return [city.name,currentTrack()||'建照'].join(' · ');
}
function bookletGroups(mode='standard'){
 const doc=cityRows('doc'),plansHere=cityRows('plan'),both=doc.concat(plansHere);
 if(city.name==='高雄市'&&['khGeneral','khAgency'].includes(mode)){
  const all=bookletGroups('local');
  if(mode==='khGeneral')return all.filter(g=>g.label.startsWith('一般案 '));
  return all.map(g=>({...g,items:g.items.filter(isAgencyRow)})).filter(g=>g.items.length);
 }
 if(city.name==='桃園市'&&/^ty[0-3]$/.test(mode)){
  const g=bookletGroups('local').find(g=>g.label.startsWith('副本系統'));
  return [{...g,label:extraBookModes()[mode]+'　依案件條件與系統勾選欄',items:g.items.filter(r=>r[5].uploadTypes.includes(+mode[2]))}];
 }
 const groupsHere=[],consumed=new Set(),pt=['縣府一般','縣府協審'].includes(currentTrack());
 function pick(label,filter,rank,official=''){
  const matched=both.filter(r=>!consumed.has(r[0])&&filter(r[5],r));
  if(!matched.length)return;
  if(rank)matched.sort((a,b)=>rank(a[5])-rank(b[5]));
  matched.forEach(r=>consumed.add(r[0]));groupsHere.push({label,items:matched,official});
 }
 const num=x=>Number(x.scope.match(/\d+/)?.[0]||0);
 if(pt&&mode==='p1'){
  pick('P1　書件自主檢視',x=>!!x.p1,x=>+x.p1,'依屏東縣府 P1 原表第 1 至 51 項，圖說亦置於原項號。');
  return groupsHere;
 }
 if(pt){
  pick('協審申請與繳費',x=>x.track==='縣府協審'&&!/^協審 (\d)|協審及清圖|協審後/.test(x.scope));
  pick('協審書圖自主檢查',x=>/^協審 \d+/.test(x.scope),num,'依公會協審表第 1 至 17 項。第 14 項建築圖說併列。');
  pick('協審後交接',x=>x.track==='縣府協審');
  pick('卷宗封面內頁',x=>x.scope.startsWith('卷宗封面內頁'),num,'依縣府一覽表，卷宗封面內頁共 4 項。');
  pick('圖袋外文件',x=>x.scope.startsWith('圖袋外'),num,'依縣府一覽表，圖袋外第 1 至 27 項。註明條件者依案檢附。');
  pick('附表一　不彌封圖袋',x=>/^不彌封 \d/.test(x.scope),num,'依縣府附表一第 1 至 16 項，核對圖號及實際張數。');
  pick('附表二　彌封圖袋',x=>/^彌封 \d/.test(x.scope),num,'依縣府附表二第 1 至 28 項，確認專業簽章及彌封。');
  pick('補充核對　P1 其他書件',x=>!!x.p1,x=>+x.p1);
  pick('補充核對　排水及都審',x=>/排水｜|授權建管科/.test(x.scope));
  pick('補充核對　其他圖說',(_,r)=>r[0].includes('-plan-'));
  pick('補充核對　掛號及復審',x=>/^(掛號｜|縣府｜)/.test(x.scope));
  pick('補充核對　專案條件',x=>!/^(核發|加註|掛號後|施工計畫)/.test(x.scope));
  pick('後續提醒　核發與開工',()=>true);
 }else{
  for(const g of localOrder[city.name]||[]){
   const seq=new Map(g.ids.map((v,i)=>[v,i]));
   pick(g.label,(_,r)=>seq.has(r[0]),null,g.official);
   if(groupsHere.at(-1)?.label===g.label)groupsHere.at(-1).items.sort((a,b)=>seq.get(a[0])-seq.get(b[0]));
  }
  if(city.name==='臺南市'){
   pick('建造執照申請書圖',x=>/^順序 \d/.test(x.scope),num,'依工務局自主檢查表的項次合併文件與圖說。');
   pick('併案拆除',x=>/^併拆 \d/.test(x.scope),num,'僅適用併拆，按拆除附件順序核對。');
  }
  if(city.name==='花蓮縣')for(let i=1;i<=4;i++)pick(['','會審基本文件','會審列管文件','工程圖樣','封底夾附'][i],x=>x.scope.startsWith(i+'-'),x=>+x.scope.split('-')[1].split(' ')[0],'按會審作業說明書原項號核對。');
  if(city.name==='澎湖縣')pick('單一窗口檢核',x=>x.scope.startsWith('項次 '),num,'依縣府單一窗口項次排列，範例供填寫參考。');
  pick('地方文件與附件',(_,r)=>r[0].includes('-doc-'));
  pick('地方工程圖說',()=>true);
 }
 if(mode!=='local')for(const k of ['doc','plan']){
  const rest=flat(k).filter(r=>!r[5]);
  if(rest.length)groupsHere.push({label:'再核對　'+(k==='doc'?'通用文件':'通用圖說'),items:rest,official:'通用及案件條件補充核對，重複的書圖依地方規定備份。'});
 }
 return groupsHere;
}
function markOf(id){return data().review?.[id]||''}
function setCheck(id,mode){
 const d=data();d.review||={};delete d.review[id];
 d.state[id]=mode==='done'?1:mode==='na'?2:0;
 if(mode==='missing'||mode==='order')d.review[id]=mode;
 save();
}
function packSheets(){
 const b=bookView;
 b.key='paper1:'+routeLabel()+'/'+b.style;
 b.sheets=[];
 for(const group of bookletGroups(b.style)){
  for(let i=0;i<group.items.length;i++){
   b.sheets.push({label:group.label,items:group.items.slice(i,i+1),from:i+1,to:Math.min(i+1,group.items.length),total:group.items.length,official:group.official});
  }
 }
 b.at=Math.min(Math.max(0,Number(data().pages?.[b.key])||0),b.sheets.length-1);
 if(!b.initialized&&params.get('city')===city.name&&/^\d{1,3}$/.test(params.get('p')||''))b.at=Math.min(Math.max(0,+params.get('p')-1),b.sheets.length-1);
 b.initialized=true;
}
function openBinder(){
 discardFold();const b=bookView;
 b.single=params.get('view')==='single'&&!b.viewChosen?true:data().singlePage||false;
 const modes=extraBookModes(),mode=params.get('scope');
 const linked=!b.initialized&&params.get('city')===city.name&&location.hash==='#book'&&
  (mode==='local'||mode==='standard'||Object.hasOwn(modes,mode)||mode==='p1'&&['縣府一般','縣府協審'].includes(currentTrack()));
 b.style=linked?mode:data().bookMode?.[routeLabel()]||'standard';
 const missing=bookRequirements[b.style]&&!hasCondition(bookRequirements[b.style]);
 if(missing)b.style='standard';
 packSheets();
 if(missing)b.at=0;
 $('book').innerHTML='<div class="binderTop"><div><h1>送件檢查簿</h1><p>'+esc(routeLabel())+'　<button class="textbtn" data-options>案件條件'+(selectedConditions().length?'（'+selectedConditions().length+'）':'')+'</button>　<button data-origin class="textbtn">順序與表單依據</button></p></div><div class="binderOpts"><label>基地縣市 <select id="bookCity">'+$('city').innerHTML+'</select></label><label>檢查範圍 <select id="scopeBook"><option value="standard">地方與通用</option><option value="local">只查地方</option>'+Object.entries(modes).map(([k,v])=>'<option value="'+k+'">'+esc(v)+'</option>').join('')+(['縣府一般','縣府協審'].includes(currentTrack())?'<option value="p1">P1 原順序（依條件）</option>':'')+'</select></label></div></div><div class="readingBar"><div id="bookNav"></div><div id="bookSummary"></div></div><div class="bookDesk"><div id="sheet" aria-label="可拖曳頁角翻閱的檢查簿"></div></div><div id="bookTools"></div>';
 $('bookCity').value=city.name;$('bookCity').onchange=e=>switchBookCity(e.target.value);
 $('scopeBook').value=b.style;
 $('scopeBook').onchange=e=>{
  const requested=e.target.value;
  if(bookRequirements[requested]&&!hasCondition(bookRequirements[requested])){
   e.target.value=b.style;options(requested);return;
  }
  discardFold();b.style=requested;data().bookMode||={};data().bookMode[routeLabel()]=b.style;save();packSheets();paintSheet()};
 $('book').onclick=e=>{
  const el=e.target.closest('button');if(!el||b.curl)return;
  if(el.hasAttribute('data-turn')){turnPaper(+el.dataset.turn);return}
  if(el.hasAttribute('data-flip'))flipTo(+el.dataset.flip);
  if(el.hasAttribute('data-origin'))modal(city.name+'送件依據',auditNotice(city));
  if(el.hasAttribute('data-preview'))viewAttachment(el.dataset.preview);
  if(el.hasAttribute('data-original'))showOriginalRow(el.dataset.original);
  if(el.hasAttribute('data-attach'))localFilePicker(el.dataset.attach);
  if(el.hasAttribute('data-book-mark')){
   const id=el.dataset.entry,mode=el.dataset.bookMark;setCheck(id,mode);paintSheet();
   $('sheet').querySelector('[data-entry="'+id+'"][data-book-mark="'+mode+'"]')?.focus({preventScroll:true});
  }
  if(el.id==='reviewList'||el.hasAttribute('data-report'))showOutstanding();
  if(el.id==='handoff')exportIssues();
  if(el.dataset.memo)pageNotes(el.dataset.memo);
  if(el.id==='viewMode'){
   b.viewChosen=true;b.single=!b.single;data().singlePage=b.single;save();paintSheet();
  }
  if(el.id==='nextOpen'){
   const items=b.sheets.map((u,i)=>[i,u.items.find(r=>!status(r[0])&&!markOf(r[0]))?.[0]]).filter(p=>p[1]);
   const point=items.find(p=>p[0]>b.at)||items[0];if(point){flipTo(point[0]);focusRecord(point[1])}
  }
  if(el.id==='openContents')bookContents();
 };
 dragPaper();paintSheet();
 if(linked&&missing)options(mode);
}
function flipTo(i){
 const b=bookView;if(i<0||i>=b.sheets.length||!Number.isInteger(i))return;
 discardFold();b.at=i;data().pages||={};data().pages[b.key]=i;save();paintSheet();
 const t=$('sheet');if(t.getBoundingClientRect().top<0)t.scrollIntoView({block:'start'});
}
function bookContents(){
 const b=bookView;
 modal(city.name+'檢查順序','<p>每一頁對應一個核對項目。數字是本冊頁碼，裝訂依據與原表項次另列在每頁上方。先看適用階段，重複的書圖請依原表準備。</p><input id="inBook" type="search" aria-label="搜尋本冊" placeholder="搜尋名稱、表號或頁碼"><div id="bookIndex"></div>');
 function render(){
  const word=normalizeTerm($('inBook').value),terms=$('inBook').value.trim().split(/\s+/).map(normalizeTerm).filter(Boolean);
  const hits=b.sheets.map((s,i)=>{
   const r=s.items[0],title=normalizeTerm(r[1]+' '+(formCode(r)||'')),detail=normalizeTerm(scopeText(r[5])||r[4]),group=normalizeTerm(s.label);
   const score=!word?(s.from===1?0:10):/^\d+$/.test(word)&&+word===i+1?0:title===word?1:terms.every(k=>title.includes(k))?2:terms.every(k=>(title+detail).includes(k))?3:terms.every(k=>(title+detail+group).includes(k))?4:10;
   return {s,i,r,score};
  }).filter(h=>h.score<10);
  const direct=hits.some(h=>h.score<4);
  $('bookIndex').innerHTML=hits.filter(h=>h.score<4||!direct).sort((a,b)=>a.score-b.score||a.i-b.i).map(({s,i,r})=>{
   return '<button data-page-no="'+i+'" class="topicJump"><b>'+String(i+1).padStart(2,'0')+'</b><span>'+esc(word?r[1]:s.label)+'<small>'+esc(word?scopeText(r[5])||r[4]:(s.official||'本組為建議核對順序，請依個案適用性確認。'))+'</small></span>'+icon('link')+'</button>';
  }).join('')||'<p>請換個關鍵字或切換檢查範圍。</p>';
 }
 $('inBook').oninput=render;$('bookIndex').onclick=e=>{const el=e.target.closest('[data-page-no]');if(el){$('dialog').close();flipTo(+el.dataset.pageNo);focusRecord(b.sheets[b.at].items[0][0])}};render();
}
function updateBookLocation(){
 if(location.hash!=='#book'||!location.href)return;
 try{
  const u=new URL(location.href);
  u.searchParams.set('city',city.name);
  u.searchParams.set('scope',bookView.style);
  u.searchParams.set('p',String(bookView.at+1));
  if(bookView.single)u.searchParams.set('view','single');else u.searchParams.delete('view');
  if(currentTrack())u.searchParams.set('route',currentTrack());else u.searchParams.delete('route');
  if(u.href!==location.href)history.replaceState(null,'',u.href);
 }catch{}
}
function paintSheet(){
 updateBookLocation();
 const b=bookView,at=bookStart(b.at),all=b.sheets.flatMap(t=>t.items),issues=all.filter(r=>markOf(r[0])).length;
 const c=counts(all),total=b.sheets.length,one=singleLeaf(),last=at+leafCount()>=total;
 $('bookNav').innerHTML='<button class="outline contentBtn" id="openContents">'+icon('book')+' 目錄</button><button class="turnKey" data-turn="-1" '+(!at?'disabled':'')+' aria-label="往前翻">‹</button><span class="pageNumber"><span aria-live="polite">'+(at+1)+(one||at===total-1?'':'–'+(at+2))+' / '+total+' 頁</span><select id="sheetNo" aria-label="翻至指定頁">'+b.sheets.map((s,i)=>'<option value="'+i+'" '+(i===b.at?'selected':'')+'>'+(i+1)+'　'+esc(s.items[0][1])+'</option>').join('')+'</select></span><button class="turnKey" data-turn="1" '+(last?'disabled':'')+' aria-label="往後翻">›</button><button class="textbtn" id="viewMode">'+(one?'雙頁':'單頁')+'</button>';
 $('sheetNo').onchange=e=>flipTo(+e.target.value);
 $('bookSummary').innerHTML='<span>已備妥 <b>'+c.done+' / '+c.total+'</b></span><button class="outline" id="reviewList">缺件與調序（'+issues+'）</button><button class="textbtn" id="handoff">'+icon('download')+' 交接紀錄</button>';
 $('sheet').className=one?'onePage':'paired';
 $('sheet').innerHTML='<div id="pageStack">'+pagesNow(at)+'</div>'+flipCorners();
 $('bookTools').innerHTML='<p>拖曳頁角、按左右方向鍵，或點箭頭翻頁。每頁一項，點文件可放大。</p><div><span>待查 '+(c.pending-issues)+'　不適用 '+c.skipped+'</span><button class="textbtn" id="nextOpen" '+(c.pending===issues?'disabled':'')+'>下一筆待查 →</button></div>';
 hydratePreviews();
}

function showOutstanding(){
 const rows=bookView.sheets.flatMap((s,i)=>s.items.filter(r=>markOf(r[0])).map(r=>'<button class="issueJump" data-issue="'+i+'" data-id="'+r[0]+'"><b>'+ (markOf(r[0])==='order'?'需調序':'缺件')+'</b><span>第 '+(i+1)+' 頁 · '+esc(s.label)+'<br>'+esc(r[1])+(data().memos?.[r[0]]?'<br>備註　'+esc(data().memos[r[0]]):'')+'</span></button>'));
 modal('缺件與調序紀錄',rows.length?rows.join(''):'<p>目前範圍尚未標記缺件或需調序。待查的項目請逐頁核對。</p>');
 $('dialogbody').querySelectorAll('[data-issue]').forEach(el=>el.onclick=()=>{$('dialog').close();flipTo(+el.dataset.issue);focusRecord(el.dataset.id)});
}
function bookPrint(){
 const printGroups=[];bookView.sheets.forEach((s,i)=>{
  const prev=printGroups.at(-1);
  if(!prev||prev.items.length>=5||prev.label!==s.label)printGroups.push({...s,items:[...s.items],first:i+1,last:i+1});
  else{prev.items.push(...s.items);prev.last=i+1}
 });
 $('printArea').innerHTML=printGroups.map((s,i)=>'<section class="printSheet"><h2>'+esc(routeLabel())+'　'+esc(s.label)+'</h2><p>檢查簿第 '+s.first+'–'+s.last+' / '+bookView.sheets.length+' 頁　'+esc(s.official||'建議核對順序，請依當地原表確認。')+'</p>'+s.items.map((r,j)=>'<div class="printCheck"><b>'+String(s.from+j).padStart(2,'0')+'　'+esc(r[1])+'</b>　'+esc(scopeText(r[5])||r[4])+'<p>'+esc(r[2])+'</p><p>核對結果　'+(markOf(r[0])==='order'?'需調序':markOf(r[0])?'缺件':['□ 待查','已備妥','不適用'][status(r[0])])+'　　備註 '+esc(data().memos?.[r[0]]||'________________________')+'</p>'+rowLink(r)+'</div>').join('')+'<p>確認符合免附條件才標記為不適用。</p><p>核對人 __________________　日期 ________________</p></section>').join('');
}
document.addEventListener('keydown',e=>{
 if($('book').hidden||$('dialog').open||e.altKey||e.metaKey||e.ctrlKey||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();turnPaper(e.key==='ArrowRight'?1:-1)}
});

