'use strict';
const bookLabels={general:'總則編',design:'設計施工編',structure:'構造編',equipment:'設備編',law:'建築法',solar:'太陽光電標準'};
const libraryState={key:'design',chapter:'',filter:'all',term:'',offset:0};
const sectionChecks=[
 ['建築基地','以地籍與測量圖標出最窄處、建築線、私設通路和高程，依基地條件分別檢討。','line'],
 ['牆面線|建築物突出|建築物高度|建蔽率|容積設計|用語定義','核對水平投影、突出尺寸、樓層標高及計入範圍。圖上註明計算基準與例外依據。','area'],
 ['樓梯|走廊|地板、天花板','在平剖面標完成面淨尺寸、平台、欄杆及門扇迴轉範圍，依用途及樓層規模查表。','stair'],
 ['日照|採光','列居室用途、樓地板面積、開口淨面積、鄰棟距離及遮蔽，分開檢討日照、採光與通風。','light'],
 ['防音','對照分戶牆與樓板構造，附面材、厚度、隔音性能及認可文件。'],
 ['停車|車庫','核對地方停車規定優先順序、車位數、車道幾何及出入口視距，坡道補剖面。','park'],
 ['防火區劃|防火構造|內部裝修|防火間隔|建築物之防火','用各層圖確認構造、區劃、開口與貫穿部，將防火時效、裝修材料及認可編號對回詳圖。','fire'],
 ['防火避難|排煙|緊急進口|緊急照明|消防設備','逐層核對適用用途、面積、樓層、出口及消防設備。實際避難路徑須繞過固定隔間。','escape'],
 ['安全維護','從基地入口、公共通道、停車空間到各出入口核對視線、照明及安全設備配置。'],
 ['特定建築物|老人住宅|工廠類','先按用途、規模核對專章適用範圍，逐項列出與一般規定並行或另有規定的事項。','use'],
 ['防空避難','確認基地是否在指定地區，列設置面積、出入口、構造、通風及平時兼用方式。','shelter'],
 ['無障礙','沿基地入口至主要空間查各段淨寬、高差與轉向，另查無障礙設施設計規範。','access'],
 ['山坡地','將地形、地質與坡度分析套合建築範圍，分別核對不得開發、整地、邊坡穩定及排水。','slope'],
 ['綠化|保水|能源|綠建材|綠建築','逐項查適用規模、除外情形及地方加嚴要求，將計算表對回配置、材料與設備圖。','green'],
 ['回收再利用','核對集水範圍、回收用途、管路區分、處理容量及維護位置。','rain'],
 ['地基調查|基礎構造','將鑽探柱狀圖、地下水位、基礎剖面、開挖支撐與鄰房資料交叉檢查。','soil'],
 ['載重|耐風|耐震','在計算書註明採用的現行設計規範、基地參數、作用力與組合，對回結構系統。','structure'],
 ['電氣設備|避雷|供電','在單線圖及配置圖核對供電容量、線路保護、接地、避雷及緊急電源的適用條件。','water'],
 ['給水排水|衛生設備|廁所','對照器具數、管徑、坡度、通氣及排放去向，檢核各系統平面與昇位圖。','water'],
 ['空氣調節|通風|廚房|煙囟|燃燒設備','列空間用途與換氣需求，標出進排氣位置、管道穿越及設備維修空間。','air'],
 ['昇降','平剖面對照停靠樓層、井道、機坑及出入口，另查無障礙與緊急使用要求。','access'],
 ['電信設備|受信箱','對照戶數、設備容量與設置位置，標出公共區域的使用及維護空間。'],
 ['建築許可|拆除管理','分清申請、審查、補正和核發的時點，依本條確認行為人、應附文件及期限。','apply'],
 ['太陽光電','先查第 2、9 條的類組及施行日，再依面積、設置容量和減免條件備圖。','solar'],
 ['施工安全|施工管理','核對開工與施工階段的責任、臨時設施、鄰地防護和查驗時點。'],
 ['總則編','先核對基地適用區域及用途類組，再查地方規定與專章。涉及評定或認可時保存正式文件。','use']
];
function articleNotes(k,x){
 if(x.status==='刪除')return ['本條已刪除，保留條號供核對舊資料。歷史案件請查當時有效版本。'];
 if(k==='design'&&x.n==='301')return ['本條施行日期另定。請查生效公告，勿逕作已施行的送件門檻。'];
 const match=sectionChecks.find(([exp])=>new RegExp(exp).test(x.section))||sectionChecks.find(([exp])=>new RegExp(exp).test(x.chapter));
 if(match)return match.slice(1);
 if(k==='structure')return ['核對本構造型式的適用規範、材料強度、尺寸、接合及施工品質。對照計算書、詳圖及技師簽證範圍。','structure'];
 if(k==='law')return ['對照本條規定的行為人、權責機關、程序時點及法律效果，並核對地方授權規定。'];
 return ['依本章適用範圍確認個案用途和規模，再核對本條的條件、例外、引用條文與相應設計圖。'];
}
function lawForm(){
 const s=libraryState,parts=location.hash.split('/');
 if(bookLabels[parts[1]]&&/^\d+(-\d+)?$/.test(parts[2]||''))Object.assign(s,{key:parts[1],term:parts[2],chapter:'',filter:'all',offset:0});
 $('laws').innerHTML='<div class="titleblock"><h1>逐條法規</h1><p>建築技術規則四編收錄 1,182 個條號，含 462 條已刪除及 1 條施行日另定。另列建築法與太陽光電標準。</p></div><div id="bookTabs" class="bookTabs"></div><article class="paper lawpanel"><div class="lawtools"><input type="search" id="fullSearch" placeholder="輸入條號或關鍵字，例如 3-3、樓梯" aria-label="在選取的法規內搜尋"><select id="chapter" aria-label="篩選章別"></select><select id="lawStatus" aria-label="篩選狀態"><option value="all">全部狀態</option><option value="normal">排除刪除條文</option><option value="deleted">已刪除</option><option value="later">施行日另定</option></select></div><div id="lawCount"></div><div id="lawRows"></div><div id="paging"></div></article>';
 $('bookTabs').innerHTML=Object.entries(bookLabels).map(([k,label])=>'<button data-book="'+k+'" class="outline" aria-pressed="'+(s.key===k)+'">'+label+' <small>'+lawBooks[k].rows.length+'</small></button>').join('');
 $('chapter').innerHTML='<option value="">全部章節</option>'+[...new Set(lawBooks[s.key].rows.map(x=>x.chapter))].map(c=>'<option>'+esc(c)+'</option>').join('');
 $('chapter').value=s.chapter;$('lawStatus').value=s.filter;$('fullSearch').value=s.term;
 $('bookTabs').onclick=e=>{const btn=e.target.closest('[data-book]');if(btn){Object.assign(s,{key:btn.dataset.book,chapter:'',term:'',filter:'all',offset:0});clearLawHash();lawForm()}};
 for(const [el,key] of [['fullSearch','term'],['chapter','chapter'],['lawStatus','filter']])$(el).oninput=e=>{s[key]=e.target.value;s.offset=0;clearLawHash();lawResults()};
 $('paging').onclick=e=>{let b=e.target.closest('[data-offset]');if(b){s.offset=Number(b.dataset.offset);lawResults();$('bookTabs').scrollIntoView({block:'start'})}};
 lawResults();
}
function clearLawHash(){if(location.hash.startsWith('#laws/'))try{history.replaceState(null,'','#laws')}catch{}}
function lawResults(){
 let {key:k,chapter,term,filter,offset}=libraryState,d=lawBooks[k],t=term.normalize('NFKC').toLowerCase().replace(/\s/g,'');
 const no=t.match(/^第?(\d+)(?:條?[-之](\d+))?條?$/),num=no?no[1]+(no[2]?'-'+no[2]:''):'';
 const found=d.rows.filter(x=>(!chapter||chapter===x.chapter)&&(filter==='all'||(filter==='normal'?x.status!=='刪除':filter==='deleted'?x.status==='刪除':x.status.includes('另定')))&&(!t||(num?num===x.n:(x.chapter+x.section+x.p.join('')).normalize('NFKC').toLowerCase().replace(/\s/g,'').includes(t))));
 const per=25,shown=found.slice(offset,offset+per);
 $('lawCount').innerHTML='<span>'+esc(statutes[k][0])+' · '+d.date+' 修正</span>'+external('全國法規資料庫',lawURL(k))+'<strong>共 '+found.length+' 條</strong>';
 $('lawRows').innerHTML=shown.map(x=>lawRow(k,x,found.length===1)).join('')||'<div class="empty">本編沒有符合的條文。請更換編別或調整篩選條件。</div>';
 $('paging').innerHTML=found.length>per?'<button class="outline" data-offset="'+(offset-per)+'" '+(offset?'':'disabled')+'>上一頁</button><span>'+Math.floor(offset/per+1)+' / '+Math.ceil(found.length/per)+'</span><button class="outline" data-offset="'+(offset+per)+'" '+(offset+per>=found.length?'disabled':'')+'>下一頁</button>':'';
}
function lawRow(k,x,open){
 const [generalNote,topic]=articleNotes(k,x),custom=caseNotes[k+'/'+x.n],note=custom||generalNote;
 const title=(x.p.flat().join('')).replace(/\s+/g,' ').trim(),preview=x.status==='刪除'?'':title.slice(0,62)+(title.length>62?'…':'');
 const noteLabel=x.status==='刪除'||x.status.includes('另定')?'適用提醒':custom?'本條檢核':'章節檢核';
 const links=x.files.map(([name,url])=>external(name,url)).join('');
 return '<details class="lawRow" '+(open?'open':'')+'><summary><b>第 '+x.n+' 條</b><div><small>'+esc(x.chapter+' '+x.section)+'</small>'+(x.status?'<span class="caution">'+x.status+'</span>':'')+'<div class="excerpt">'+esc(preview)+'</div></div>'+icon('down')+'</summary><div class="lawBody"><div class="advice"><strong>'+noteLabel+'</strong> '+esc(note)+(topic?' '+topicButton(topic,'相關圖解'):'')+'</div><h3>條文原文</h3>'+x.p.map(p=>Array.isArray(p)?'<pre tabindex="0">'+esc(p[0])+'</pre>':'<p>'+esc(p)+'</p>').join('')+'<div class="articleLinks">'+external('官方第 '+x.n+' 條',articleURL(k,x.n))+links+'<a href="#laws/'+k+'/'+x.n+'">本條連結</a></div></div></details>';
}

