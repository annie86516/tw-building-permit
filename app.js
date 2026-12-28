'use strict';
const $=id=>document.getElementById(id);
const vectors={download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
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
const links=c=>'<div class="sourceList">'+c.sources.map(x=>'<div>'+external(x.title,x.url)+'<small>'+esc(x.kind+' · '+x.date)+(x.warn?' · '+esc(x.warn):'')+'</small></div>').join('')+'</div>';
const noteList=c=>'<ul>'+c.notes.map(n=>'<li>'+esc(n)+'</li>').join('')+'</ul>';
const byId=id=>topics.find(t=>t[0]===id);
const topicButton=(id,label)=>'<button class="textbtn" data-topic="'+id+'">'+(label||byId(id)[2])+icon(['area','escape','light'].includes(id)?'play':'book')+'</button>';
const storage='tw-permit-checklist-v1';
let cache={};
function noSave(){ $('saveText').textContent='無法寫入瀏覽器，離開前請列印留存' }
try {cache=JSON.parse(localStorage.getItem(storage)||'{}')||{}}catch{noSave()}
const params=new URLSearchParams(location.search||'');
let city=cities.find(c=>c.name===params.get('city'))||cities.find(c=>c.name===cache.last)||cities.find(c=>c.name==='屏東縣'),kind='doc',category='全部',query='';
function data(){return cache[city.name]||=( {state:{},flags:[]} )}
function save(){cache.last=city.name;try{ localStorage.setItem(storage,JSON.stringify(cache)) }catch{noSave()}}
const status=id=>data().state[id]||0;
const flags=()=>extras.filter(([id])=>hasCondition(id)||id==='farm'&&hasCondition('agri'));
const currentTrack=()=>city.name==='屏東縣'?(data().track||'縣府一般'):'';
const routes=['縣府一般','縣府協審','公會掛號','農業科技園區','墾丁國家公園'];
function cityRows(mode){
 const entries=mode==='doc'?city.forms:city.drawings,track=currentTrack();
 return entries.filter(x=>fitsCase(x)&&(!x.track||x.track===track||track==='縣府協審'&&x.track==='縣府一般'))
 .map(x=>['reg-'+mode+'-'+x.key,x.name,x.detail||'依該機關原表確認申請條件及附件。',null,'地方',x]);
}
function groups(mode){
 const doc=mode==='doc', val=doc?paperwork:plans, split=doc?3:7;
 const extra=flags().map(x=>['case-'+mode+'-'+x[0],...x[doc?2:3],'依案']);
 let local=cityRows(mode),track=currentTrack(),label=doc?'書件':'圖說';
 let section=[[city.name+(track?' · '+track:'')+'送件'+label,local]];
 if(city.name==='高雄市'){
  section=[['公會委審 · '+label,local.filter(isAgencyRow)],['高雄市 · 一般案與共用'+label,local.filter(r=>!isAgencyRow(r))]];
 }
 if(track==='縣府一般'||track==='縣府協審'){
  const bins=new Map();
  for(const r of local){
   const x=r[5],s=x.scope;
   const bucket=x.track==='縣府協審'?'協審加列'+label:doc?
    s.startsWith('卷宗封面')?'屏東縣府 · 卷宗封面內頁':s.startsWith('圖袋外')?'圖袋外 · 第 1 至 27 項':
    /^(排水|授權建管科)/.test(s)?'排水搭排及都市設計':/^(加註|施工計畫|核發|掛號後)/.test(s)?'核發、開工與後續列管':
    /^(掛號｜|縣府｜)/.test(s)?'文件時效與通知補正':
    /^(併拆除｜時限|增建或|農舍｜|原保地)/.test(s)?'其他案件與專案條件':'地方自主檢視及個案附件':
    s.startsWith('不彌封')?'不彌封圖袋 · 附表一':s.startsWith('彌封')?'彌封圖袋 · 附表二':/^(建築線前置|一般圖說)/.test(s)?'屏東縣府 · 建築線與一般圖說':'專項圖說及地方規定';
   if(!bins.has(bucket))bins.set(bucket,[]);
   bins.get(bucket).push(r);
  }
  section=Array.from(bins).sort(([a],[b])=>Number(b.startsWith('協審加列'))-Number(a.startsWith('協審加列')));
 }
 return [...section,[doc?'全國通用 · 基本申請文件':'全國通用 · 基本工程圖說',val.slice(0,split)],['案件條件加列',extra],[doc?'通用書表與專業文件':'專業圖說與法規檢討',val.slice(split).filter(fitsCommonCase)]].filter(x=>x[1].length>0);
}
function formCode(row){
 if(row[5]?.noAutoForm)return null;
 if(row[5]?.centralCode)return row[5].centralCode;
 const [id,name]=row,code=name.match(/\b([AD]\d{2}-\d+)\b/i)?.[1]?.toUpperCase();
 if(code)return officialForms[code]?code:null;
 if(name==='雜項工作物概要表')return 'A21-4';
 if(name==='起造人委託建築師之委託書')return 'A11-5';
 if(id==='case-doc-other')return 'A12-4';
 if(id==='case-doc-demo')return 'D11-1';
 if(/範圍圖$|索引|自檢|查核|切結|變更設計|免附證明|\bP[12]\b/.test(name))return null;
 const ways=[[/^(建造執照申請書|建造[（(]雜項[)）]執照申請書|建照申請書)$/,'A11-1'],[/^起造人名冊/,'A11-2'],[/^設計人名冊/,'A11-3'],[/^建築物概要表/,'A11-4'],[/^(建築師委託書|起造人委託建築師委託書|請領建築執照委託書)$/,'A11-5'],[/^(建築物)?增建概要表/,'A11-6'],[/^地號表/,'A12-2'],[/^土地使用權同意書/,'A12-4'],[/^(使用)?共同壁(使用)?協[定議]書/,'A12-5'],[/^(建造執照及雜項執照)?規定項目審查表$/,'A13-2'],[/^使用道路申請書/,'A13-3'],[/^拆除執照申請書/,'D11-1']];
 return ways.find(([pattern])=>pattern.test(name))?.[1];
}
function resource(row){
 const [id,name,hint,topic,tag,x]=row,src=x&&city.sources[x.src],code=formCode(row);
 const drawing=id.startsWith('reg-plan-')||id.startsWith('case-plan-')||plans.some(p=>p[0]===id);
 if(!drawing&&x?.url&&/ODT/i.test(x.linkTitle)&&code&&city.name!=='臺北市')return ['中央 DOC',officialForms[code],'file'];
 if(x?.url)return [x.warn?'檔案待核':x.linkTitle,x.url,x.warn?'warn':x.file||/DOC|ODT|PDF|XLS|下載|檔案/i.test(x.linkTitle)?'file':'page'];
 if(!drawing&&code&&officialForms[code])return ['中央 DOC',officialForms[code],'file'];
 if(!drawing&&/^(土地登記|地籍圖謄本|土地第一類|第一類土地登記|建物登記謄本)/.test(name))return ['申領謄本',transcript,'page'];
 if(src){
  if(x?.uploadTypes)return ['命名規則',src.url,'page'];
  if(src.warn)return ['來源待核',src.url,'warn'];
  if(src.kind==='法規')return ['法規依據',src.url,'page'];
  if(src.kind==='系統')return ['申辦系統',src.url,'page'];
  if(src.kind==='公會')return [src.file?'公會原表':'公會專區',src.url,'page'];
  return [src.file?(drawing?'圖說依據':'原表核對'):(drawing?'製圖依據':'機關說明'),src.url,'page'];
 }
 if(['upload','signature','engsig'].includes(id))return ['書表系統',formSystem,'page'];
 if(id.includes('condo'))return ['條例 §56',articleURL('condo','56'),'page'];
 if(id.includes('geoarea')||id==='soilsearch')return ['地質法 §8',articleURL('geo','8'),'page'];
 if(id.includes('mountain'))return ['水保法 §12',articleURL('sw','12'),'page'];
 if(id.includes('demo'))return ['建築法 §79',articleURL('law','79'),'page'];
 if(['location','site','floor','face','section','detail','drain','instructions','stru','calc','services','equip'].includes(id))return ['建築法 §32',articleURL('law','32'),'page'];
 if(['rights','applicant','agency','former','precheck','counts','waste'].includes(id))return ['書件索引',formsURL,'page'];
 if(['photo','limit','bline','zoning'].includes(id))return ['地方規定',city.sources[0].url,'page'];
 const [, , , ,key,num]=byId(topic),n=num.split(/[、～]/)[0];
 return [drawing?'製圖依據':'檢核依據',n&&/^\d+(-\d+)?$/.test(n)?articleURL(key,n):lawURL(key),'page'];
}
function rowLink(row){
 let [label,url,type]=resource(row);
 if(row[5]?.draft)return '<span class="formatLinks">'+draftLink(row[5].draft)+'</span>';

 const localWord=city.name==='臺北市'&&row[5]?.url&&/ODT/i.test(label)&&formCode(row);
 const firstLink=localWord?'<a class="rLink file" href="'+esc(officialForms[formCode(row)])+'" rel="noopener noreferrer" target="_blank" title="中央通用版，地方格式請核對市府原表">中央 DOC'+icon('download')+'</a>':'';
 return '<span class="formatLinks">'+firstLink+'<a class="rLink '+type+'" href="'+esc(url)+'" rel="noopener noreferrer" target="_blank" aria-label="'+esc(row[1]+'，'+label)+'" title="'+esc(label)+'">'+esc(localWord?(/^起造人名冊/.test(row[1])?'法人版 ODT':'市府 ODT'):label)+icon(type==='file'?'download':'link')+'</a></span>';
}
function listTools(){
 const t=currentTrack(),tips={'縣府一般':'依序檢查卷宗封面、圖袋外文件與圖袋內圖說。','縣府協審':'先核對協審資格與加列書件，再備齊縣府一般案資料。','公會掛號':'此為建築師登記作業。完成後仍須核對縣府或園區的送件清單。','農業科技園區':'基地在園區管轄範圍時，使用園區管理中心的收件資料。','墾丁國家公園':'管理處附件查核時維護中。公會轉載表僅供比對，請向管理處確認版本。'};
 $('routes').hidden=!t;
 $('routes').innerHTML=t?'<div class="routeline"><b>送件途徑</b>'+routes.filter(track=>track!=='縣府協審').map((track,i)=>'<button data-route="'+track+'" aria-pressed="'+(t===track||i===0&&t==='縣府協審')+'">'+(i===0?'縣府建照':track)+'</button>').join('')+'</div><div class="routehint">'+tips[t]+' 地方檢核共 '+(cityRows('doc').length+cityRows('plan').length)+' 項，另列全國通用及案件條件。各項依適用情形確認。</div>':'';
 const keys=t==='縣府一般'?[0,3,4,5]:t==='縣府協審'?[16,13,0,3,4,5]:!t?city.sources.map((x,i)=>i).filter(i=>!city.sources[i].warn&&sourceApplies(city.sources[i])&&/掛號|應備|審查表|表單|專區|檢核表|申請表|自檢表|協檢|協審|自主檢查|排序|排列|表格|書表|流程/.test(city.sources[i].title)).slice(0,3):[];
 const shortNames={0:'應備一覽表',3:'P1 書件表',4:'P2 圖說表',5:'圖袋附表',16:'協審檢查表',13:'協審要點'};
 $('local').innerHTML='<h2>'+icon('building')+city.name+'送件須知</h2><p class="office">'+esc(city.office)+'</p><p>'+esc(t&&t!=='縣府一般'?tips[t]:city.notes[0])+'</p>'+(keys.length?'<div class="localref">'+keys.map(i=>external(t?shortNames[i]:city.sources[i].title,city.sources[i].url)).join('')+'</div>':'')+'<button class="outline" data-local>核對表單、期限與待確認項目</button>';
}
function gaps(c){return '<div class="limits"><strong>送件前仍須確認</strong><ul>'+c.gaps.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>'}


if(city.name==='屏東縣'&&routes.includes(params.get('route')))data().track=params.get('route');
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
 $('reset').disabled=!Object.values(data().state).some(Boolean)&&!Object.keys(data().review||{}).length&&!Object.keys(data().memos||{}).length&&![...userSheets.keys()].some(k=>k.startsWith(city.name+'|'));
}
function scopeText(x){
  if(!x)return '';
  const b=[x.scope];
  for(const k of ['p1','p2'])if(x[k]&&!x.scope.startsWith(k.toUpperCase()+' '))b.push(k.toUpperCase()+' '+x[k]);
  return b.join(' · ');
 }
function requiredForReview(row){
 const [, ,hint, ,tag,x]=row;
 if(tag==='法定'||tag.startsWith('≥'))return true;
 if(x?.optionalCase||!x?.scope?.includes('表列必附'))return false;
 return !/併拆|另案拆除|另案專用/.test(x.scope)&&!/免附|免重複|得免|可免/.test(hint);
}
function item(entry){
 const [id,name,hint,topic,tag,x]=entry,src=x&&city.sources[x.src];
 const marked=status(id),skip=marked===2,req=requiredForReview(entry);
 let help=x?external(src.title,src.url)+'<small>'+esc(src.kind+' · '+src.date)+'</small><button class="textbtn" data-local>地方須知</button>':topicButton(topic,'查看法規');
 if(x?.draft)help+='<small>備件草稿由本站整理，非市府正式表單。正式送件前請確認窗口格式。</small>';
 if(x?.auditSource&&x.auditSource!==src.url&&x?.khIndex!==72)help+=external('本次核對依據',x.auditSource);
 if(x?.previous&&x.previous!==x.url)help+=external('原列附件',x.previous);
 if(x?.linkSource)help+=external(x.linkName+' 出處',x.linkSource);
 if(x?.prev)help+=external('地方補充資料',x.prev);
 if(x?.otherFormat)help+=external('其他格式 ODT',x.otherFormat);
 help+=relatedAccess(entry)+relatedButton(entry);
 if(x?.p1&&x.src!==3)help+=external('P1 書件表',city.sources[3].url);
 if(x?.p2&&x.src!==4)help+=external('P2 圖說表',city.sources[4].url);
 if(x?.warn||src?.warn)help+='<span class="caution">'+esc(x.warn||src.warn)+'</span>';
 if(kind==='doc'&&formCode(entry)&&resource(entry)[1]!==officialForms[formCode(entry)]&&!(city.name==='臺北市'&&x?.url&&/ODT/.test(x.linkTitle)))help+=external('中央 '+formCode(entry)+' DOC',officialForms[formCode(entry)]);
 if(kind==='doc'&&(!x||formCode(entry)))help+=external('中央書表目錄',formsURL);
 if(!req||skip)help+='<button data-skip="'+id+'">'+(skip?'恢復檢核':'標為不適用')+'</button>';
 return '<div class="row '+(marked===1?'done':skip?'ignored':'')+'"><div class="rowbar"><input type="checkbox" class="box" aria-label="'+esc(name)+'" data-check="'+id+'" '+(marked===1?'checked':skip?'disabled':'')+'><button data-detail="'+id+'" aria-expanded="false" aria-controls="more-'+id+'"><span class="label">'+esc(name)+(markOf(id)?'<em class="flagged">'+(markOf(id)==='missing'?'缺件':'需調序')+'</em>':'')+(x?'<small>'+esc(scopeText(x))+(skip?' · 已標不適用':'')+'</small>':'')+'</span>'+(x?'':'<span class="tag '+(skip?'':req?'required':tag==='依案'?'maybe':'')+'">'+(skip?'不適用':tag)+'</span>')+icon('down')+'</button>'+rowLink(entry)+'</div><div class="detail" id="more-'+id+'" hidden><p>'+esc(hint)+'</p>'+(data().memos?.[id]?'<p class="savedNote">備註　'+esc(data().memos[id])+'</p>':'')+'<div class="detailLinks">'+help+'</div></div></div>';
}
function renderRows(){
 const only=$('openOnly').checked,search=$('itemSearch').value.trim().normalize('NFKC').toLowerCase(),local=$('localOnly').checked;
 const choices=[];
 const body=groups(kind).map(([name,list],idx)=>{
   const show=list.filter(x=>(!only||!status(x[0]))&&(!local||!!x[5])&&(!search||[x[1],x[2],scopeText(x[5]),x[5]?.track,formCode(x)].join(' ').normalize('NFKC').toLowerCase().includes(search)));
   const c=counts(list);
   if(show.length)choices.push('<option value="group-'+idx+'">'+esc(name)+'（'+show.length+'）</option>');
   return show.length?'<section id="group-'+idx+'"><div class="grouphead"><h3>'+esc(name)+'</h3><small>'+c.done+' / '+c.total+'</small></div><div class="group">'+show.map(item).join('')+'</div></section>':'';
 }).join('');
 $('jump').innerHTML='<option value="">跳至分組</option>'+choices.join('');
 $('jump').disabled=!choices.length;
 $('rows').innerHTML=body||'<div class="empty">這個分頁沒有符合條件的項目。<button class="outline" id="showAll">清除篩選</button> <button class="textbtn" data-options>查看案件條件</button></div>';
 progress();
}
function renderList(){
 $('city').value=city.name;
 renderConditions();
 listTools();renderRows();
}
function setRoute(track){
 data().track=track;save();$('openOnly').checked=false;$('itemSearch').value='';renderList();updateCityUrl();
}
function updateCityUrl(){
 try{const u=new URL(location.href);u.searchParams.set('city',city.name);if($('book').hidden)for(const k of ['scope','p','view'])u.searchParams.delete(k);if(currentTrack())u.searchParams.set('route',currentTrack());else u.searchParams.delete('route');history.replaceState(null,'',u.href)}catch{}
}

function modal(title,html){
 $('dlgTitle').textContent=title;
 $('dialogbody').innerHTML=html;
 if(!$('dialog').open)$('dialog').showModal();
 $('dialog').scrollTop=0;
 $('close').focus({preventScroll:true});
}
function showCity(){
 modal(city.name+'送件須知','<p>'+esc(city.office)+'</p>'+auditNotice(city)+noteList(city)+'<h3>地方書表與查核依據</h3><p class="note">核對表列日期、掛號與協審階段。日期未標示的檔案以機關現掛版本為準。</p>'+links(city)+'<h3>中央書表</h3>'+external('國土管理署｜建築執照申請審核書表',formsURL));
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
 $('rules').innerHTML='<div class="titleblock"><h1>動畫與法規圖解</h1><p>從申請文件到設計圖說，查閱 '+topics.length+' 個常用主題的適用條件、計算範例與條文依據。</p></div><button class="outline plainLookup" id="plainLookup">查 70 個常見建照用語</button><details class="paper directory" id="animations" open><summary>逐條動畫目錄</summary><div id="motionIndex"></div></details><h2 class="commonTitle">常用檢討主題</h2><div class="filterbar">'+['全部',...new Set(topics.map(t=>t[1]))].map(c=>'<button class="outline" data-filter="'+c+'">'+c+'</button>').join('')+'<input type="search" id="search" aria-label="搜尋法規主題" placeholder="搜尋主題、條號或關鍵字"></div><div class="rulegrid" id="ruleCards"></div>';
 motionDirectory();$('search').value=query;
 $('search').oninput=e=>{query=e.target.value;ruleCards()};ruleCards();
}
function renderSources(){
 const all=[city,...cities.filter(c=>c!==city)];
 $('sources').innerHTML='<div class="titleblock"><h1>資料來源與版本</h1><p>2026 年 12 月 28 日整理，共 '+cities.reduce((n,c)=>n+c.sources.length,0)+' 筆各地查核來源紀錄（含共用書表）。點開各縣市查看發布日、表列版次及未能確認的部分。</p></div><article class="paper sourcesPanel"><h2>表單怎麼選</h2><p>以一般新建案為主。先依基地與受理途徑選表，確認掛號、協審、補正、核發副本或開工的繳交時點。依案件條件顯示相關書圖，未勾選不代表免附。資料來源頁保留各案別原表，方便查核。清單中的檢核點可能共用同一份附件，正式份數請以受理機關通知為準。</p><p>「中央 DOC」由國土管理署提供。地方如要求系統條碼、電子簽章或專用格式，請優先採其規定。公會檔案僅用於相應作業。範例、原表及製圖依據供比對，照片、設計圖、計算書及個案核准文件須另行製作或申領。</p><p>本頁提供情境試算與送件建議，範例不代表實際核准結果。有出處的歷史函釋另列原文連結。已核實同份 Word 的表單會優先連至 DOC 或 DOCX。若中央與地方檔案並列，仍須核對地方要求。部分檔案僅有 ODT。資料為人工整理的公開版本，部分原表未標版次，部分直連有網路限制。發布日、修正日與施行日可能不同，請另查申請日的法令、過渡規定與機關公告。法規原文取自全國法規資料庫，繁複表列及補充圖檔請併開官方原件。</p><p>進度只存於此瀏覽器，每縣市一組。「只看地方」及關鍵字不會變更總進度或列印範圍。不同案件請先列印再重設進度。這次改版保留可對應的通用勾選，地方舊序號已改為分項，請重新查核。</p></article><article class="paper sourcesPanel"><h2>中央書表下載</h2><div class="linklist">'+external('國土管理署｜全部書表及修訂紀錄',formsURL)+external('建築執照書表系統',formSystem)+external('地政電子謄本',transcript)+'</div><div class="formLibrary">'+Object.keys(officialForms).map((code,i)=>external(code+' '+formNames[i]+' · DOC',officialForms[code])).join('')+'</div></article><article class="paper sourcesPanel"><h2>中央法規</h2><div class="linklist">'+Object.keys(statutes).map(k=>ref(k)).join('')+'</div></article><article class="paper sourcesPanel"><h2>地方清單與版本</h2>'+all.map((c,i)=>'<details '+(i?'':'open')+'><summary>'+c.name+'　<span class="tag">'+c.forms.length+' 項書件 · '+c.drawings.length+' 項圖說</span></summary><p>'+esc(c.office)+'</p>'+auditNotice(c)+noteList(c)+links(c)+'</details>').join('')+'</article>';
}

function page(){
 const key=location.hash.slice(1).split('/')[0],section=['laws','sources','rules','book'].includes(key)?key:'list';
 for(let p of ['list','rules','laws','sources','book'])$(p).hidden=p!==section;
 $('hero').hidden=section!=='list';
 document.querySelectorAll('nav a').forEach(a=>{const active=a.dataset.page===section;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 const printText=section==='book'?'列印檢查簿':location.hash.startsWith('#laws/')?'列印本條':'列印清單';
 $('print').querySelector('span').textContent=printText;
 $('print').setAttribute('aria-label',printText);
 if(section==='book')openBinder();else if(section==='laws')lawForm();else if(section==='rules')renderRules();else if(section==='sources')renderSources();else renderList();
 document.title=({list:city.name+'建照送件清單',book:'送件檢查簿',rules:'法規圖解',laws:'逐條法規',sources:'資料來源'})[section]+'｜建照筆記';
 window.scrollTo(0,0);
 if(section==='list'&&location.hash.startsWith('#list/'))revealItem(location.hash.split('/')[1]);
}
function printLayout(){
 if(location.hash==='#book'&&bookView.sheets.length)return bookPrint();
 if(location.hash.startsWith('#laws/')){
  const node=document.querySelector('#laws .directArticle');
  if(node){const content=node.cloneNode(true);content.querySelectorAll('button,.readingNav,summary,svg.ico').forEach(e=>e.remove());content.querySelectorAll('details').forEach(e=>e.open=true);$('printArea').replaceChildren(content);return}
 }
 const sel=esc(conditionSummary());
 let html='<h1>'+city.name+esc(currentTrack()?' · '+currentTrack():'')+'｜建照送件清單</h1><p>一般新建案　'+esc(city.office)+'　　列印日 '+new Date().toLocaleDateString('zh-TW')+'</p><p>案件條件　'+sel+'</p>'+noteList({...city,notes:city.notes.filter(n=>city.name!=='高雄市'||hasCondition('agency')||!n.startsWith('委託公會審查'))})+gaps(city);
 for(let m of ['doc','plan']){
  const c=counts(flat(m));
  html+='<h2>'+(m==='doc'?'文件清單':'圖說清單')+'　已完成 '+c.done+' / '+c.total+'　不適用 '+c.skipped+'</h2>';
  for(const [g,items] of groups(m)){
   html+='<h3>'+esc(g)+'</h3>';
   for(const row of items){
    const [id,name,hint,topic,label,x]=row;
    html+='<p class="pr">'+(markOf(id)==='missing'?'缺件':markOf(id)==='order'?'調序':['□','☑','免'][status(id)])+'　'+esc(name)+'　〔'+esc(scopeText(x)||label)+'〕 '+rowLink(row)+(x?'<br><small>'+esc(hint)+'</small>':'')+(data().memos?.[id]?'<br><strong>備註　'+esc(data().memos[id])+'</strong>':'')+'</p>';
   }
  }
 }
 html+='<h2>地方來源</h2>'+links({...city,sources:city.sources.filter(sourceApplies)})+'<p>本表依已勾選的案件條件列出兩頁籤的檢核項目，含已標不適用者。地方書表與通用文件重疊時，依受理機關要求備份。資料整理於 2026/12/28，請按個案核對現行法令、圖說比例尺及地方公告。</p>';
 $('printArea').innerHTML=html;
}
$('architecture').innerHTML=elevation();
document.querySelectorAll('i[data-i]').forEach(el=>el.innerHTML=icon(el.dataset.i));
const order=[['北部','臺北市 新北市 基隆市 桃園市 新竹市 新竹縣'],['中部','苗栗縣 臺中市 彰化縣 南投縣 雲林縣'],['南部','嘉義市 嘉義縣 臺南市 高雄市 屏東縣'],['東部','宜蘭縣 花蓮縣 臺東縣'],['離島','澎湖縣 金門縣 連江縣']];
$('city').innerHTML=order.map(([a,b])=>'<optgroup label="'+a+'">'+b.split(' ').map(n=>'<option>'+n+'</option>').join('')+'</optgroup>').join('');
$('picks').innerHTML=topics.slice(0,3).map(t=>topicButton(t[0])).join('');
$('city').onchange=e=>{city=cities.find(c=>c.name===e.target.value);$('openOnly').checked=false;$('itemSearch').value='';save();updateCityUrl();renderList();document.title=city.name+'建照送件清單｜建照筆記'};
for(let t of ['doc','plan'])$(t).onclick=()=>{kind=t;renderRows()};
$('openOnly').onchange=renderRows;
$('itemSearch').oninput=renderRows;
$('jump').onchange=e=>{if(e.target.value)$(e.target.value).scrollIntoView({block:'start'});e.target.value=''};
$('localOnly').onchange=renderRows;
$('routes').onclick=e=>{const target=e.target.closest('[data-route]');if(target&&!(target.dataset.route==='縣府一般'&&currentTrack()==='縣府協審'))setRoute(target.dataset.route)};
$('caseFilters').onchange=e=>{
 const id=e.target.dataset.condition;if(!id)return;
 const selected=new Set(selectedConditions());
 updateSelection(selected,id,e.target.checked);applyConditions(selected);
 $('caseFilters').querySelector('[data-condition="'+id+'"]')?.focus({preventScroll:true});
};
$('rows').addEventListener('change',e=>{
 const id=e.target.dataset.check;if(!id)return;
 const flagged=markOf(id);setCheck(id,e.target.checked?'done':'open');if(flagged){renderRows();return}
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
   setCheck(d.skip,status(d.skip)===2?'open':'na');renderRows();
   document.querySelector('[data-detail="'+d.skip+'"]')?.focus({preventScroll:true});
 }else if(d.topic)showRule(d.topic);
 else if('local' in d)showCity();
 else if(d.filter){category=d.filter;ruleCards()}
 else if('options' in d||button.id==='options')options();
 else switch(button.id){
   case 'close':case 'cancel':$('dialog').close();break;
   case 'reset':modal('重設'+city.name+'的進度？','<p>會清除這個縣市所有勾選、備註、缺件、調序及不適用紀錄，並關閉此縣市在本分頁帶入的文件，保留案件條件。其他縣市不受影響。</p><div class="buttons"><button id="cancel" class="outline">取消</button><button id="confirmReset" class="solid">確認重設</button></div>');break;
   case 'confirmReset':clearCaseFiles();data().state={};data().review={};data().memos={};data().pages={};save();$('dialog').close();renderList();break;
   case 'findAll':openSearch();break;
   case 'plainLookup':wordShelf();break;
   case 'clearQuery':category='全部';query='';renderRules();break;
   case 'showAll':$('openOnly').checked=false;$('localOnly').checked=false;$('itemSearch').value='';renderRows();break;
   case 'toTop':window.scrollTo(0,0);break;
   case 'print':printLayout();window.print();break;
 }
});
$('dialog').addEventListener('click',e=>{if(e.target===$('dialog')){let r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}});
window.addEventListener('beforeprint',printLayout);
window.addEventListener('hashchange',page);
window.addEventListener('load',()=>{if(location.hash==='#book'||location.hash==='#laws'||location.hash==='#rules'||location.hash==='#list'||location.hash==='#sources')window.scrollTo(0,0)});
page();
