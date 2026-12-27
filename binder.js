'use strict';
const bookView={sheets:[],at:0,key:'',style:'standard',start:null};
function routeLabel(){
 return [city.name,currentTrack()||'建照'].join(' · ');
}
function bookletGroups(mode='standard'){
 const doc=cityRows('doc'),plansHere=cityRows('plan'),both=doc.concat(plansHere);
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
 b.key=routeLabel()+'/'+b.style;
 b.sheets=[];
 for(const group of bookletGroups(b.style)){
  for(let i=0;i<group.items.length;i+=5){
   b.sheets.push({label:group.label,items:group.items.slice(i,i+5),from:i+1,to:Math.min(i+5,group.items.length),total:group.items.length,official:group.official});
  }
 }
 b.at=Math.min(Math.max(0,Number(data().pages?.[b.key])||0),b.sheets.length-1);
}
function openBinder(){
 const b=bookView;
 b.style=data().bookMode?.[routeLabel()]||'standard';packSheets();
 $('book').innerHTML='<div class="binderTop"><div><h1>送件檢查簿</h1><p>'+esc(routeLabel())+'　<a href="#list">變更縣市與案件條件</a></p></div><div class="binderOpts"><label>基地縣市 <select id="bookCity">'+$('city').innerHTML+'</select></label><label>檢查範圍 <select id="scopeBook"><option value="standard">地方與通用</option><option value="local">只查地方</option>'+(['縣府一般','縣府協審'].includes(currentTrack())?'<option value="p1">P1 原順序 1–51</option>':'')+'</select></label></div></div><div class="folio"><aside class="folioIndex paper"><div id="bookSummary"></div><h2>檢查順序</h2><div id="bookIndex"></div><button class="textbtn localNote" data-local>本縣市送件須知與待確認事項</button></aside><div class="folioMain"><div id="sheet" class="paper"></div><div id="bookNav"></div></div></div>';
 $('bookCity').value=city.name;$('bookCity').onchange=e=>switchBookCity(e.target.value);
 $('scopeBook').value=b.style;
 $('scopeBook').onchange=e=>{b.style=e.target.value;data().bookMode||={};data().bookMode[routeLabel()]=b.style;save();packSheets();paintSheet()};
 $('book').onclick=e=>{
  const el=e.target.closest('button');if(!el)return;
  if(el.hasAttribute('data-flip'))flipTo(+el.dataset.flip);
  if(el.hasAttribute('data-book-mark')){
   const id=el.dataset.entry,mode=el.dataset.bookMark;
   setCheck(id,mode);paintSheet();
   $('sheet').querySelector('[data-entry="'+id+'"][data-book-mark="'+mode+'"]')?.focus({preventScroll:true});
  }
  if(el.id==='reviewList')showOutstanding();
  if(el.id==='handoff')exportIssues();
  if(el.dataset.memo)pageNotes(el.dataset.memo);
  if(el.id==='nextOpen'){
   const items=b.sheets.map((u,i)=>[i,u.items.find(r=>!status(r[0])&&!markOf(r[0]))?.[0]]).filter(p=>p[1]);
   const point=items.find(p=>p[0]>b.at)||items[0];if(point){flipTo(point[0]);focusRecord(point[1])}
  }
 };
 $('sheet').ontouchstart=e=>{const p=e.touches[0];b.start=e.touches.length===1?[p.clientX,p.clientY]:null};
 $('sheet').ontouchend=e=>{if(!b.start)return;const p=e.changedTouches[0],dx=p.clientX-b.start[0],dy=p.clientY-b.start[1];b.start=null;if(Math.abs(dx)>78&&Math.abs(dx)>2*Math.abs(dy))flipTo(b.at+(dx>0?-1:1))};
 paintSheet();
}
function flipTo(i){
 const b=bookView;if(i<0||i>=b.sheets.length||b.at===i)return;
 const forward=i>b.at;b.at=i;data().pages||={};data().pages[b.key]=i;save();paintSheet(forward?'forward':'backward');
 const t=$('sheet');if(t.getBoundingClientRect().top<0)t.scrollIntoView({block:'start'});
}
function bookRow(row,pos){
 const [id,name,hint,topic,tag,x]=row,v=status(id)===1?'done':status(id)===2?'na':markOf(id)||'open';
 const buttons=[['open','待查'],['done','已備妥'],['missing','缺件'],['order','需調序'],['na','不適用']];
 let seq=bookView.style==='p1'?'P1 '+x.p1:scopeText(x)||tag;
 if(tag==='法定'||tag.startsWith('≥'))buttons.pop();
 const related=x?external(x.warn?'來源待核':'核對原表',city.sources[x.src].url):topicButton(topic,'檢討說明');
 return '<article class="sheetRow '+v+'"><div class="sequence">'+String(pos).padStart(2,'0')+'</div><div class="rec"><div class="rowTitle"><h3>'+esc(name)+'</h3>'+rowLink(row)+'</div><div class="recScope">'+esc(seq)+'　'+related+'　'+relatedButton(row)+'</div><p>'+esc(hint)+'</p>'+(data().memos?.[id]?'<p class="savedNote">備註　'+esc(data().memos[id])+'</p>':'')+'<div class="markSet"  role="group" aria-label="'+esc(name)+'的核對狀態">'+buttons.map(([key,title])=>'<button data-book-mark="'+key+'" data-entry="'+id+'" aria-pressed="'+(v===key)+'">'+title+'</button>').join('')+'<button data-memo="'+id+'">'+(data().memos?.[id]?'改備註':'＋ 備註')+'</button></div></div></article>';
}
function paintSheet(turn=''){
 const b=bookView,s=b.sheets[b.at],all=b.sheets.flatMap(t=>t.items),issues=all.filter(r=>markOf(r[0])).length;
 const c=counts(all),indexes=new Set(),last=b.sheets.length-1;
 $('bookIndex').innerHTML=b.sheets.map((t,i)=>{
  if(indexes.has(t.label))return '';indexes.add(t.label);
  return '<button data-flip="'+i+'" aria-pressed="'+(t.label===s.label)+'"><span>'+esc(t.label)+'</span><small>'+t.total+'</small></button>';
 }).join('');
 $('bookSummary').innerHTML='<strong>已備妥 '+c.done+' / '+c.total+'</strong><p>待查 '+(c.pending-issues)+'　不適用 '+c.skipped+'</p><button class="outline" id="reviewList">缺件與調序紀錄（'+issues+'）</button><div class="bookActions"><button class="textbtn" id="nextOpen" '+(c.pending===issues?'disabled':'')+'>下一頁待查</button><button class="textbtn" id="handoff">下載交接紀錄</button></div>';
 $('sheet').innerHTML='<div class="leaf '+turn+'"><div class="sheetTop"><div><small>'+esc(routeLabel())+'　·　第 '+(b.at+1)+' / '+b.sheets.length+' 頁</small><h2>'+esc(s.label)+'</h2></div><button class="outline" data-flip="'+(b.at-1)+'" '+(!b.at?'disabled':'')+'>上一頁</button><button class="solid" data-flip="'+(b.at+1)+'" '+(b.at===last?'disabled':'')+'>下一頁</button></div><p class="sheetIntro">'+esc(s.official||'本頁為建議核對順序。依案選用，裝訂及繳交階段以受理機關原表為準。')+'</p><div class="bookStack">'+s.items.map((r,i)=>bookRow(r,i+s.from)).join('')+'</div></div>';
 $('bookNav').innerHTML='<button class="outline" data-flip="'+(b.at-1)+'" '+(!b.at?'disabled':'')+'>← 上一頁</button><select id="sheetNo" aria-label="翻至指定頁">'+b.sheets.map((t,i)=>'<option value="'+i+'" '+(i===b.at?'selected':'')+'>'+(i+1)+' / '+b.sheets.length+'　'+esc(t.label)+' '+t.from+'–'+t.to+'</option>').join('')+'</select><button class="solid" data-flip="'+(b.at+1)+'" '+(b.at===last?'disabled':'')+'>下一頁 →</button>';
 $('sheetNo').onchange=e=>flipTo(+e.target.value);
}
function showOutstanding(){
 const rows=bookView.sheets.flatMap((s,i)=>s.items.filter(r=>markOf(r[0])).map(r=>'<button class="issueJump" data-issue="'+i+'" data-id="'+r[0]+'"><b>'+ (markOf(r[0])==='order'?'需調序':'缺件')+'</b><span>第 '+(i+1)+' 頁 · '+esc(s.label)+'<br>'+esc(r[1])+(data().memos?.[r[0]]?'<br>備註　'+esc(data().memos[r[0]]):'')+'</span></button>'));
 modal('缺件與調序紀錄',rows.length?rows.join(''):'<p>目前範圍尚未標記缺件或需調序。待查的項目請逐頁核對。</p>');
 $('dialogbody').querySelectorAll('[data-issue]').forEach(el=>el.onclick=()=>{$('dialog').close();flipTo(+el.dataset.issue);focusRecord(el.dataset.id)});
}
function bookPrint(){
 $('printArea').innerHTML=bookView.sheets.map((s,i)=>'<section class="printSheet"><h2>'+esc(routeLabel())+'　'+esc(s.label)+'</h2><p>檢查簿第 '+(i+1)+' / '+bookView.sheets.length+' 頁　'+esc(s.official||'建議核對順序，請依當地原表確認。')+'</p>'+s.items.map((r,j)=>'<div class="printCheck"><b>'+String(s.from+j).padStart(2,'0')+'　'+esc(r[1])+'</b>　'+esc(scopeText(r[5])||r[4])+'<p>'+esc(r[2])+'</p><p>核對結果　'+(markOf(r[0])==='order'?'需調序':markOf(r[0])?'缺件':['□ 待查','已備妥','不適用'][status(r[0])])+'　　備註 '+esc(data().memos?.[r[0]]||'________________________')+'</p>'+rowLink(r)+'</div>').join('')+'<p>確認符合免附條件才標記為不適用。</p><p>核對人 __________________　日期 ________________</p></section>').join('');
}
document.addEventListener('keydown',e=>{
 if($('book').hidden||$('dialog').open||e.altKey||e.metaKey||e.ctrlKey||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();flipTo(bookView.at+(e.key==='ArrowRight'?1:-1))}
});

