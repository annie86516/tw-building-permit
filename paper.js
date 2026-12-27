'use strict';
for(const t of cities){
 for(const r of [...t.sources,...t.forms,...t.drawings])if(r.url&&limitedDownloads.has(r.url.split('#')[0]))r.warn||='直連未通過本次測試，請另洽受理窗口。';
}
const smallReader=window.matchMedia?.('(max-width: 889px)');
const userSheets=new Map();
function clearCaseFiles(){
 for(const [k,file] of userSheets){
  if(!k.startsWith(city.name+'|'))continue;
  URL.revokeObjectURL(file.url);userSheets.delete(k);
 }
}
function singleLeaf(){return smallReader?.matches||bookView.single}
function bookStart(i){return singleLeaf()?i:i-(i%2)}
function leafCount(){return singleLeaf()?1:2}
function sheetKey(id){return city.name+'|'+id}
function stepBy(n){return bookStart(bookView.at)+n*leafCount()}
function bookSource(row){
 const [label,url,type]=resource(row),entry=row[5];
 const draft=entry?.draft;
 const personal=userSheets.get(sheetKey(row[0]));
 const key=(entry?.khIndex&&type!=='file'?('khsheet'+(entry.khIndex<=33?2:entry.khIndex<=66?3:4)):'')||documentKey[draft||entry?.previewUrl||url]||(!url.includes('#page=')&&documentKey[url.split('#')[0]])||'';
 const tag=entry?.linkTitle||label;
 const index=(entry?.khIndex&&type!=='file')||/檢核表|圖袋表|P[12] |檢視表|自主檢查|檢附資料表|排序表|自檢表|公告及表單|附件三/.test(tag)&&!/檢核表|檢查表|檢視表|檢附資料表|檢核單|圖袋資料表|簽證表 P/.test(row[1]);
 const isSample=/範例|樣張|樣本|填表範本|示例/.test(tag+row[1])||city.name==='澎湖縣'&&entry?.scope?.startsWith('項次');
 const central=/nlma.gov.tw\/uploads/.test(url);
 const tn=city.name==='臺南市'&&entry,seq=tn&&entry.scope?.match(/^(順序|併拆) (\d+)/);
 const refNo=seq?(seq[1]==='併拆'?39:0)+Number(seq[2]):tn&&entry.scope?.startsWith('圖袋 ·')?(/^A 圖袋/.test(row[1])?48:/^B 圖袋/.test(row[1])?49:0):0;
 const line=refNo?'entry'+refNo:'';
 return {draft,url,label,type,key,line,personal,index,isSample,central,caption:personal?'你帶入的文件':draft?'本站整理草稿 · 非市府空白表':isSample?'填寫範例 · 勿直接送件':index?'核對依據 · 需另備本件':central?'中央書表預覽':/公會/.test(tag)?'公會附件預覽':'公開附件預覽'};
}
function plate(k){return documentThumbs[k]?'data:image/webp;base64,'+documentThumbs[k]:'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=='}
const pendingPlates=new Map();
function loadPlate(key){
 if(!key||documentThumbs[key]||!plateChunk[key])return Promise.resolve();
 const script=plateChunk[key];if(pendingPlates.has(script))return pendingPlates.get(script);
 const task=new Promise((yes,no)=>{
  const tag=document.createElement('script');tag.src=script;tag.async=true;tag.onload=()=>yes();tag.onerror=()=>{pendingPlates.delete(script);no(new Error('無法載入表單預覽'))};document.head.append(tag);
 });pendingPlates.set(script,task);return task;
}
function hydratePreviews(){
 if(!document.createElement)return;
 const b=bookView,start=bookStart(b.at);
 for(const img of $('sheet').querySelectorAll('[data-plate]')){
  const k=img.dataset.plate;if(!k||documentThumbs[k])continue;
  loadPlate(k).then(()=>{img.src=plate(k)}).catch(()=>{img.alt='未能載入預覽，請開啟原檔';img.removeAttribute('src')})
 }
 for(let n=start-2;n<start+4;n++){
  const row=b.sheets[n]?.items[0];if(row){const f=bookSource(row);loadPlate(f.key).catch(()=>{});loadPlate(f.line).catch(()=>{})}
 }
}
function consultThumb(id){return bookView.sheets.find(t=>t.items[0][0]===id)?.items[0]}
function thumbView(row){
 const f=bookSource(row),id=row[0];
 let illustration='';
 if(f.personal?.pdf)illustration='<div class="localPdf"><strong>PDF</strong><span>'+esc(f.personal.name)+'</span><b>開啟文件</b></div>';
 else if(f.personal||f.key)illustration='<img draggable="false" data-plate="'+(f.personal?'':f.key)+'" src="'+(f.personal?.url||plate(f.key))+'" alt="'+esc(row[1])+'預覽">';
 if(!illustration)return '';
 return '<button data-preview="'+id+'" class="miniDoc" title="放大檢視" aria-label="放大檢視 '+esc(row[1])+'">'+illustration+'<span class="lens">'+icon('doc')+' 放大</span></button>';
}
function paperTask(row){
 const id=row[0],x=row[5],r=bookSource(row),doc=!id.includes('-plan-')&&!plans.some(p=>p[0]===id);
 const mode=!doc?'依案繪製':/謄本|核准|證明|許可|核定函|權狀/.test(row[1])?'依案申領':/系統|上傳|列印/.test(row[1])?'系統產製':r.type==='file'?'查看附件':'逐項核對';
 const helps=[];
 if(!doc)helps.push('確認圖名、圖號、比例和版本。','核對基地、樓層與申請書是否一致。');
 else if(mode==='依案申領')helps.push('確認核發機關、申請對象及有效日期。','比對地號、姓名或案號與申請內容。');
 else if(mode==='系統產製')helps.push('核對系統案件序號、資料日期和上傳結果。','留存受理窗口指定的清冊或成功紀錄。');
 else helps.push('確認本案適用的文件版本及提出人。','比對填寫內容、附件與簽章欄。');
 const ownSource=r.index?'連結為核對表，請另外準備這份文件。':mode==='查看附件'?'可從上方連結開啟檔案。':'本項未附獨立空白表，請依受理單位要求備妥。';
 return '<section class="compareCard"><div>'+icon(doc?'doc':'plan')+'<b>'+mode+'</b></div><p>'+esc(row[2])+'</p><ul>'+helps.map(s=>'<li>'+s+'</li>').join('')+'</ul><small>'+ownSource+'</small></section>';
}
async function viewAttachment(id){
 const row=consultThumb(id);if(!row)return;
 const r=bookSource(row),p=r.personal;
 if(!p){try{await loadPlate(r.key)}catch{modal(row[1],'<p>預覽目前無法載入，請開啟附件。</p>'+rowLink(row));return}}
 const html=p?.pdf?'<iframe title="本機 PDF 文件" src="'+p.url+'"></iframe>':'<img alt="'+esc(row[1])+'" src="'+(p?.url||plate(r.key))+'">';
 modal(row[1],'<div class="fileBar">'+esc(r.caption)+(p?'':r.draft?draftLink(r.draft):rowLink(row))+'</div><div class="bigPreview">'+html+'</div><p class="note">放大檢查欄位。預覽只呈現所選頁，版面可能因轉檔而變動，填表請開啟原檔。</p>');
 $('dialog').classList.add('fileZoom');$('dialog').addEventListener('close',()=>{$('dialog').classList.remove('fileZoom');$('dialogbody').querySelector('.bigPreview')?.replaceChildren()},{once:true});
}
function draftLink(path){const u=typeof offlineDrafts==='undefined'?path:offlineDrafts[path];return '<a class="draftLink" href="'+u+'" download="'+path+'">'+icon('download')+' 備件草稿 DOCX</a>'}
function localFilePicker(id){
 const row=consultThumb(id);if(!row)return;
 const saved=userSheets.get(sheetKey(id));
 modal('帶入手邊的文件','<h3>'+esc(row[1])+'</h3><p>選這次要核對的 PDF、JPG、PNG 或 WebP。文件只在這個分頁開啟，不會傳到伺服器。重新整理或關閉分頁後就會移除。</p><input id="choosePaper" aria-label="選取本機文件" type="file" accept="application/pdf,image/png,image/jpeg,image/webp"><p id="fileNotice" role="alert"></p>'+(saved?'<button id="removePaper" class="outline">移除本頁文件</button>':''));
 const clear=()=>{if(saved){URL.revokeObjectURL(saved.url);userSheets.delete(sheetKey(id))}};
 const done=()=>{$('dialog').close();paintSheet();focusRecord(id)};
 if(saved)$('removePaper').onclick=()=>{clear();done()};
 $('choosePaper').onchange=e=>{const file=e.target.files[0];if(!file)return;
  if(!['application/pdf','image/jpeg','image/png','image/webp'].includes(file.type)){$('fileNotice').textContent='請使用 PDF 或一般圖片格式。';return}
  clear();userSheets.set(sheetKey(id),{name:file.name,url:URL.createObjectURL(file),pdf:file.type==='application/pdf'});done();viewAttachment(id);
 };
}
function tnReference(line){
 const page=Number(line.slice(5))>=47?2:1;
 return city.sources[1].url.split('#')[0]+'#page='+page;
}
async function showOriginalRow(id){
 const row=consultThumb(id);if(!row)return;
 const {line}=bookSource(row);if(!line)return;
 const href=tnReference(line);
 try{await loadPlate(line)}catch{modal(row[1],external('工務局自主檢查表',href));return}
 modal('市府原表對照','<h3>'+esc(row[1])+'</h3><p>'+esc(row[5].scope)+'　☆ 必附　◎ 依案件性質檢附</p><div class="origRow" tabindex="0"><img src="'+plate(line)+'" alt="'+esc(row[1]+'，'+row[5].scope)+'"></div><p class="note">可左右滑動查看整列與備註。表列必附的項目如有免附條件，請一併核對。</p><p>'+esc(row[2])+'</p>'+external('開啟工務局自主檢查表',href));
}
function tnProof(r,f){
 if(!f.line)return '';
 return '<button data-original="'+r[0]+'" class="rowProof" aria-label="放大原表 '+esc(r[1])+'"><small>市府原表摘錄　放大 ↗</small><img data-plate="'+f.line+'" src="'+plate(f.line)+'" alt="'+esc(r[1]+'，'+r[5].scope)+'"></button>';
}
function paperPage(i,side){
 const b=bookView,s=b.sheets[i];
 if(!s)return '<div class="paperSide '+side+' endpaper"><div>'+icon('book')+'<h2>本冊結束</h2><p>再看一次缺件及調序紀錄，確認沒有遺漏。</p><button class="outline" data-report>核對紀錄</button></div></div>';
 const r=s.items[0],[id,name,hint,topic,tag,x]=r,f=bookSource(r);
 const badge=bookView.style==='p1'?'P1 第 '+x.p1+' 項':scopeText(x)||tag;
 const image=thumbView(r);
 const isStrict=requiredForReview(r);
 const v=status(id)===1?'done':status(id)===2?'na':markOf(id)||'open';
 const options=[['open','待查'],['done','已備妥'],['missing','缺件'],['order','需調序'],['na','不適用']].filter(o=>o[0]!=='na'||!isStrict||v==='na');
 const state='<div class="markSet" role="group" aria-label="'+esc(name)+'核對狀態">'+options.map(([a,l])=>'<button data-book-mark="'+a+'" data-entry="'+id+'" aria-pressed="'+(a===v)+'">'+l+'</button>').join('')+'<button data-memo="'+id+'">'+(data().memos?.[id]?'改備註':'＋ 備註')+'</button></div>';
 const citation=f.line?external('工務局原表',tnReference(f.line))+(x.src!==1?external('另查依據',city.sources[x.src].url):''):x?external('核對出處',city.sources[x.src].url):topicButton(topic,'檢討說明');
 const sheetBody=image?'<div class="facsimile">'+image+'<div class="readAside"><small class="paperKind">'+esc(f.caption)+'</small><p>'+esc(hint)+'</p>'+tnProof(r,f)+(f.line==='entry2'?external('連照操作手冊 p.8–11',city.sources[9].url.split('#')[0]+'#page=8'):'')+'</div></div>':paperTask(r)+tnProof(r,f);
 return '<div class="paperSide '+side+'" data-folio="'+i+'"><article class="sheetRow printedFace '+v+'"><div class="runningTitle"><span>'+esc(s.label)+'</span><b>'+String(i+1).padStart(2,'0')+'</b></div><div class="docTitle"><h2>'+esc(name)+'</h2><div class="docMeta"><span>'+esc(badge)+'</span>'+(f.draft?draftLink(f.draft):rowLink(r))+'</div></div>'+sheetBody+'<div class="paperEnd">'+glossary(name+' '+hint)+(data().memos?.[id]?'<p class="savedNote">'+esc(data().memos[id])+'</p>':'')+'<div class="paperLinks">'+citation+relatedAccess(r)+relatedButton(r)+'<button class="textbtn" data-attach="'+id+'">'+(f.personal?'換掉或移除文件':'帶入我的文件')+'</button></div>'+state+'<div class="pagerLine"><span>'+esc(city.name)+'　'+esc(currentTrack()||'建造執照')+'</span><span>第 '+(i+1)+' 頁</span></div></div></article></div>';
}
function pagesNow(start){
 return singleLeaf()?paperPage(start,'solo'):paperPage(start,'verso')+paperPage(start+1,'recto');
}
function flipCorners(){
 const b=bookView;
 return [[-1,'左','上一頁'],[1,'右','下一頁']].map(([direction,label,title])=>stepBy(direction)<0||stepBy(direction)>=b.sheets.length?'':'<button class="turnCorner '+(direction>0?'right':'left')+'" data-turn="'+direction+'" title="拖曳'+label+'下角或按一下翻頁" aria-label="'+title+'"><span>'+ (direction>0?'›':'‹')+'</span></button>').join('');
}
function startFold(direction,top){
 const b=bookView,one=singleLeaf(),next=stepBy(direction);
 if(b.curl||next<0||next>=b.sheets.length)return null;
 const stage=$('pageStack'),first=bookStart(b.at);
 const width=stage.clientWidth/(one?1:2),height=stage.offsetHeight;
 if(!width||!height)return null;
 const right=direction>0,rev=one&&!right;
 const front=rev?next:right?first+(one?0:1):first,back=one?-1:right?next:next+1,beneath=rev?first:right?next+(one?0:1):next;
 const side=one?'solo':right?'recto':'verso';
 const plane=document.createElement('div');plane.className='paperFlight';plane.inert=true;
 plane.style.cssText='width:'+width+'px;height:'+height+'px;left:'+(!one&&right?width:0)+'px';
 plane.innerHTML='<div class="below">'+paperPage(beneath,side)+'</div><div class="foldLight"></div><div class="frontFace">'+paperPage(front,side)+'</div><div class="returnFace">'+(one?'<div class="blankBack">'+icon('book')+'</div>':paperPage(back,right?'verso':'recto'))+'</div>';
 stage.append(plane);stage.classList.add('turning');hydratePreviews();
 const rect=stage.getBoundingClientRect();
 const turn={begin:performance.now(),direction,top,next,stage,plane,width,height,one,rev,right:one||right,rect,p:0};
 b.curl=turn;
 drawFold(turn,0);return turn;
}
function drawFold(o,p,delta=0){
 const {width:w,height:h,top,right,rev}=o;o.p=Math.max(0,Math.min(1,p));p=rev?1-o.p:o.p;
 const dx=right?1:-1,x0=right?w:0,y0=top?0:h;
 // Hold the spine fixed. The folded corner may not pull a page beyond its physical width.
 const x=x0-dx*(2*w*p),sweep=Math.sin(Math.PI*p);
 const lift=Math.min(Math.sqrt(Math.max(0,w*w-(w-2*w*p)**2)),Math.max(0,Math.min(w*.6,w*.30+delta))*sweep);
 const y=y0+(top?1:-1)*lift;
 const l=Math.hypot(x0-x,y0-y),nx=l>.0001?(x0-x)/l:dx,ny=l>.0001?(y0-y)/l:0;
 const offset=(nx*(x0+x)+ny*(y0+y))/2;
 // Reflect the paper around the perpendicular bisector from its resting corner to the hand.
 const points=[[0,0],[w,0],[w,h],[0,h]];
 function cut(folded){
  const out=[],side=folded?1:-1;
  for(let j=0;j<4;j++){
   const a=points[j],b=points[(j+1)%4],da=side*(a[0]*nx+a[1]*ny-offset),db=side*(b[0]*nx+b[1]*ny-offset);
   if(da>=0)out.push(a);
   if((da<0)!==(db<0)){const u=da/(da-db);out.push([a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u])}
  }
  if(out.length<3)return 'polygon(0 0,0 0,0 0)';
  return 'polygon('+out.map(([a,b])=>(folded?w-a:a).toFixed(2)+'px '+b.toFixed(2)+'px').join(',')+')';
 }
 const [under,light,face,reverse]=o.plane.children;
 face.style.clipPath=cut(false);reverse.style.clipPath=cut(true);
 const v=nx*w-offset;
 reverse.style.transform='matrix('+[2*nx*nx-1,2*nx*ny,-2*nx*ny,1-2*ny*ny,w-2*nx*v,-2*ny*v].join(',')+')';
 const shade=(ax,ay,d,stops)=>{const base=d-Math.min(0,w*ax)-Math.min(0,h*ay);return 'linear-gradient('+Math.atan2(ax,-ay)+'rad,'+stops.map(([color,t])=>color+' '+(base+t).toFixed(2)+'px').join(',')+')'};
 const a=12+36*sweep,g='rgba(70,45,22,',b='rgba(255,255,248,';
 light.style.background=shade(nx,ny,offset,[['transparent',-1],[g+'.32)',0],[g+'.12)',a],['transparent',a*2.6]]);
 face.style.backgroundImage=shade(nx,ny,offset,[['transparent',-a*2],[g+'.14)',-a*.32],[g+'.30)',0]]);
 reverse.style.backgroundImage=shade(-nx,ny,offset-nx*w,[[g+'.26)',0],[b+'.64)',a*.23],[b+'.22)',a],[g+'.06)',a*2.5],['transparent',a*4]]);
 reverse.style.filter='drop-shadow('+(-dx*(1+sweep*5))+'px 3px '+(3+sweep*9)+'px rgba(44,29,11,'+(.22*sweep)+'))';
}
function discardFold(){
 const o=bookView.curl;if(!o)return;
 cancelAnimationFrame(o.frame);o.plane.remove();o.stage.classList.remove('turning');bookView.curl=null;
}
function landFold(o,finish=true){
 if(!o||o!==bookView.curl||o.landing)return;
 o.landing=true;o.finishing=finish;const from=o.p,to=finish?1:0;
 const duration=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?0:Math.max(180,810*Math.abs(to-from));
 const start=performance.now();
 function tick(t){
  if(o!==bookView.curl)return;
  const s=duration?Math.min(1,(t-start)/duration):1,step=s*s*(3-2*s);
  drawFold(o,from+(to-from)*step,(o.dragLift||0)*(1-s));
  if(s<1)o.frame=requestAnimationFrame(tick);
  else{discardFold();if(finish)flipTo(o.next)}
 }
 o.frame=requestAnimationFrame(tick);
}
function turnPaper(d){if(bookView.curl)return;const o=startFold(d,false);if(o)landFold(o)}
function dragPaper(){
 const stage=$('sheet');let drag;
 stage.onpointerdown=e=>{
  if(bookView.curl||e.button!==0||e.isPrimary===false||e.target.closest('a,input,select,textarea,summary,button:not(.turnCorner)'))return;
  const r=$('pageStack').getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  const edge=e.target.closest('.turnCorner');
  let direction=edge?Number(edge.dataset.turn):x>r.width*.5?1:-1;
  if(!edge&&e.pointerType==='mouse'&&Math.min(x,r.width-x)>70&&y<r.height-55)return;
  drag={pointer:e.pointerId,startX:e.clientX,startY:e.clientY,top:y<r.height/2,direction,edge:!!edge,t:performance.now()};
  if(edge||e.pointerType==='mouse')e.preventDefault();
 };
 stage.onpointermove=e=>{
  if(!drag||e.pointerId!==drag.pointer)return;
  const dx=e.clientX-drag.startX,dy=e.clientY-drag.startY;
  if(!drag.fold){
   if(Math.abs(dx)<6&&Math.abs(dy)<8)return;
   if(Math.abs(dx)<Math.abs(dy)*.85){drag=null;return}
   if(!drag.edge&&e.pointerType!=='mouse')drag.direction=dx<0?1:-1;
   drag.fold=startFold(drag.direction,drag.top);if(!drag.fold){drag=null;return}
   stage.setPointerCapture(e.pointerId);
  }
  const o=drag.fold;o.dragLift=(drag.top?1:-1)*dy*.8;
  drawFold(o,Math.max(0,-dx*o.direction/(o.width*(o.one?1:1.8))),o.dragLift);
 };
 stage.onpointerup=e=>{
  if(!drag||drag.pointer!==e.pointerId)return;
  const o=drag.fold;drag=null;if(!o)return;
  landFold(o,o.p>.22||o.p>.08&&performance.now()-o.begin<330);
 };
 stage.onpointercancel=()=>{if(drag?.fold)landFold(drag.fold,false);drag=null};
}
const backupGuides={
 '連江縣':['縣府法規系統如無法連線，可到政府資料開放平臺確認作業要點名稱與發布機關，全文仍須向縣府查證。',['建築線指定（示）作業要點','https://data.gov.tw/dataset/157502']],
 '屏東縣':['限墾丁國家公園案件。B2-1、B2-2 附件目前只顯示系統維護頁，請洽管理處確認適用版本。全國入口供辦理建管業務，無法代替這兩份表。',['墾丁管理處聯絡資訊','https://www.nps.gov.tw/ch/sglarticle/contact'],['全國建管申請入口','https://cloudbm.nlma.gov.tw/']],
 '臺南市':['第 38 項可先看地礦中心說明。需要正式查詢文件時，確認是否應申請單一窗口查詢，申請可能收費。',['地質敏感區查詢方式','https://www.gsmma.gov.tw/nss/s/main/p/I001b'],['環境敏感地區單一窗口','https://eland.nlma.gov.tw/seportal/']],
 '宜蘭縣':['申辦流程頁無法打開時，請改由縣府書表系統確認版本與檔名。',['縣府書表系統','https://building.e-land.gov.tw/upload/download_I20.html'],['上傳圖檔代碼','https://building.e-land.gov.tw/upload/i20Help.jsp']],
 '雲林縣':['縣府另有建照申辦入口。以下 108 年資料供比對，不能替代 113 年流程或 115 年公會表單。紅、綠封面與 A、B 圖袋封面用途不同。',['縣府核發建造執照','https://eservice.yunlin.gov.tw/ApplyCase/CaseInfo/187/201907085'],['全聯會轉載 108 年自主檢查表 PDF 第 9 頁','https://www.arch.org.tw/Content/Files/Laws/4d6a85d1d13245988b74d25fb4f05ace.pdf#page=9'],['審查授權書 DOC','https://ews-service.yunlin.gov.tw/001/Uploadyles/relfile/119/344/f8fad532-de18-42a4-996a-1d69cef259a3.doc'],['建造執照封面（紅）DOC','https://ews-service.yunlin.gov.tw/001/Uploadyles/relfile/119/346/440826a5-9966-4d37-95cb-6ca9b3333152.doc'],['變更建造執照封面（綠）DOC','https://ews-service.yunlin.gov.tw/001/Uploadyles/relfile/119/346/14443903-0658-4b28-b86b-36de5c7080b5.doc'],['建築圖著色標準 DOC','https://ews-service.yunlin.gov.tw/001/Uploadyles/relfile/119/346/aaa9625b-4297-4b35-920d-0a6609310158.doc'],['授權書來源','https://eservice.yunlin.gov.tw/ApplyCase/CaseInfo/187/201907090'],['封面與著色來源','https://eservice.yunlin.gov.tw/ApplyCase/CaseInfo/187/201907092']]
};
function otherAccess(c){
 const guides=backupGuides[c.name];if(!guides)return '';
 return '<div class="altLinks"><h3>其他查詢管道</h3><p>'+esc(guides[0])+'</p>'+guides.slice(1).map(([name,url])=>external(name,url)).join('')+'</div>';
}
function relatedAccess(row){
 const f=row[5],n=city.name;if(!f)return '';
 if(/^(?:第一類)?(?:土地登記(?:簿)?謄本|地籍圖謄本|建物登記(?:簿)?謄本|土地第一類謄本)/.test(row[1])&&resource(row)[1]!==transcript)return external('申領謄本',transcript);
 if(f.previewUrl)return external('另開 PDF',f.previewUrl);
 if(f.khIndex===7||f.khIndex===12)return external('雜項 DOC',officialForms[f.khIndex===7?'A21-1':'A21-4']);
 if(f.khIndex===70)return external(...backupGuides['臺南市'][1]);
 if(f.khIndex===72)return external('特殊結構審查',f.auditSource);
 const guides=backupGuides[n];
 if(n==='連江縣'&&f.src===6)return external(...guides[1]);
 if(n==='屏東縣'&&currentTrack()==='墾丁國家公園'&&city.sources[f.src]?.warn)return external(...guides[1]);
 if(n==='臺南市'&&f.scope?.startsWith('順序 38 '))return external(...guides[1]);
 if(n==='雲林縣'&&f.key==='5240efdef919')return external(...guides[2]);
 if(n==='宜蘭縣'&&f.src===0)return external(...guides[1]);
 return '';
}
function auditNotice(c){
 const a=auditByCity[c.name],title=({table:'已有原表順序',partial:'部分流程有原表',law:'法規列舉／程序指引'})[a.level];
 return '<div class="verifiedNotice"><strong>'+title+'</strong><h3>文件怎麼排</h3><p>'+esc(a.order)+'</p><h3>用哪一份表</h3><p>'+esc(a.forms)+'</p>'+gaps(c)+otherAccess(c)+'<div class="sourceList">'+a.refs.map(i=>{const f=c.sources[i];return '<div>'+external(f.title,f.url)+'<small>'+esc(f.date)+(f.warn?' · '+esc(f.warn):'')+'</small></div>'}).join('')+'</div></div>';
}
function glossary(text){
 const words=Object.keys(plainWords).filter(k=>text.includes(k)).sort((a,b)=>b.length-a.length).slice(0,5);
 return words.length?'<details class="terms"><summary>看懂用語　'+esc(words.slice(0,3).join('、'))+'</summary>'+words.map(k=>'<p><b>'+esc(k)+'</b>　'+esc(plainWords[k])+'</p>').join('')+'</details>':'';
}
smallReader?.addEventListener('change',()=>{if(!$('book').hidden){const o=bookView.curl;discardFold();if(o?.finishing)flipTo(o.next);else paintSheet()}});
window.addEventListener('hashchange',discardFold);
