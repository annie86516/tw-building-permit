'use strict';
const $=id=>document.getElementById(id);
const vectors={
 print:'M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6zM17 11.5h1',
 doc:'M6 3h8l5 5v13H5V3h1M14 3v6h5M9 13h6m-6 4h6',
 plan:'M3 4h18v16H3zM3 11h7V4m4 16v-6h7m-11-3v3m4-5h7M7 17h3',
 pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 down:'m6 9 6 6 6-6',adjust:'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0m6 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 reset:'M3 4v6h6M3.3 10a9 9 0 1 1 .6 6',
 save:'M7 18H6a4 4 0 0 1-1-7.9 7 7 0 0 1 13.7-1.3A4.8 4.8 0 0 1 19 18h-2M9 16l2.5 2.5 4-5',
 close:'M6 6l12 12M6 18 18 6',link:'M14 3h7v7m0-7L10 14M9 5H4v15h15v-5',
 book:'M3 4q5-2 9 1 4-3 9-1v15q-5-2-9 1-4-3-9-1zM12 5v15',
 building:'M3 21h18M6 21V3h12v18M9 7h1m4 0h1M9 11h1m4 0h1m-5 10v-6h4v6',
 play:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M10 8l6 4-6 4z'
};
function icon(k){return '<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+vectors[k]+'"/></svg>'}
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const external=(text,url)=>'<a class="ext" target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(text)+icon('link')+'</a>';
const lawURL=k=>'https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode='+statutes[k][1];
const articleURL=(k,n)=>'https://law.moj.gov.tw/LawClass/LawSingle.aspx?flno='+encodeURIComponent(n)+'&pcode='+statutes[k][1];
const ref=(k,n)=>external(statutes[k][0]+(n?' 第 '+n+' 條':''),n&&/^[0-9-]+$/.test(n)?articleURL(k,n):lawURL(k));
function articles(k,n){
 const nos=n.replace('64～66-1','64、65、65-1、66、66-1').replace('167-1～167-3','167-1、167-2、167-3').split('、').flatMap(part=>{
   if(!/^\d+～\d+$/.test(part))return part.split('～');
   const [a,b]=part.split('～').map(Number);return Array.from({length:b-a+1},(_,i)=>String(i+a));
 });
 return '<div class="articleLinks">'+external(statutes[k][0]+'全文',lawURL(k))+nos.map(i=>external('第 '+i+' 條',articleURL(k,i))).join('')+'</div>';
}
const links=c=>'<div class="linklist">'+c.sources.map(x=>external(x.title,x.url)).join('')+'</div>';
const noteList=c=>'<ul>'+c.notes.map(n=>'<li>'+esc(n)+'</li>').join('')+'</ul>';
const byId=id=>topics.find(t=>t[0]===id);
const topicButton=(id,label)=>'<button class="textbtn" data-topic="'+id+'">'+(label||byId(id)[2])+icon(['area','escape','light'].includes(id)?'play':'book')+'</button>';
const storage='tw-permit-checklist-v1';
let cache={};
function noSave(){ $('saveText').textContent='無法寫入瀏覽器，離開前請列印留存' }
try {cache=JSON.parse(localStorage.getItem(storage)||'{}')||{}}catch{noSave()}
let city=cities.find(c=>c.name===cache.last)||cities[0],kind='doc',category='全部',query='';
function data(){return cache[city.name]||=( {state:{},flags:[]} )}
function save(){cache.last=city.name;try{ localStorage.setItem(storage,JSON.stringify(cache)) }catch{noSave()}}
const status=id=>data().state[id]||0;
const flags=()=>extras.filter(([id])=>data().flags.includes(id));
function groups(mode){
 const doc=mode==='doc', val=doc?paperwork:plans, split=doc?3:7;
 const local=(doc?city.forms:city.drawings).map((name,i)=>['local-'+mode+'-'+i,name,'請對照「'+city.office+'」適用的申請途徑與書表。若與通用項目相同，確認地方格式、簽章及繳交階段即可。',null,'地方']);
 const extra=flags().map(x=>['case-'+mode+'-'+x[0],...x[doc?2:3],'依案']);
 return [[doc?'基本申請文件':'基本工程圖說',val.slice(0,split)],[city.name+(doc?'送件書表':'圖說要求'),local],[doc?'書表與專業文件':'專業圖說與法規檢討',val.slice(split)],['案件條件加列',extra]].filter(x=>x[1].length>0);
}
const flat=mode=>groups(mode).flatMap(x=>x[1]);
function counts(rows){
 const done=rows.filter(x=>status(x[0])===1).length,skipped=rows.filter(x=>status(x[0])===2).length;
 return {done,skipped,total:rows.length-skipped,pending:rows.length-skipped-done};
}
function progress(){
 const d=counts(flat('doc')),p=counts(flat('plan')),total=d.total+p.total,done=d.done+p.done,skipped=d.skipped+p.skipped;
 const percent=total?Math.floor(done*100/total):0;
 document.querySelector('.counts').innerHTML='<div class="ring" style="--pct:'+percent+'%"><strong>'+percent+'<small>%</small></strong></div><div class="counter"><strong>已完成 '+done+' / '+total+' 項</strong><p>文件<span>'+d.done+' / '+d.total+'</span></p><p>圖說<span>'+p.done+' / '+p.total+'</span></p>'+(skipped?'<p>不適用<span>'+skipped+' 項</span></p>':'')+'</div>';
 for(let m of ['doc','plan']){$(m).querySelector('span').textContent=flat(m).length;$(m).setAttribute('aria-pressed',m===kind)}
 $('reset').disabled=!Object.values(data().state).some(Boolean);
}
function item(entry){
 let [id,name,hint,topic,tag]=entry;
 let marked=status(id),skip=marked===2,local=tag==='地方',req=tag==='法定'||tag.startsWith('≥');
 const alt=skip?'不適用':tag;
 let help=local?'<button class="textbtn" data-local>地方須知與來源</button>':topicButton(topic,'查看法規');
 if(kind==='doc'&&!local&&!id.startsWith('case-'))help+=external('中央書表',formsURL);
 if(id.includes('condo'))help+=ref('condo','56');
 if(id.includes('mountain'))help+=ref('sw','12');
 if(id.includes('demo'))help+=ref('law','78、79');
 if(id.includes('geoarea'))help+=ref('geo','8～11');
 if(!req)help+='<button data-skip="'+id+'">'+(skip?'恢復檢核':'標為不適用')+'</button>';
 return '<div class="row '+(marked===1?'done':skip?'ignored':'')+'"><div class="rowbar"><input type="checkbox" class="box" aria-label="'+esc(name)+'" data-check="'+id+'" '+(marked===1?'checked':skip?'disabled':'')+'><button data-detail="'+id+'" aria-expanded="false" aria-controls="more-'+id+'"><span class="label">'+esc(name)+'</span><span class="tag '+(skip?'':req?'required':local?'local':tag==='依案'?'maybe':'')+'">'+alt+'</span>'+icon('down')+'</button></div><div class="detail" id="more-'+id+'" hidden><p>'+esc(hint)+'</p><div class="detailLinks">'+help+'</div></div></div>';
}
function renderRows(){
 const only=$('openOnly').checked;
 const body=groups(kind).map(([name,list])=>{
   const show=only?list.filter(x=>!status(x[0])):list;
   const c=counts(list);
   return show.length?'<section><div class="grouphead"><h3>'+name+'</h3><small>'+c.done+' / '+c.total+'</small></div><div class="group">'+show.map(item).join('')+'</div></section>':'';
 }).join('');
 $('rows').innerHTML=body||'<div class="empty">此分頁已無待辦項目。<button class="outline" id="showAll">顯示全部項目</button></div>';
 progress();
}
function renderList(){
 $('city').value=city.name;
 $('optCount').textContent=flags().length||'';
 $('conditions').innerHTML=flags().map(x=>'<button class="filtertag" data-options>'+x[1]+'</button>').join('');
 $('local').innerHTML='<h2>'+icon('building')+city.name+'送件須知</h2><p class="office">'+esc(city.office)+'</p><p>'+esc(city.notes[0])+'</p><button class="outline" data-local>地方須知與表單</button>';
 renderRows();
}
function modal(title,html){
 $('dlgTitle').textContent=title;
 $('dialogbody').innerHTML=html;
 if(!$('dialog').open)$('dialog').showModal();
 $('dialog').scrollTop=0;
 $('close').focus({preventScroll:true});
}
function showCity(){
 modal(city.name+'送件須知','<p>'+esc(city.office)+'</p>'+noteList(city)+'<h3>地方書表與查核依據</h3><p class="note">'+(city.level==='forms'?'本區整理可取得的書表與流程，未涵蓋完整收件清單。':'本區摘錄申請清單或地方規定，請核對受理機關的完整版本。')+'公會協檢與行政掛號可能分屬不同階段。</p>'+links(city)+'<h3>中央書表</h3>'+external('國土管理署｜建築執照申請審核書表',formsURL));
}
function options(){
 modal(city.name+'案件條件','<p>勾選符合的條件，會在文件與圖說清單各加列提醒。未勾選的條件仍須由設計人確認是否適用。</p><div class="formgrid">'+extras.map(x=>'<label><input class="box" type="checkbox" value="'+x[0]+'" '+(data().flags.includes(x[0])?'checked':'')+'>'+x[1]+'</label>').join('')+'</div><div class="buttons"><button class="outline" id="cancel">取消</button><button id="apply" class="solid">套用條件</button></div>');
}
function showRule(id){
 let [,cat,title,summary,k,n,one,two,three]=byId(id);
 let more=({line:ref('law','42'),soil:ref('geo','8～11'),slope:ref('sw','12'),structure:ref('law','13、32'),scale:external('國土管理署書表',formsURL),apply:external('國土管理署書表',formsURL),air:ref('equipment'),water:ref('law','32'),use:ref('law','30、31')})[id]||'';
 modal(title,'<span class="filtertag">'+cat+'</span><h3>'+summary+'</h3><p>'+one+'</p>'+diagram(id)+'<h3>判斷條件與例外</h3><p>'+two+'</p><h3>送件圖說怎麼核對</h3><p>'+three+'</p><p class="note">本頁摘要供初步檢核，完整附表、例外及適用版本請查原文。</p><div class="refBox">'+articles(k,n)+more+'</div>');
 startDiagram($('dialogbody'));
}
function ruleCards(){
 const matches=topics.filter(t=>(category==='全部'||t[1]===category)&&[...t,statutes[t[4]][0]].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
 $('ruleCards').innerHTML=matches.map(([id,cat,title,intro,k,n])=>'<button class="paper topic" data-topic="'+id+'"><span class="topline"><small>'+cat+'</small>'+(['area','escape','light'].includes(id)?'<span>'+icon('play')+'互動圖解</span>':'')+'</span><h2>'+title+'</h2><p>'+intro+'</p><span class="ref">'+statutes[k][0].replace('建築技術規則建築','').replace('建築技術規則','')+' § '+n+'</span></button>').join('')||'<div class="empty paper">沒有相符的主題。請更換關鍵字或切換分類。<button id="clearQuery" class="outline">清除篩選</button></div>';
 document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b.dataset.filter===category);b.setAttribute('aria-pressed',b.dataset.filter===category)});
}
function renderRules(){
 $('rules').innerHTML='<div class="titleblock"><h1>法規圖解</h1><p>從申請文件到設計圖說，查閱 '+topics.length+' 個常用主題的適用條件、計算範例與條文依據。</p></div><div class="filterbar">'+['全部',...new Set(topics.map(t=>t[1]))].map(c=>'<button class="outline" data-filter="'+c+'">'+c+'</button>').join('')+'<input type="search" id="search" aria-label="搜尋法規主題" placeholder="搜尋主題、條號或關鍵字"></div><div class="rulegrid" id="ruleCards"></div>';
 $('search').value=query;
 $('search').oninput=e=>{query=e.target.value;ruleCards()};ruleCards();
}
function renderSources(){
 const all=[city,...cities.filter(c=>c!==city)];
 $('sources').innerHTML='<div class="titleblock"><h1>資料來源</h1><p>整理日期 2026 年 12 月 27 日。收錄中央法規、書表和 '+cities.reduce((s,c)=>s+c.sources.length,0)+' 個地方機關或建築師公會來源。</p></div><article class="paper sourcesPanel"><h2>清單適用範圍</h2><p>本工具以一般新建建造執照為主。增改修建、變更設計、雜項執照、農舍、工廠及特殊地區等，另有適用程序，請洽有管轄權的機關。地方資料為摘錄，未逐筆涵蓋全部申請途徑、專案審查與後續補件。</p><p>「法定」依建築法第 30 至 32 條整理。「地方」指當地表單、圖說或協審重點，請依案件選用。「依案」與「檢討」供確認適用性，未必須獨立成冊。確認免附後可標為不適用。進度只代表個人備件紀錄。</p><p>資料為整理日所查得的版本，未自動同步。部分公會表單、自治條例轉載及作業範本較早。請核對送件日的生效條文、過渡規定、地方最新公告及建築師簽證意見。</p><p>清單勾選與案件條件依縣市分開，在此瀏覽器每縣市保留一組。換案請先列印，再重設進度並調整條件。清除網站資料、更換瀏覽器或網域不會保留原進度。</p></article><article class="paper sourcesPanel"><h2>中央法規與書表</h2><div class="linklist">'+['law','general','design','structure','equipment','geo','sw','condo'].map(k=>ref(k)).join('')+external('國土管理署｜建築執照申請審核書表',formsURL)+'</div></article><article class="paper sourcesPanel"><h2>各縣市資料</h2><p>展開縣市查看承辦機關、書表和適用限制。部分連結會直接下載檔案。</p>'+all.map((c,i)=>'<details '+(i?'':'open')+'><summary>'+c.name+'　<span class="tag">'+(c.level==='forms'?'地方書表':'申辦清單或自治條例')+'</span></summary><p>'+esc(c.office)+'</p>'+noteList(c)+links(c)+'</details>').join('')+'</article>';
}
function page(){
 const section=['sources','rules'].includes(location.hash.slice(1))?location.hash.slice(1):'list';
 for(let p of ['list','rules','sources'])$(p).hidden=p!==section;
 $('hero').hidden=section!=='list';
 document.querySelectorAll('nav a').forEach(a=>{const active=a.dataset.page===section;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 if(section==='rules')renderRules();else if(section==='sources')renderSources();else renderList();
 document.title=({list:city.name+'建照送件清單',rules:'法規圖解',sources:'資料來源'})[section]+'｜建照筆記';
 window.scrollTo(0,0);
}
function printLayout(){
 const sel=flags().map(x=>x[1]).join('、')||'未另外勾選';
 let html='<h1>'+city.name+'｜建照送件清單</h1><p>一般新建案　'+esc(city.office)+'　　列印日 '+new Date().toLocaleDateString('zh-TW')+'</p><p>加列條件　'+sel+'</p>'+noteList(city);
 for(let m of ['doc','plan']){
  const c=counts(flat(m));
  html+='<h2>'+(m==='doc'?'文件清單':'圖說清單')+'　已完成 '+c.done+' / '+c.total+'　不適用 '+c.skipped+'</h2>';
  for(const [g,items] of groups(m)){
   html+='<h3>'+esc(g)+'</h3>';
   for(const [id,name,,topic,label] of items)html+='<p class="pr">'+['□','☑','免'][status(id)]+'　'+esc(name)+'　〔'+label+'〕'+(topic?'　'+byId(topic)[2]:'')+'</p>';
  }
 }
 html+='<h2>地方來源</h2>'+links(city)+'<p>本表列出兩頁籤全部檢核項目，含已標不適用者。地方書表與通用文件重疊時，依受理機關要求備份。資料整理於 2026/12/27，請按個案核對現行法令、圖說比例尺及地方公告。</p>';
 $('printArea').innerHTML=html;
}
$('architecture').innerHTML=elevation();
document.querySelectorAll('i[data-i]').forEach(el=>el.innerHTML=icon(el.dataset.i));
const order=[['北部','臺北市 新北市 基隆市 桃園市 新竹市 新竹縣'],['中部','苗栗縣 臺中市 彰化縣 南投縣 雲林縣'],['南部','嘉義市 嘉義縣 臺南市 高雄市 屏東縣'],['東部','宜蘭縣 花蓮縣 臺東縣'],['離島','澎湖縣 金門縣 連江縣']];
$('city').innerHTML=order.map(([a,b])=>'<optgroup label="'+a+'">'+b.split(' ').map(n=>'<option>'+n+'</option>').join('')+'</optgroup>').join('');
$('picks').innerHTML=topics.slice(0,3).map(t=>topicButton(t[0])).join('');
$('city').onchange=e=>{city=cities.find(c=>c.name===e.target.value);$('openOnly').checked=false;save();renderList();document.title=city.name+'建照送件清單｜建照筆記'};
for(let t of ['doc','plan'])$(t).onclick=()=>{kind=t;renderRows()};
$('openOnly').onchange=renderRows;
$('rows').addEventListener('change',e=>{
 const id=e.target.dataset.check;if(!id)return;
 data().state[id]=e.target.checked?1:0;save();
 if($('openOnly').checked){renderRows();return}
 e.target.closest('.row').classList.toggle('done',e.target.checked);
 const c=counts(groups(kind).find(g=>g[1].some(i=>i[0]===id))[1]);
 e.target.closest('section').querySelector('small').textContent=c.done+' / '+c.total;
 progress();
});
document.addEventListener('click',e=>{
 const button=e.target.closest('button');if(!button)return;
 const d=button.dataset;
 if(d.detail){
   const panel=$('more-'+d.detail);panel.hidden=!panel.hidden;button.setAttribute('aria-expanded',!panel.hidden);
 }else if(d.skip){
   data().state[d.skip]=status(d.skip)===2?0:2;save();renderRows();
   document.querySelector('[data-detail="'+d.skip+'"]')?.focus({preventScroll:true});
 }else if(d.topic)showRule(d.topic);
 else if('local' in d)showCity();
 else if(d.filter){category=d.filter;ruleCards()}
 else if('options' in d||button.id==='options')options();
 else switch(button.id){
   case 'close':case 'cancel':$('dialog').close();break;
   case 'apply':data().flags=Array.from($('dialogbody').querySelectorAll('input:checked'),e=>e.value);save();$('dialog').close();renderList();break;
   case 'reset':modal('重設'+city.name+'的進度？','<p>會清除這個縣市所有已完成及不適用的標記，保留案件條件。其他縣市不受影響。</p><div class="buttons"><button id="cancel" class="outline">取消</button><button id="confirmReset" class="solid">確認重設</button></div>');break;
   case 'confirmReset':data().state={};save();$('dialog').close();renderList();break;
   case 'clearQuery':category='全部';query='';renderRules();break;
   case 'showAll':$('openOnly').checked=false;renderRows();break;
   case 'toTop':window.scrollTo(0,0);break;
   case 'print':printLayout();window.print();break;
 }
});
$('dialog').addEventListener('click',e=>{if(e.target===$('dialog')){let r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}});
window.addEventListener('beforeprint',printLayout);
window.addEventListener('hashchange',page);
page();
