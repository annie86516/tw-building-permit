'use strict';
// Additions use their own stable keys so previous review notes still point to the same document.
function reviewCity(name) {
 const t=cities.find(x=>x.name===name),a=auditByCity[name],groups=localOrder[name];
 const source=(title,url,date,kind='機關')=>{
  const i=t.sources.push({title,url,date,kind})-1;
  a.refs.push(i);
  return i;
 };
 function add(key,meta,plan=false) {
  (plan?t.drawings:t.forms).push({...meta,key});
  return 'reg-'+(plan?'plan-':'doc-')+key;
 }
 return {t,a,groups,source,add};
}
{
 const {t,a,groups,source,add}=reviewCity('臺中市');
 const dep='https://www.tccarch.org.tw/';
 const src=source('臺中市建築師公會｜三種掛號單及紙色',dep+'download.php?GroupNo=251','113.03.14','公會');
 const log=source('臺中市建築師公會｜協檢作業紀錄表',dep+'download.php?GroupNo=265','111.05.23 刊載','公會');
 const redBlue='先確認申請書已由公會掛號蓋章，經諮詢櫃檯初驗後，勾選建照類別。填初審日期、順序與一碼通，勾選是否供公眾使用。請換用最新自主檢查表，不可重複使用。';
 const common=(id,pdf)=>({url:dep+'Upload/'+id+'.docx',src,previewUrl:dep+'Upload/'+pdf+'.pdf',linkTitle:'掛號單 DOCX',file:true});
 Object.assign(t.forms.find(x=>x.key==='5ff44010a900'),common('20240314121351_48048','20240314121351_99341'),{name:'白色掛號單（一般／自行設計）',scope:'自行設計，無設計人',detail:'表頭印「一般」。公會下載頁指定自行設計、無設計人時使用白色紙張。核對申請人、基地、日期、順序與一碼通。'});
 Object.assign(t.forms.find(x=>x.key==='22673ee4092c'),common('20240314120842_59824','20240314120842_17911'),{name:'紅色掛號單（委審）',scope:'委審案',detail:redBlue});
 groups[0].ids.push(add('tcblue25',{...common('20240314121036_27162','20240314121036_94402'),name:'藍色掛號單（協檢）',scope:'協檢案',detail:redBlue}));
 groups[0].ids.push(add('tclog25',{src:log,name:'首次協檢作業紀錄表',scope:'首次協檢掛號',url:dep+'Upload/20220523122746_73314.xls',previewUrl:dep+'Upload/20220523122746_71298.pdf',linkTitle:'紀錄表 XLS',file:true,detail:'首次協檢掛號附上，由設計人和協檢人員分欄記錄。供通知設計人使用，不納入建照檔案。'}));
 t.notes[0]='先依公會說明選一種掛號單。自行設計且無設計人用白紙，委審用紅紙，協檢用藍紙。首次協檢另附作業紀錄表。';
 groups[0].official=t.notes[0]+'其他書圖參照 111 年手冊第 1–31 項，另核對無紙歸檔措施。';
 a.order=t.notes[0]+a.order.replace('一般及委審各有掛號單。','');
 a.forms='掛號單有三種 DOCX 及對應 PDF，協檢紀錄另有 XLS 與 PDF。'+a.forms;
}
function addTaitung(items){
 const {t,a,groups,source,add}=reviewCity('臺東縣');
 const src=source('臺東縣政府建設處｜建造執照申請書表','https://publicwork.taitung.gov.tw/News_Content.aspx?n=16738&s=140712','114.07.16 刊載');
 const meeting=source('縣府建管座談會紀錄｜掛件封皮、污水套繪','https://publicwork.taitung.gov.tw/News_Content.aspx?n=14294&s=140349','114.03.27');
 items[0].detail='掛件時封皮就要調整為 A4 大小。'+items[0].detail;
 items[0].auditSource='https://publicwork.taitung.gov.tw/News_Content.aspx?n=14294&s=141215';
 source('縣府建管座談會｜執照封面指定格式',items[0].auditSource,'114.07.24');
 source('縣府建管座談會｜繼承與地籍分割','https://publicwork.taitung.gov.tw/News_Content.aspx?n=14294&s=147292','115.05.28');
 t.notes.push('縣府 115 年 5 月座談提醒，土地所有權人死亡時先辦妥繼承登記。都市計畫土地尚未逕為分割時，建議先分割再申請建築線與建照。');
 const ids=items.slice(0,7).map((x,i)=>add('tte25'+i,{...x,src,file:true}));
 groups.unshift({label:'縣府建照表單　00–24 選用',ids,official:'依縣府公開檔名前綴排列，僅列公布的 7 份專用表。缺號沒有自行推定，與下方法定書圖交叉核對。'});
 const id=add('ttsewer25',{src:meeting,name:'污水下水道套繪圖或基地函詢公文',scope:'都市計畫地區 · 可連接或預留使用地區',detail:'先查基地是否在縣府用戶排水設備審查規定的可連接或預留使用地區。符合時，建照申請階段就要在污水下水道套繪圖上標出基地位置，或附基地函詢公文。'},true);
 groups.splice(1,0,{label:'掛件前　污水下水道',ids:[id],official:'114 年 3 月建管座談會結論，適用基地於申請建照時一併確認。'});
 if(items.length>7){
  const forms=source('縣府 115 年 9 月座談會｜抽複查項目及行政審查紀錄表','https://publicwork.taitung.gov.tw/News_Content.aspx?n=14294&s=149938','115.09.24');
  const extra=items.slice(7).map((x,i)=>add('ttmeeting'+i,{...x,src:forms,file:true}));
  groups.splice(2,0,{label:'行政審查與抽複查',ids:extra,official:'115 年 9 月座談會附件，核對審查項目。實際掛號使用的版本請再確認。'});
  a.forms+=' 115 年 9 月建管座談會另附行政審查紀錄表、抽複查表供對讀。';
 }
 a.level='partial';a.order='縣府公開 00、03、10-(3)、11、12、18、24 七份書表，依檔號排列。掛件封皮採 A4。檔號未涵蓋所有書圖，不能推定全卷收件次序。'+a.order;
 a.forms='本次查核七份原件，含封面 XLSX、五份 DOC 和施工說明書 PDF。另核對污水下水道套繪或函詢文件。'+a.forms;
 t.notes.unshift('先核對縣府專用封面、照片、各類檢討表及申請階段的污水下水道要求，再與第 11 條應附書圖比對。');
}
function addKaohsiung(items){
 const {t,a,groups,source,add}=reviewCity('高雄市');
 const orig=t.forms.find(x=>x.key==='e4c6304e92b4');
 const src=source('高雄市工務局自主檢查確認表（公會刊載）',orig.url,'108.05.10','公會');
 t.sources[src].file=true;
 orig.detail='一般案依本表「文件排列順序」逐列核對，先勾是否另辦審查，再按適用案別確認。使用前查明目前受理版本。';
 t.forms.find(x=>x.key==='96486b5fd2df').detail='115.02.11 版。公會收件日與建照掛號日可能不同，請以建管處實際收件日為準。';
 const codes={1:'A13-2',7:'A11-1',9:'A11-2',10:'A11-3',12:'A11-4',13:'A11-5',18:'A12-2',23:'A12-4',25:'A12-5'};
 const ids=items.map((x,i)=>{
  const n=i+1,y={...x,src,khIndex:n,optionalCase:n===13||n===14||n===26||n>=36&&n<=79};
  if(codes[n])y.centralCode=codes[n];
  if(n===7||n===12)y.detail+=' 本頁中央 DOC 供建造執照使用。申請雜項執照請改用'+(n===7?' A21-1。':' A21-4。');
  if(n===80){const z=t.forms.find(q=>q.key==='c8a4fd95b7da');Object.assign(y,{url:z.url,linkTitle:z.linkTitle,file:true})}
  if(n===72)y.auditSource='https://outlaw.kcg.gov.tw/LawContent.aspx?id=GL001674';
  return add('khcheck'+n,y,[3,28,35,37,81,82].includes(n));
 });
 const parts=[[30,'書件、會辦與土地'],[35,'程序違建與原使照'],[51,'建物用途'],[62,'土地開發'],[71,'禁限建與區位'],[80,'特殊管制與施工說明'],[82,'不彌封圖說']];
 let start=0;const base=groups.splice(1,1)[0];
 const addGroups=parts.map(([end,title])=>{
  const label='一般案 '+(start+1)+'–'+end+'　'+title;
  const group={label,ids:ids.slice(start,end),official:'依 108.05.10 確認表由上而下編號，數字為本站索引。特定用途或程序的星號只適用對應案件。',kh:'general'};
  start=end;return group;
 });
 for(const g of groups)g.kh='delegated';
 base.kh='general';base.official='公會提供的掛號表格。一般案施工說明書另見自主表第 80 項。';
 groups.unshift(...addGroups,base);
 a.level='table';
 a.order='一般案依 108.05.10 版自主檢查確認表的「文件排列順序」逐列核對 82 項。原表未連號，本站按出現次序編號，特定用途的星號只適用該案別。'+a.order;
 a.forms='一般案用自主檢查確認表，公會掛號紀錄表列 115.02.11 版。掛號日依建管處實際收件日認定。'+a.forms;
 t.notes.unshift('勾選「公會委審」後加列委審書圖。委審案可在檢查簿的「檢查範圍」單獨核對。原表列出的會辦對象、適用門檻及法規，仍應依送件日確認。');
 t.gaps.push('一般案依公會現掛 108.05.10 原表整理，未取得當年度另行換版或全面沿用的證明。原表末尾十項會辦事項屬程序提醒，請按用途和區位逐項比對。');
}
function extraBookModes(){
 if(city.name==='高雄市')return {khGeneral:'一般案自主表',khAgency:'公會委審'};
 if(city.name==='桃園市')return {ty0:'上傳 · 新建',ty1:'上傳 · 增建',ty2:'上傳 · 變更設計',ty3:'上傳 · 拆除'};
 return {};
}
function addTaoyuan(items){
 const {t,a,groups,source,add}=reviewCity('桃園市');
 const src=source('桃園市書圖文件命名規則｜上傳檔名及勾選欄','https://building.tycg.gov.tw/upload/i40Help.jsp','市府系統現掛，未標版次','系統');
 const names=['新建','增建','變更設計','拆除'];
 const special='第 006 檔在桃園系統範例寫作 A11-3 起造人名冊，中央通用書表則以 A11-2 為起造人、A11-3 為設計人。上傳時請確認系統實際產出的名冊與欄位，勿只看代碼。';
 const ids=items.map(([filename,types],i)=>{
  const selected=types.map(k=>names[k]).join('、');
  const note=selected?'副本系統在「'+selected+'」欄有勾選。與本案有關的同類文件請合成一份多頁 PDF，檔名不加空格。':'四種案別欄均未勾選。依基地條件及審查要求確認是否需附這份報告。';
  const detail=note+' 公開檔名範例為 '+filename+'。'+(i===5?special:i===6||i===7?'請核對是否併辦室裝及當次系統要求。':'');
  return add('tyupload'+(i+1),{src,name:filename.slice(0,-4).replace('_',' ｜ '),scope:'上傳分類 · '+(selected||'依案報告'),detail,noAutoForm:i===5,uploadTypes:types});
 });
 groups.splice(1,0,{label:'副本系統　001–019 檔名',ids,official:'市府系統上傳對照。勾選表示系統匯入分類，個案是否適用仍看申請內容。可在「檢查範圍」依案別篩選。'});
 a.level='partial';a.order+=' 上傳另依書圖命名表 001–019 號及新建、增建、變更、拆除四欄核對。檔案編號不代表紙本裝訂順序。';
 a.forms+=' '+special;t.gaps.push('報告類 016–019 未在四個案別欄打勾，仍應按個案確認。檔名表的勾選不能代替法定適用條件。');
}

