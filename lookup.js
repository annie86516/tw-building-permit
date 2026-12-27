'use strict';
const lexicon=[
 ['容積率','容積','樓地板面積'],['建蔽率','建蔽','建築面積'],['電梯','升降機','昇降機','昇降設備'],['樓梯','梯級','梯間'],['停車位','停車空間','車位'],['廁所','衛生設備','浴廁'],['輪椅','無障礙'],['逃生','避難','直通樓梯'],['樑','梁'],['地震','耐震','抗震'],['配筋','鋼筋'],['排水','排放','下水道'],['防火門','防火設備'],['採光','窗戶'],['申請書','申請表'],['簽名','簽章','用印'],['委任書','委託書'],['土地謄本','土地登記'],['地基','基礎'],['建照','建造執照']
];
function normalizeTerm(t){return String(t).normalize('NFKC').toLowerCase().replace(/[台]/g,'臺').replace(/[－–]/g,'-').replace(/\s/g,'')}
let searchMemory='',rulesCache;
function fullIndex(){
 if(!rulesCache)rulesCache=Object.entries(lawBooks).flatMap(([k,b])=>b.rows.map(x=>{
  const key=k+'/'+x.n,note=articleGuides[key],description=note?.[0]||x.p.flat().join(' '),title=bookLabels[k]+' 第 '+x.n+' 條';
  return {kind:'law',key,title,description,stage:x.status,head:normalizeTerm(title+x.chapter+x.section+(sceneFor(key)?.title||'')),body:normalizeTerm([...(note?.slice(0,4)||[]),...x.p.flat(),...(examplesFromOffice[key]?.slice(1)||[])].join(' ')),num:x.n};
 }));
 return rulesCache;
}
function openSearch(){
 modal('快速查詢','<p class="searchHint">'+esc(routeLabel())+'　查這個案件的文件、圖說，以及各編法規。</p><input id="findText" aria-label="查文件、圖說或法規" type="search" autocomplete="off" placeholder="打關鍵字、表號或條號，如 電梯、A11-1、第 35 條"><button class="textbtn" id="allTerms">建照用語白話查詢</button><div id="quickWords" class="quickWords"></div><div id="searchTotals" class="quickWords" role="group" aria-label="篩選搜尋結果"></div><div id="quickResults"></div>');
 $('allTerms').onclick=wordShelf;
 const catalog=['doc','plan'].flatMap(k=>flat(k).map(r=>({kind:k,key:r[0],title:r[1],description:r[2],row:r,head:normalizeTerm(r[1]+' '+(formCode(r)||'')+' '+scopeText(r[5])),body:normalizeTerm(r[2]+' '+resource(r)[0])}))).concat(fullIndex());
 const labels={all:'全部',doc:'文件',plan:'圖說',law:'法規'};
 const q=$('findText');let area='all',limit=15,matches=[];
 function paint(){
  const list=matches.filter(m=>area==='all'||m.kind===area);
  $('searchTotals').innerHTML=searchMemory.trim()?Object.entries(labels).map(([k,v])=>'<button data-qkind="'+k+'" aria-pressed="'+(k===area)+'">'+v+' '+(k==='all'?matches.length:matches.filter(a=>a.kind===k).length)+'</button>').join(''):'';
  $('quickResults').innerHTML=searchMemory.trim()?list.slice(0,limit).map(m=>{
   let msg=m.description;
   const words=searchMemory.trim().split(/\s+/),anchor=words.find(w=>msg.includes(w));
   if(anchor&&msg.indexOf(anchor)>55)msg='…'+msg.slice(msg.indexOf(anchor)-30);
   const u=m.kind==='law'?'#laws/':'#list/';
   return '<div class="quickRow"><a href="'+u+m.key+'"><small>'+labels[m.kind]+(m.stage?' · '+esc(m.stage):'')+(hasScene(m.key)?' · 動畫':'')+'</small> <b>'+esc(m.title)+'</b><span>'+esc(msg.slice(0,90))+(msg.length>90?'…':'')+'</span></a>'+(m.row?rowLink(m.row):'')+'</div>';
  }).join('')+(list.length>limit?'<button class="outline" id="moreMatches">再看 '+Math.min(list.length-limit,15)+' 筆</button>':'')||'<p>這類沒有符合的結果。可改查其他類別或縮短關鍵字。</p>':'<p>可用空格同時找兩個詞，例如「樓梯 淨空」。按下項目會直接開啟所在位置。</p>';
 }
 function find(){
  searchMemory=q.value;area='all';limit=15;
  const number=normalizeTerm(q.value).match(/^第?(\d+)(?:條?[-之](\d+))?條?$/);
  const terms=number?[]:q.value.trim().split(/\s+/).map(normalizeTerm).filter(Boolean);
  const wanted=number?number[1]+(number[2]?'-'+number[2]:''):'';
  matches=[];
  for(const m of catalog){
   let score=0;
   if(number){if(m.num===wanted)score=100;else if(m.row&&m.head.includes(wanted))score=1;else continue}
   else if(!terms.length)continue;
   else for(const t of terms){
    const pts=m.head.includes(t)?30:m.body.includes(t)?12:(lexicon.find(a=>a.includes(t))||[]).some(w=>m.head.includes(w)||m.body.includes(w))?2:0;
    if(!pts){score=0;break}score+=pts;
   }
   if(score)matches.push({...m,score:score+(m.row?.[5]?2:0)+(hasScene(m.key)?1:0)});
  }
  matches.sort((a,b)=>b.score-a.score);paint();
 }
 $('quickWords').innerHTML=['申請書','委託書','樓梯','停車位','無障礙','電梯','排水','容積'].map(w=>'<button>'+w+'</button>').join('');
 $('quickWords').onclick=e=>{if(e.target.tagName==='BUTTON'){q.value=e.target.textContent;find();q.focus()}};
 $('searchTotals').onclick=e=>{if(e.target.dataset.qkind){area=e.target.dataset.qkind;limit=15;paint()}};
 $('quickResults').onclick=e=>{
  if(e.target.id==='moreMatches'){limit+=15;paint();return}
  const a=e.target.closest('a[href^="#"]');if(!a)return;
  $('dialog').close();if(a.hash===location.hash){e.preventDefault();page()}
 };
 q.oninput=find;q.value=searchMemory;find();q.focus();q.select();
}
function wordShelf(){
 modal('建照用語白話查詢','<p>想知道一個詞在文件裡的意思？輸入名稱或生活用語，看看要核對哪裡。</p><input id="termSearch" type="search" aria-label="查建照用語" placeholder="例如 起造人、套繪、封口"><div id="termsList"></div>');
 const field=$('termSearch');
 function findTerm(){const q=normalizeTerm(field.value);$('termsList').innerHTML=Object.entries(plainWords).filter(([k,v])=>normalizeTerm(k+v).includes(q)).map(([k,v])=>'<section><h3>'+esc(k)+'</h3><p>'+esc(v)+'</p></section>').join('')||'<p>請換個字試試看。</p>'}
 field.oninput=findTerm;findTerm();field.focus()
}
function motionDirectory(){
 const keys=Object.keys({...basicScenes,...specialScenes,...frameScenes,...serviceScenes,...extraScenes,...moreDesign,...moreSystems});
 const area=$('motionIndex');if(!area)return;
 let selected='全部';
 function paint(){
  area.innerHTML='<div class="movieLabel"><h2>動畫圖解</h2><small>選一個主題，看圖後就能核對條文和圖說。</small></div><div class="quickWords">'+[['全部','全部'],['design','設計施工'],['structure','構造'],['equipment','設備']].map(([k,n])=>'<button data-movie="'+k+'" aria-pressed="'+(k===selected)+'">'+n+'</button>').join('')+'</div><div class="motionGrid">'+keys.filter(k=>selected==='全部'||k.startsWith(selected+'/')).sort((a,b)=>a.localeCompare(b,'en',{numeric:true})).map(key=>{
   const [k,n]=key.split('/'),s=sceneFor(key);
   return '<a href="#laws/'+key+'">'+icon('play')+'<span><small>'+bookLabels[k]+' · 第 '+n+' 條</small><b>'+esc(s.title)+'</b></span></a>';
  }).join('')+'</div>';
 }
 area.onclick=e=>{const f=e.target.closest('[data-movie]');if(f){selected=f.dataset.movie;paint()}};paint();
}
function switchBookCity(name){
 const next=cities.find(c=>c.name===name);if(!next)return;
 city=next;kind='doc';$('city').value=name;$('openOnly').checked=false;$('itemSearch').value='';save();updateCityUrl();openBinder();
}
function focusRecord(id){
 const row=document.querySelector('#book [data-entry="'+id+'"]')?.closest('.sheetRow');
 if(!row)return;row.scrollIntoView({block:'center'});row.querySelector('button[aria-pressed="true"]')?.focus({preventScroll:true});
}
function pageNotes(id){
 const r=bookView.sheets.flatMap(t=>t.items).find(r=>r[0]===id);if(!r)return;
 modal('核對備註','<h3>'+esc(r[1])+'</h3><p>可記下缺少哪個簽章、要移到哪一頁，或補件期限。只存在這個瀏覽器，請勿輸入個資。</p><textarea id="memoField" aria-label="核對備註" maxlength="300" rows="4" placeholder="例如：第 2 份缺設計人簽章，補齊後放在申請書後。"></textarea><div class="buttons"><button class="outline" id="cancel">取消</button><button id="saveMemo" class="solid">儲存備註</button></div>');
 const v=$('memoField');v.value=data().memos?.[id]||'';v.focus();
 $('saveMemo').onclick=()=>{const d=data();d.memos||={};if(v.value.trim())d.memos[id]=v.value.trim();else delete d.memos[id];save();$('dialog').close();paintSheet();focusRecord(id)};
}
function exportIssues(){
 const lines=['建照送件交接紀錄　'+routeLabel(),new Date().toLocaleDateString('zh-TW')+'　範圍：'+$('scopeBook').selectedOptions[0].textContent,'加列條件：'+(flags().map(x=>x[1]).join('、')||'未另外勾選'),'依目前檢查範圍與標記產生。待查不代表缺件，確認免附才能列為不適用。',''];
 const stateNames={missing:'缺件',order:'需調序',open:'待查',done:'已備妥',na:'不適用'};
 for(const [k,label] of Object.entries(stateNames)){
  const parts=[];
  bookView.sheets.forEach((s,i)=>s.items.forEach((r,j)=>{
   const id=r[0],key=markOf(id)||['open','done','na'][status(id)];
   if(key!==k)return;
   const note=data().memos?.[id]||'';
   parts.push('第 '+(i+1)+' 頁｜'+s.label+' '+(s.from+j)+'　'+r[1]+(note?'\n　備註：'+note:'')+(k==='missing'||k==='order'?'\n　'+resource(r).slice(0,2).join(' '):''));
  }));
  lines.push('【'+label+'】'+parts.length+' 項',...parts,'');
 }
 const link=document.createElement('a');link.href=URL.createObjectURL(new Blob(['\ufeff'+lines.join('\r\n')],{type:'text/plain;charset=utf-8'}));link.download=city.name+'-建照交接紀錄.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000);
}