// Records supplied with the public forms, in source order.
addTaoyuan([
 [
  "001_A11-1建造申請書.pdf",
  [
   0,
   1
  ]
 ],
 [
  "002_建造執照(變更設計)申請書附表.pdf",
  [
   0,
   1,
   2
  ]
 ],
 [
  "003_A11-4建築物概要表.pdf",
  [
   0,
   3
  ]
 ],
 [
  "004_A21-4雜項工作物概要表.pdf",
  [
   0,
   1,
   3
  ]
 ],
 [
  "005_A12-2地號表.pdf",
  [
   0,
   1,
   3
  ]
 ],
 [
  "006_A11-3起造人名冊.pdf",
  [
   0,
   1
  ]
 ],
 [
  "007_E1-4室內裝修材料表.pdf",
  [
   0,
   1,
   2
  ]
 ],
 [
  "008_G1-1室內裝修明細表.pdf",
  [
   0,
   1,
   2
  ]
 ],
 [
  "009_A11-6建築物增建概要表.pdf",
  [
   1
  ]
 ],
 [
  "010_A31-1變更設計申請書.pdf",
  [
   2
  ]
 ],
 [
  "011_A31-4建築物變更設計概要表.pdf",
  [
   2
  ]
 ],
 [
  "012_A31-5雜項工作物變更設計概要表.pdf",
  [
   2
  ]
 ],
 [
  "013_A32-2變更設計地號表.pdf",
  [
   2
  ]
 ],
 [
  "014_D11-1拆除執照申請書.pdf",
  [
   3
  ]
 ],
 [
  "015_D11-2申請人名冊.pdf",
  [
   3
  ]
 ],
 [
  "016_鑽探報告相關.pdf",
  []
 ],
 [
  "017_水保報告相關.pdf",
  []
 ],
 [
  "018_建造預審報告書.pdf",
  []
 ],
 [
  "019_都市設計審議報告書.pdf",
  []
 ]
]);
addTaitung([
 {
  "name": "00 建使照檔案封面格式",
  "detail": "114.07.24 縣府建管座談會紀錄六（二）要求依指定格式以 A4 列印。選「建造執照」工作表，填起造人、用途、建築地址、聯絡人及電話。另附變更設計、使用執照工作表，按階段擇用。",
  "scope": "建照卷宗封面",
  "url": "https://wwwstorage.taitung.gov.tw/Download.ashx?u=LzAwMS9VcGxvYWQvNDQ5L3JlbGZpbGUvMTM5OTAvMTQwNzEyL2ZlMWY5MGQ0LTY3OGQtNGYzZS04ZjBiLTM5YTMzOTA4NDNlMy54bHN4&n=MDBf5bu65L2%2f54Wn5qqU5qGI5bCB6Z2i5qC85byPLnhsc3g%3d",
  "linkTitle": "縣府 XLSX"
 },
 {
  "name": "03 臺東縣建築執照案件現地彩色照片",
  "detail": "以 15 天內的清晰照片交代四周環境與基地、道路的位置關係。填起造人、地號與拍攝日期，依實況勾未先行動工、已先行動工及進度或變更設計等欄位。",
  "scope": "建照及變更設計現況查核",
  "url": "https://wwwstorage.taitung.gov.tw/Download.ashx?u=LzAwMS9VcGxvYWQvNDQ5L3JlbGZpbGUvMTM5OTAvMTQwNzEyL2U0N2NmZmQ0LTA5MzctNGU3Ni1hMDdjLTg3Y2ViYzk1MzMwOC5kb2M%3d&n=MDNf6Ie65p2x57ij5bu656%2bJ5Z%2b354Wn5qGI5Lu254%2b%2b5Zyw5b2p6Imy54Wn54mHLmRvYw%3d%3d",
  "linkTitle": "縣府 DOC"
 },
 {
  "name": "10-(3) 建築物內部裝修材料檢討表",
  "detail": "按設計施工編第 88 條核對。分樓層及位置填耐燃材料名稱、規格、耐燃等級與面積，另列綠建材，並附裝修平面圖、剖面圖及大樣圖。",
  "scope": "建照涉及內部裝修材料檢討",
  "url": "https://wwwstorage.taitung.gov.tw/Download.ashx?u=LzAwMS9VcGxvYWQvNDQ5L3JlbGZpbGUvMTM5OTAvMTQwNzEyLzJmY2E2ODg2LTBkNjUtNDM4ZS04NzM3LTljOGU1N2ZlMGRjNi5kb2M%3d&n=MTAtKDMp5bu656%2bJ54mp5YWn6YOo6KOd5L%2bu5p2Q5paZ5qqi6KiO6KGoLmRvYw%3d%3d",
  "linkTitle": "縣府 DOC"
 },
 {
  "name": "11 基礎地質調查報告表",
  "detail": "列地號、基地面積、建物高度及開挖深度，依實勘填地層、地下水位、開挖情形和預估地耐力。表內預填土質數值僅供示例，須另依構造編第 64 條確認調查要求。",
  "scope": "地基調查適用案件",
  "url": "https://wwwstorage.taitung.gov.tw/Download.ashx?u=LzAwMS9VcGxvYWQvNDQ5L3JlbGZpbGUvMTM5OTAvMTQwNzEyL2Q2NTA5NzdkLWE0ZTctNDAzYy1iMmNhLWMzZWMwNjg3NDUyYi5kb2M%3d&n=MTFf5Z%2b656SO5Zyw6LOq6Kq%2f5p%2bl5aCx5ZGK6KGoLmRvYw%3d%3d",
  "linkTitle": "縣府 DOC"
 },
 {
  "name": "12 施工說明書",
  "detail": "縣府刊載的臺東縣建築師公會表，表頭記載 105.08.25 訂定。核對管線、放樣、工地管制、施工安全及勘驗申報等事項，按工程內容補充。",
  "scope": "建照工程說明",
  "url": "https://wwwstorage.taitung.gov.tw/Download.ashx?u=LzAwMS9VcGxvYWQvNDQ5L3JlbGZpbGUvMTM5OTAvMTQwNzEyLzQ2ODA0OGQ5LTcwYWMtNDFkNC04ODI2LTY5YTQwYWY3M2JlMi5wZGY%3d&n=MTJf5pa95bel6Kqq5piO5pu4KOacgOaWsOeJiOacrCkucGRm",
  "linkTitle": "縣府 PDF"
 },
 {
  "name": "18 未重複建築使用切結書",
  "detail": "原表全名為「臺東縣建築物使用土地範圍暨未重複建築使用切結書」。核對基地範圍、界址鑑定及土地是否曾供申請建築許可，由具結人填寫確認。",
  "scope": "土地使用範圍及重複使用查核",
  "url": "https://wwwstorage.taitung.gov.tw/Download.ashx?u=LzAwMS9VcGxvYWQvNDQ5L3JlbGZpbGUvMTM5OTAvMTQwNzEyLzkyMDk3NGNkLTA3MDYtNDUxZC05ZDE1LTA1ODg2YmQ4MjVkMy5kb2M%3d&n=MThf5pyq6YeN6KSH5bu656%2bJ5L2%2f55So5YiH57WQ5pu4LmRvYw%3d%3d",
  "linkTitle": "縣府 DOC"
 },
 {
  "name": "24 都市計畫規定事項簽證表",
  "detail": "填起造人、地號及地址，列明設計所依都市計畫，由設計建築師簽證。",
  "scope": "涉及都市計畫規定",
  "url": "https://wwwstorage.taitung.gov.tw/Download.ashx?u=LzAwMS9VcGxvYWQvNDQ5L3JlbGZpbGUvMTM5OTAvMTQwNzEyLzZkNzljZGE2LTA5NDEtNDA4Yi1iNDI4LTcwYjdhMDQ4NzRhZS5kb2M%3d&n=MjRf6YO95biC6KiI55Wr6KaP5a6a5LqL6aCF57C96K2J6KGoLmRvYw%3d%3d",
  "linkTitle": "縣府 DOC"
 },
 {
  "name": "建造（雜項）執照規定項目行政審查紀錄表",
  "detail": "115.09.24 縣府建管座談會附件 2。行政審查依序核對 1 風景特定區及海岸、2 畸零地、3 禁限建、4 地質敏感區、5 農地申請資格、6 建蔽容積及高度、7 土地使用管制、8 開發許可附帶條件、9 用途及事業主管機關同意、10 水保、搭排、環評、原基法、容積移轉及併案室裝等。由審查人核章，項次供送件前核對。",
  "scope": "行政審查參考｜原表第 1–10 項",
  "url": "https://wwwstorage.taitung.gov.tw/Download.ashx?u=LzAwMS9VcGxvYWQvNDQ5L3JlbGZpbGUvMTMxMDUvMTQ5OTM4LzI3NTc1NjNhLWM5ODMtNGU5ZC05ZWQ3LTZkOTk4MTI2YTY1OS5wZGY%3d&n=5pyD6K2w57SA6YyE5ZCI5L21LnBkZg%3d%3d#page=4",
  "linkTitle": "縣府合訂 PDF 第 4 頁"
 },
 {
  "name": "建造執照及雜項執照案件抽複查項目表",
  "detail": "115.09.24 縣府建管座談會附件 1。依序列建築項目 21 項、結構 3 項、地基調查 4 項。結構另核電子計算軟體證明、技師簽證與特殊結構核准文件。地基調查含敏感區查詢、簽章鑽探報告及適用的審查證明。發照後按比例抽查，首次掛號可先自檢。",
  "scope": "發照後抽複查參考",
  "url": "https://wwwstorage.taitung.gov.tw/Download.ashx?u=LzAwMS9VcGxvYWQvNDQ5L3JlbGZpbGUvMTMxMDUvMTQ5OTM4LzI3NTc1NjNhLWM5ODMtNGU5ZC05ZWQ3LTZkOTk4MTI2YTY1OS5wZGY%3d&n=5pyD6K2w57SA6YyE5ZCI5L21LnBkZg%3d%3d#page=2",
  "linkTitle": "縣府合訂 PDF 第 2–3 頁"
 }
]);
addKaohsiung([
 {
  "name": "規定項目審查表（建造、雜項執照）",
  "scope": "自主表 1 · 表列必附",
  "detail": "依案別選用建造或雜項執照規定項目審查表。公會現掛的市府自主表將這份表列在最前面。"
 },
 {
  "name": "建造及雜項執照加註注意事項表",
  "scope": "自主表 2 · 表列必附",
  "detail": "逐項確認本案應加註的限制與注意事項，接在規定項目審查表之後。"
 },
 {
  "name": "套繪圖",
  "scope": "自主表 3 · 表列必附",
  "detail": "核對申請地號、基地範圍與既有建築配置，確認套繪範圍與本次申請一致。"
 },
 {
  "name": "會辦或簽辦公文",
  "scope": "自主表 4 · 涉及會辦 · 依案",
  "detail": "依案別附往返公文及會辦結果。原表末另列 10 項會辦情境，確認所涉機關及附帶條件。"
 },
 {
  "name": "建照申請戶數統計表",
  "scope": "自主表 5 · 須統計戶數 · 依案",
  "detail": "按建照申請範圍彙總戶數，與申請書、概要表及分戶圖核對。"
 },
 {
  "name": "基地現場彩色照片及簽章",
  "scope": "自主表 6 · 表列必附",
  "detail": "原表註明掛件前 3 天拍攝，照片標示申請範圍並簽章。公會自行檢核表另要求註明拍攝時點及與現況相符。"
 },
 {
  "name": "建造執照或雜項執照申請書",
  "scope": "自主表 7 · 表列必附",
  "detail": "依建照、雜照案別填寫，檢查地段地號、起造人、設計人與工程概要。"
 },
 {
  "name": "公司登記事項卡、法人登記證書影本",
  "scope": "自主表 8 · 公司或法人 · 依案",
  "detail": "依起造人身分附公司登記事項卡或法人登記證書影本，核對登記名稱及代表人。"
 },
 {
  "name": "起造人名冊",
  "scope": "自主表 9 · 起造人 2 名以上 · 依案",
  "detail": "有 2 名以上起造人時，逐一核對姓名或名稱及相關身分資料。"
 },
 {
  "name": "設計人名冊",
  "scope": "自主表 10 · 設計人 2 名以上 · 依案",
  "detail": "有 2 名以上設計人時，核對名冊、申請書與圖說簽章所列人員。"
 },
 {
  "name": "監造人名冊",
  "scope": "自主表 11 · 監造人 2 名以上 · 依案",
  "detail": "有 2 名以上監造人時，列出全部監造人並核對委託範圍。"
 },
 {
  "name": "建築物或雜項工作物概要表",
  "scope": "自主表 12 · 表列必附",
  "detail": "依案別選用概要表，核對用途、層數、面積及造價與設計圖的一致性。"
 },
 {
  "name": "建築師委託書",
  "scope": "自主表 13 · 自辦免附 · 表列必附",
  "detail": "核對起造人、受託建築師及工程地點。原表明列自辦案件免附。"
 },
 {
  "name": "設計建築師簽證負責表",
  "scope": "自主表 14 · 自辦免附 · 表列必附",
  "detail": "確認設計建築師簽證項目與附圖。原表明列自辦案件免附。"
 },
 {
  "name": "地基報告技師簽證負責表",
  "scope": "自主表 15 · 5 層以上或供公眾使用 · 依案",
  "detail": "原表列 5 層以上或供公眾使用案件，核對地基報告及技師簽章。現行地基調查要求另查構造編。"
 },
 {
  "name": "結構設計技師簽證負責表",
  "scope": "自主表 16 · 結構專業簽證 · 依案",
  "detail": "依結構設計分工，核對技師資格、簽章與結構計算書、圖說。"
 },
 {
  "name": "設備技師簽證負責表",
  "scope": "自主表 17 · 設備專業簽證 · 依案",
  "detail": "依各設備專業委託項目，核對技師姓名、簽章及負責範圍。"
 },
 {
  "name": "地號表",
  "scope": "自主表 18 · 申請土地 2 筆以上 · 依案",
  "detail": "有 2 筆以上土地時，逐筆列出地段、地號與使用面積，核對謄本及總面積。"
 },
 {
  "name": "地籍圖謄本",
  "scope": "自主表 19 · 表列必附",
  "detail": "確認涵蓋全部申請地號，並核對圖幅、界址與有效期限。"
 },
 {
  "name": "土地登記簿謄本",
  "scope": "自主表 20 · 表列必附",
  "detail": "原表要求自然人第一類及地號全部，請核對申請範圍內各筆土地與權利資料。"
 },
 {
  "name": "繼承系統表及戶籍資料",
  "scope": "自主表 21 · 涉及繼承 · 依案",
  "detail": "涉及繼承權時，檢附繼承關係及戶籍資料，核對權利人與同意人。"
 },
 {
  "name": "建物登記簿謄本",
  "scope": "自主表 22 · 涉及既有建物 · 依案",
  "detail": "核對建號、建物所有權人和登記範圍，並對照既有建物資料。"
 },
 {
  "name": "土地使用權同意書及部分使用範圍圖",
  "scope": "自主表 23 · 表列必附",
  "detail": "核對土地所有權人及同意範圍。部分使用土地時，原表要求加附同意使用範圍圖。"
 },
 {
  "name": "私設通路同意書及範圍圖",
  "scope": "自主表 24 · 使用私設通路 · 依案",
  "detail": "標出通路經過地號、位置及使用範圍，核對權利人同意文件。"
 },
 {
  "name": "使用共同壁協定書",
  "scope": "自主表 25 · 使用共同壁 · 依案",
  "detail": "有共同壁時，檢核相鄰雙方協定內容及共同壁位置是否與圖說相符。"
 },
 {
  "name": "建築線指示（定）公文及申請書或免指定函",
  "scope": "自主表 26 · 變更設計免附 · 表列必附",
  "detail": "檢附建築線公文及申請書，免指定者改附免指定函。原表列變更設計免附。"
 },
 {
  "name": "土地使用分區證明",
  "scope": "自主表 27 · 免指定建築線案須附 · 依案",
  "detail": "免指定建築線案應檢附分區證明，並核對申請地號、分區及使用管制。"
 },
 {
  "name": "挑空及夾層設計 A3 縮圖",
  "scope": "自主表 28 · 設計有挑空或夾層 · 依案",
  "detail": "將相關圖說縮印為 A3，清楚標示挑空、夾層位置與尺寸，由建築師簽章。"
 },
 {
  "name": "公寓大廈規約範本與共用、專有部分圖說",
  "scope": "自主表 29 · 公寓大廈 · 依案",
  "detail": "核對規約及共用、專有範圍，依公會自行檢核表將兩者著色區分。"
 },
 {
  "name": "開放空間管理維護執行計畫書",
  "scope": "自主表 30 · 設置須管理維護的開放空間 · 依案",
  "detail": "核對核准開放範圍、管理維護方式及執行責任。原表將本件列在第一段書件末尾。"
 },
 {
  "name": "起造人擅自建造切結書",
  "scope": "自主表 31 · 程序違建 · 依案",
  "detail": "程序違建案件依實況填寫起造人切結，確認工程地點、施作情形與簽章。"
 },
 {
  "name": "建築師結構安全證明書",
  "scope": "自主表 32 · 程序違建 · 依案",
  "detail": "涉及程序違建時，確認建築師提出的結構安全證明涵蓋已施作部分。"
 },
 {
  "name": "施工進度表",
  "scope": "自主表 33 · 程序違建 · 依案",
  "detail": "程序違建案件列明實際施工進度，依原表由建築師簽章。"
 },
 {
  "name": "原使用執照影本",
  "scope": "自主表 34 · 增建、變更使用 · 依案",
  "detail": "增建或變更使用時，核對原使用執照號碼、核准用途及本次申請範圍。"
 },
 {
  "name": "原使用執照竣工圖",
  "scope": "自主表 35 · 增建、變更使用 · 依案",
  "detail": "增建或變更使用時，附原使照竣工圖，核對既有配置及本次變動處。"
 },
 {
  "name": "農業設施容許使用證明",
  "scope": "自主表 36 · 農業設施 · 表列必附",
  "detail": "農業設施案核對容許使用的設施種類、面積、位置及核准條件。"
 },
 {
  "name": "農業局農業設施配置圖",
  "scope": "自主表 37 · 農業設施 · 表列必附",
  "detail": "農業設施案核對市府農業局核定配置圖，確認位置和建照設計一致。"
 },
 {
  "name": "農民資格審查文件",
  "scope": "自主表 38 · 農舍 · 表列必附",
  "detail": "農舍案附申請人農民資格審查文件，核對核准對象及農地。"
 },
 {
  "name": "農舍放流水規定同意書及放流水示意圖",
  "scope": "自主表 39 · 農舍 · 表列必附",
  "detail": "農舍案核對同意書、排放路徑、排出口及受納水體。"
 },
 {
  "name": "農業局經營計畫書及配置圖",
  "scope": "自主表 40 · 農舍 · 表列必附",
  "detail": "農舍案附農業局經營計畫及配置圖，核對農舍和農業經營範圍。"
 },
 {
  "name": "搭排水同意文件",
  "scope": "自主表 41 · 農舍涉及灌溉渠道或私有水體 · 依案",
  "detail": "排入灌溉專用渠道或私有水體時，依權屬取得管理單位或所有人同意。"
 },
 {
  "name": "經發局環境影響評估認定函",
  "scope": "自主表 42 · 工廠 · 表列必附",
  "detail": "工廠案核對市府經發局出具的環評認定及其適用範圍。"
 },
 {
  "name": "低污染證明文件",
  "scope": "自主表 43 · 工廠位於特定丁種建築用地 · 依案",
  "detail": "原表列特定農業區、一般農業區及鄉村區的丁種建築用地，核對分區、編定及低污染證明。"
 },
 {
  "name": "電影放映場所許可函",
  "scope": "自主表 44 · 電影院 · 表列必附",
  "detail": "原表列新聞處或市府新聞局許可，請按現行電影主管機關確認許可函及場所範圍。"
 },
 {
  "name": "國際觀光旅館許可函",
  "scope": "自主表 45 · 國際觀光旅館 · 表列必附",
  "detail": "國際觀光旅館向中央觀光主管機關核對許可。原表使用舊機關名稱「交通部觀光局」。"
 },
 {
  "name": "住宅區設旅館許可函",
  "scope": "自主表 46 · 住宅區設旅館 · 表列必附",
  "detail": "在住宅區申請旅館時，附市府觀光局許可函，核對場所與許可條件。"
 },
 {
  "name": "寺廟許可函",
  "scope": "自主表 47 · 寺廟 · 表列必附",
  "detail": "寺廟案依管轄檢附民政主管機關許可。原表另列保存區內寺廟須會辦都發局。"
 },
 {
  "name": "醫院許可函",
  "scope": "自主表 48 · 醫院 · 表列必附",
  "detail": "醫院案依管轄檢附衛生福利部或市府衛生局許可函。"
 },
 {
  "name": "補習班籌設許可函",
  "scope": "自主表 49 · 補習班 · 表列必附",
  "detail": "補習班案附市府教育局籌設許可函，核對地址與核准使用範圍。"
 },
 {
  "name": "加油站、加氣站許可函及圖說",
  "scope": "自主表 50 · 加油站、加氣站 · 表列必附",
  "detail": "附市府經發局許可函及圖說，確認站區配置與核准內容相符。"
 },
 {
  "name": "爆竹煙火儲存及販賣許可函",
  "scope": "自主表 51 · 爆竹煙火製造場所涉及儲存或販賣 · 表列必附",
  "detail": "依原表適用場所檢附市府消防機關許可函，核對許可用途與範圍。"
 },
 {
  "name": "水土保持計畫核定函或簡易水保申報書核定本",
  "scope": "自主表 52 · 山坡地開發 · 表列必附",
  "detail": "山坡地開發依適用程序附水保計畫核定函或簡易水保申報書核定本，核對整地與排水。"
 },
 {
  "name": "加強山坡地雜項執照審查文件",
  "scope": "自主表 53 · 山坡地加強審查 · 依案",
  "detail": "原表列基地面積大於 3,000 平方公尺者，附核定函、審定書及核定本。另核現行加強審查規定。"
 },
 {
  "name": "興辦事業計畫及核定函",
  "scope": "自主表 54 · 非都市土地開發 · 依案",
  "detail": "需核定興辦事業計畫者，核對計畫內容、核定函與申請地號。"
 },
 {
  "name": "開發許可或經營計畫及核定函",
  "scope": "自主表 55 · 非都市土地開發 · 依案",
  "detail": "依開發案適用程序，附開發許可或經營計畫及核定函，核對許可範圍和條件。"
 },
 {
  "name": "毗連工業區擴展計畫核定書圖",
  "scope": "自主表 56 · 非都市土地毗連工業區擴展 · 依案",
  "detail": "辦理毗連工業區擴展時，附核定書圖並核對擴展範圍及土地用途。"
 },
 {
  "name": "都市設計審議核定函、審定書及核定本",
  "scope": "自主表 57 · 都審案 · 表列必附",
  "detail": "須辦都市設計審議時，備齊三項核定資料並逐項比對審議決議。"
 },
 {
  "name": "建造執照預審核定函、審定書及核定本",
  "scope": "自主表 58 · 預審案 · 表列必附",
  "detail": "經建照預審者，附預審核定資料並核對建照設計有無偏離審定內容。"
 },
 {
  "name": "都市更新容積增量核定函及核定本",
  "scope": "自主表 59 · 都更容積增量 · 表列必附",
  "detail": "涉及都市更新容積增量時，以核定資料核對增加容積及附帶條件。"
 },
 {
  "name": "容積核定及容積移轉核定函文",
  "scope": "自主表 60 · 容積移轉 · 表列必附",
  "detail": "有容積移轉時，核對兩類核定文件及本案可移入容積。"
 },
 {
  "name": "交通影響評估許可文件",
  "scope": "自主表 61 · 交通影響評估案 · 表列必附",
  "detail": "須辦交通影響評估者，附交通局許可文件並核對出入口及交通改善條件。"
 },
 {
  "name": "環境影響評估許可文件",
  "scope": "自主表 62 · 環境影響評估案 · 表列必附",
  "detail": "原表列住宅大樓 30 層以上或高 100 公尺以上，辦公、商業或綜合性大樓 20 層以上或高 70 公尺以上。此為 108 年表註，是否須辦環評另依現行認定標準及個案條件判斷。"
 },
 {
  "name": "大眾捷運系統兩側禁限建管制資料",
  "scope": "自主表 63 · 捷運影響範圍 · 依案",
  "detail": "核對基地與捷運禁限建範圍。原表註明影響範圍內未挖地下室者會辦捷運局，須開挖且落在禁限建範圍者附捷運局核准函。"
 },
 {
  "name": "高鐵兩側限建管制資料",
  "scope": "自主表 64 · 鄰近高鐵 · 依案",
  "detail": "位於高鐵沿線時，核對限制建築範圍與個案審查要求。"
 },
 {
  "name": "鐵路兩側禁建、限建管制資料",
  "scope": "自主表 65 · 鄰近鐵路 · 依案",
  "detail": "核對鐵路沿線禁限建邊界、基地位置及需辦理的審查。"
 },
 {
  "name": "海岸、山地及軍事管制函詢公文",
  "scope": "自主表 66 · 涉及海岸、山地或軍事管制 · 依案",
  "detail": "依基地區位檢附管制範圍函詢及回覆，確認主管機關附帶條件。"
 },
 {
  "name": "航空站、飛行場及助航設備周邊禁限建查詢",
  "scope": "自主表 67 · 涉及航空管制 · 依案",
  "detail": "原表要求上網查詢並列印，核對基地位置與飛航高度限制。"
 },
 {
  "name": "公路兩側建築物及廣告物禁限建管制資料",
  "scope": "自主表 68 · 鄰近公路 · 依案",
  "detail": "確認公路兩側公私有建築物及廣告物的管制範圍與設計限制。"
 },
 {
  "name": "氣象雷達與衛星追蹤天線周圍限建資料",
  "scope": "自主表 69 · 鄰近相關天線 · 依案",
  "detail": "核對氣象雷達及繞極軌道氣象衛星追蹤天線周圍土地限建範圍。"
 },
 {
  "name": "地質敏感區查詢結果",
  "scope": "自主表 70 · 地質敏感區檢核 · 依案",
  "detail": "原表要求上網查詢並列印。若基地涉及地質敏感區，另查調查及安全評估要求。"
 },
 {
  "name": "土壤液化潛勢區查詢結果",
  "scope": "自主表 71 · 土壤液化檢核 · 依案",
  "detail": "原表要求上網查詢並彩色列印，使地圖圖例與基地位置可辨。"
 },
 {
  "name": "特殊結構外審核准文件",
  "scope": "自主表 72 · 特殊結構 · 表列必附",
  "detail": "應送特殊結構委審者，掛號前送結構系統報告，屬預審案併附會議紀錄。申請時檢附審查通過的工程圖樣與說明書。"
 },
 {
  "name": "多目標使用許可函文",
  "scope": "自主表 73 · 多目標使用 · 表列必附",
  "detail": "涉及多目標使用時，核對許可函文所載用途、範圍及限制條件。"
 },
 {
  "name": "防火避難性能設計計畫書或綜合檢討報告書",
  "scope": "自主表 74 · 防火避難性能設計或綜合檢討 · 表列必附",
  "detail": "依本案採用程序檢附計畫書或報告書，確認避難設施與評定設計一致。"
 },
 {
  "name": "廣告物審議會決議紀錄",
  "scope": "自主表 75 · 廣告物審議案 · 表列必附",
  "detail": "有廣告物審議時，核對會議決議與廣告物位置、尺寸及圖說。"
 },
 {
  "name": "協議合併使用證明書",
  "scope": "自主表 76 · 畸零地協議合併 · 依案",
  "detail": "涉及畸零地合併使用時，確認協議範圍、地號及權利人。"
 },
 {
  "name": "畸零地調處會議紀錄",
  "scope": "自主表 77 · 畸零地調處 · 依案",
  "detail": "曾辦理調處時，附會議紀錄並核對調處結果對基地範圍的影響。"
 },
 {
  "name": "異動索引（手抄本）",
  "scope": "自主表 78 · 畸零地地籍沿革 · 依案",
  "detail": "須追溯地籍異動時，依原表附異動索引手抄本，核對分割合併歷程。"
 },
 {
  "name": "技術諮詢小組會議紀錄",
  "scope": "自主表 79 · 提送技術諮詢 · 依案",
  "detail": "曾提送技術諮詢小組者，附會議紀錄並核對決議與設計處理結果。"
 },
 {
  "name": "施工說明書",
  "scope": "自主表 80 · 表列必附",
  "detail": "核對工程材料、施工方法及圖號。原表列在技術諮詢紀錄之後、不彌封圖說之前。"
 },
 {
  "name": "建築法第 32 條工程圖樣及說明書",
  "scope": "自主表 81 · 不彌封圖說 · 表列必附",
  "detail": "一般案自主表將本項列為不彌封圖說，依建築法第 32 條核對工程圖樣、說明及本案適用的附圖。"
 },
 {
  "name": "地基調查報告",
  "scope": "自主表 82 · 不彌封圖說 · 依案",
  "detail": "原表列於不彌封圖說末項，依案附地基調查報告。另核對前段的地基報告技師簽證負責表。"
 }
]);
