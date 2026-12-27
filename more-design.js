'use strict';
// 設計施工編，各圖獨立播放。動畫與尺寸標註分層，暫停時也能讀到完整規則。
const moreDesign=(()=>{
  const ink='#183f47',teal='#067865',amber='#b34822',soft='#d8efe9',sand='#ffead7',
        slate='#586f78',blue='#356091',sky='#dceafa',paper='#fff',lineGrey='#aec8c7';
  const shape=(d,fill,stroke='none',width=2)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const line=(d,c=ink,w=3)=>shape(d,'none',c,w);
  const rect=(x,y,w,h,c=soft,s='none',r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}" stroke-width="2"/>`;
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const txt=(x,y,t,c=ink,n=18,a='middle')=>`<text x="${x}" y="${y}" fill="${c}" font-size="${n}" font-weight="650" text-anchor="${a}">${t}</text>`;
  const guide=(d,c=slate)=>line(d,c,1.7).replace('/>',' stroke-dasharray="5 5"/>');
  const dim=(x,y,w,v=false)=>line(v?`M${x} ${y}v${w}m-6 0h12M${x-6} ${y}h12`:`M${x} ${y}h${w}m0 -6v12M${x} ${y-6}v12`,amber,2.5);
  const times=(duration,keyTimes)=>`dur="${duration}s" repeatCount="indefinite"${keyTimes?' keyTimes="'+keyTimes+'"':''}`;
  const motion=(content,values,duration,keyTimes,type='translate')=>`<g>${content}<animateTransform attributeName="transform" type="${type}" values="${values}" ${times(duration,keyTimes)}/></g>`;
  const phase=(content,values,duration,keyTimes)=>`<g>${content}<animate attributeName="opacity" values="${values}" ${times(duration,keyTimes)}/></g>`;
  const flow=(path,c=teal)=>`<path d="${path}" stroke="${c}" fill="none" stroke-width="3.5" stroke-dasharray="8 9" stroke-linecap="round"><animate attributeName="stroke-dashoffset" values="34;0" dur="1.4s" repeatCount="indefinite"/></path>`;
  const row=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const bar=(x,y,w,h,c,dur,delay=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"><animate attributeName="width" values="${w};${w};0;0;${w};${w}" keyTimes="0;0.08;0.15;${.16+delay};${.45+delay};1" dur="${dur}s" repeatCount="indefinite"/></rect>`;
  const scene=(title,caption,drawing)=>({title,caption,svg:`<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${title}" viewBox="0 0 600 258" style="width:100%;height:auto;display:block;background:#f6fbfa;border-radius:10px"><title>${title}</title><desc>${caption}</desc>${drawing}</svg>`});
  const sofa=(x,y)=>rect(x,y,103,52,'#b8dfd3',teal,10)+rect(x-9,y+20,121,26,soft,teal,7)+line(`M${x+8} ${y+47}v7m86 0v-7`,ink,4);
  const topCar=(x,y,c)=>rect(x,y,121,45,c,ink,13)+shape(`M${x+19} ${y+7}h74l10 31h-84Z`,paper,ink,1.6)+rect(x+36,y+6,45,33,c,ink,4)+line(`M${x+115} ${y+11}v5m0 13v5`,paper,3);
  const stepBox=(x,y)=>rect(x,y,75,47,paper,ink)+row(5,i=>line(`M${x+12+i*12} ${y+2}v43`,lineGrey,2))+line(`M${x+7} ${y+23}h58l-8 -6m8 6l-8 6`,ink,2);
  const fanBlade=shape('M0 0C-19 -6 -19 -31 -3 -26Q10 -22 0 0',teal);
  const leaf=angle=>motion(line('M0 0h86',ink,7)+dot(72,0,4,'#f6bb55'),angle,7,'0;.14;.3;.51;.68;1','rotate');
  return {
    'design/32':scene('斜天花要量最低點，也要看高處占多少',
      '以住宅臥室為例。天花板高低不同時，至少一半的範圍要高於 2.1 公尺，最低處也要有 1.7 公尺。圖中房間進深一致，綠色範圍占六成。學校教室另有 3 公尺的要求。',
      shape('M48 60H245L428 90V204H48Z',paper)+shape('M48 60H245L276 65V204H48Z',soft)+shape('M276 65L428 90V204H276Z',sand)+
      line('M48 204V60H245L428 90V204M31 204H450',ink,5)+guide('M34 65H448',blue)+txt(119,42,'2.1 m 基準線',blue,17)+
      rect(70,138,110,55,paper,teal,6)+rect(66,162,140,36,'#97ccbd',teal,6)+line('M79 198v6m112 0v-6',ink,4)+
      motion(line('M0 0V132',teal,3)+dot(0,0,5,teal),'56 70;269 70;269 70;56 70',6)+
      dim(453,90,114,true)+txt(520,143,'最低處',amber)+txt(520,173,'≥ 1.7 m',amber,21)+
      bar(48,215,228,9,teal,6)+txt(162,247,'高於 2.1 m 的範圍占 60%',teal,17)+txt(353,244,'其餘 40%',slate,16)),
    'design/40':scene('陽光能直接照到哪一扇居室窗？',
      '從太陽往住宅窗戶畫直線。例中左側客廳的窗能直接得到日照，已示範本條要求的至少一間居室。還要另外核對第 41、42 條的採光面積與有效範圍。陽光路徑只示意方向。',
      rect(18,18,562,216,'#eaf5fa','none',10)+rect(155,64,395,155,paper)+
      shape('M155 64L351 19L550 64Z','#aacbc6',ink,3)+line('M155 64V91M155 166V219H550V64M359 64V219',ink,5)+
      line('M151 92V165M159 92V165',blue,2)+line('M143 165h24M143 92h24',ink,4)+
      sofa(219,165)+rect(397,166,115,45,sky,blue,6)+rect(412,170,35,17,paper,blue,4)+line('M392 217h134M394 215v-65',ink,5)+
      '<path d="M62 46L153 94L309 178L262 208L153 149Z" fill="#f6bd3b" opacity=".33"><animate attributeName="d" values="M62 46L153 94L309 178L262 208L153 149Z;M91 34L153 94L275 207L211 207L153 149Z;M62 46L153 94L309 178L262 208L153 149Z" dur="8s" repeatCount="indefinite"/></path>'+
      motion(dot(0,0,22,'#ffc64e')+row(8,i=>`<g transform="rotate(${i*45})">${line('M0 -28V-33','#d98722',3)}</g>`),'62 46;91 34;62 46',8)+
      '<path d="M78 63L153 122L245 189" stroke="#b76c13" fill="none" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="8 9"><animate attributeName="d" values="M78 63L153 122L245 189;M104 50L153 122L215 207;M78 63L153 122L245 189" dur="8s" repeatCount="indefinite"/><animate attributeName="stroke-dashoffset" values="34;0" dur="1.4s" repeatCount="indefinite"/></path>'+txt(84,146,'直接日照',amber)+txt(256,110,'客廳',ink,21)+txt(453,110,'臥室',ink,21)+txt(355,248,'住宅剖面示意',slate,16)),
    'design/46-6':scene('樓上掉球，地板和牆角怎麼隔音？',
      '分戶樓板除了要選用符合規定的樓板、表面材和緩衝構造，地板表面材與分戶牆之間也要放至少 0.8 公分厚的軟質填縫材或緩衝材。陽臺或樓板下方沒有居室者除外。動畫不表示實測隔音值。',
      rect(41,25,47,187,'#b3cdd1',ink)+rect(88,138,282,49,'#ccdadd',ink)+rect(88,122,282,16,soft,teal)+rect(102,100,268,22,'#efd0a3',ink)+
      row(6,i=>line(`M${131+i*42} 101v20`,'#a7773e',1.4))+rect(88,100,14,22,'#ee9056',amber)+
      motion(dot(0,0,16,'#e06c43')+line('M-13 -6Q0 5 13 -6M-8 12Q-1 -2 10 -12',paper,2),'258 27;258 83;258 46;258 83;258 65;258 83;258 27',3.6,'0;.23;.41;.58;.69;.8;1')+
      phase(line('M230 78l-9 -7M224 90h-14M285 78l10 -8M288 91h15',amber,3),'0;0;1;0;0;1;0;0;1;0;0',3.6,'0;.2;.23;.32;.55;.58;.66;.77;.8;.87;1')+
      line('M95 99V54h32',amber,2)+txt(135,43,'牆邊緩衝',amber,17,'start')+txt(135,68,'≥ 0.8 cm',amber,20,'start')+
      line('M341 110H405M341 130L405 145M341 164L405 184',slate,1.8)+txt(419,114,'地板表面材',ink,17,'start')+txt(419,151,'緩衝層',teal,17,'start')+txt(419,191,'結構樓板',ink,17,'start')+
      txt(213,227,'樓下居室',slate,18)+txt(466,230,'構造示意，未按比例',slate,15)),
    'design/55':scene('電梯到站，門檻要對齊',
      '看電梯停靠樓層的剖面。樓層地板邊緣與機廂地板邊緣要齊平，兩者的水平間隙最多 4 公分。右圖把縫隙放大，方便分辨量測方向。',
      rect(22,19,240,215,'#eaf2f3','none',8)+line('M39 27V232M197 27V232',slate,4)+
      rect(168,165,85,15,'#b1c5c8',ink)+rect(168,65,85,15,'#b1c5c8',ink)+
      motion(rect(57,111,98,67,soft,teal,3)+rect(57,165,98,13,teal)+line('M105 112v11m0 28v13',teal,2)+txt(106,145,'機廂',ink,18),'0 0;0 0;0 -100;0 -100;0 0;0 0',7,'0;.28;.51;.68;.93;1')+
      txt(218,55,'上層',slate,16)+txt(216,157,'本層',slate,16)+guide('M142 164L294 93M157 185L294 214')+
      rect(286,27,293,203,paper,lineGrey,12)+txt(432,59,'到站門檻放大圖',ink,18)+rect(305,150,98,33,soft,teal)+rect(458,150,101,33,'#d5dfe2',ink)+
      guide('M302 149H566',teal)+dim(403,116,55)+line('M403 124V150M458 124V150',amber,1.5)+txt(430,98,'水平縫隙 ≤ 4 cm',amber)+
      txt(354,173,'機廂',ink,16)+txt(508,173,'樓層',ink,16)+txt(432,214,'兩側完成面齊平',teal,18)),
    'design/60-1':scene('車停好後，從門口還能走到車道嗎？',
      '供公眾使用建築物的室內停車空間，鄰接房間的出入口與停車位間，要有淨寬至少 75 公分的通道接到車道。沿整條路量最窄處，其他適用法規也要一併檢查。',
      rect(19,24,130,209,sky,ink)+rect(149,24,305,209,paper,ink)+rect(454,24,125,209,'#d8e3e7',ink)+guide('M518 34V224',paper)+
      rect(145,101,12,60,paper)+rect(149,101,311,60,soft)+line('M149 101h305M149 161h305',teal,2)+
      txt(84,66,'室內房間',blue,18)+txt(93,182,'出入口',blue,16)+txt(514,65,'車道',ink,20)+txt(514,205,'↓',ink,31)+
      rect(287,33,158,63,'#eaf1f3',lineGrey,3)+rect(287,166,158,60,'#eaf1f3',lineGrey,3)+topCar(305,42,'#76afbd')+topCar(305,174,'#f1b369')+
      dim(178,101,60,true)+txt(218,62,'淨寬',amber,16)+txt(219,85,'≥ 75 cm',amber,18)+
      flow('M96 131H512',teal)+line('M499 122l14 9-14 9',teal)+
      motion(dot(0,0,11,paper)+dot(0,0,7,amber),'95 131;95 131;507 131;507 131',5.5,'0;.1;.87;1')+
      txt(312,152,'保持整段通道暢通',teal,16)),
    'design/62':scene('停車樓層要同時看通風與淨高',
      '例中這一層供停車使用的樓地板面積是 200 平方公尺。用自然通風時，有效對外開口至少 10 平方公尺，也可以依規定設機械通風設備。樓層淨高至少 2.1 公尺，另查鋪面及充電設備預留空間。',
      rect(28,53,330,153,paper)+rect(24,43,339,12,'#c7dadd',ink)+rect(24,204,339,12,'#c7dadd',ink)+line('M32 54v16M32 118v85M353 54v149',ink,5)+
      flow('M8 82H201Q224 82 224 109',teal)+flow('M8 102H159Q190 102 201 122',teal)+
      line('M216 102l8 10 8 -10M189 119l13 5 2 -13',teal,2)+
      shape('M61 182V163Q61 155 80 154L114 128H188L218 153L249 158Q260 160 260 181L244 187H73Z','#8ebbbf',ink,2.5)+
      shape('M94 153L118 134H181L205 153Z',paper,ink)+line('M149 134V154',ink,3)+
      [103,220].map(x=>dot(x,187,16,ink)+dot(x,187,7,paper)).join('')+dim(308,55,149,true)+
      txt(291,80,'淨高',amber,16,'end')+txt(298,101,'≥ 2.1 m',amber,17,'end')+txt(190,29,'對外自然通風',teal,18)+
      txt(474,54,'自然通風範例')+txt(474,89,'200 m² × 5%',blue,20)+txt(474,123,'至少 10 m²',teal,23)+
      line('M384 144H566',lineGrey,1.6)+dot(416,190,30,soft)+'<g transform="translate(416 190)">'+motion(row(3,i=>`<g transform="rotate(${120*i})">${fanBlade}</g>`),'0;360',2.3,undefined,'rotate')+'</g>'+dot(416,190,5,ink)+
      txt(513,185,'或依規定',slate,16)+txt(513,209,'機械通風',ink,18)+txt(190,241,'停車空間剖面',slate,16)),
    'design/76':scene('防火門平時開著，火災時怎麼關？',
      '左邊是常時關閉式，免用鑰匙就能開，放手後要自行關閉，也不得設門止。右邊是常時開放式，圖示以煙感應器連動關門。關上後仍要能免用鑰匙開啟，開啟後也會自己關上。',
      rect(18,16,276,224,paper,lineGrey,12)+rect(306,16,276,224,paper,lineGrey,12)+
      txt(156,46,'常時關閉式')+txt(444,46,'常時開放式')+
      [113,401].map(x=>line(`M${x-74} 157h74m86 0h74`,slate,11)+guide(`M${x} 71a86 86 0 0 1 86 86`)+dot(x,157,6,amber)).join('')+
      '<g transform="translate(113 157)">'+leaf('0;0;-90;-90;0;0')+'</g>'+
      '<g transform="translate(401 157)">'+leaf('-90;-90;-90;0;0;-90')+'</g>'+
      motion(dot(0,0,11,'#e69c54')+line('M-8 0h16',ink,2),'160 184;160 184;160 182;160 88;160 88;160 88',7,'0;.14;.3;.51;.68;1')+
      rect(509,66,36,14,'#dfe8eb',ink,5)+dot(527,75,3,amber)+
      phase(dot(527,75,7,'#e44325')+line('M505 65l-10 -8M548 87l10 7M553 74h12',amber,3),'0;0;1;1;0;0',7,'0;.24;.3;.58;.68;1')+
      motion(phase(line('M515 125q-8 -7 0 -14t0 -15M530 122q-8 -7 0 -14t0 -15M545 125q-8 -7 0 -14t0 -15',slate,3),'0;.9;.9;0;0',7,'0;.12;.33;.48;1'),'0 19;0 -9;0 -9',7,'0;.3;1')+
      txt(156,223,'通行後自行關閉',teal,18)+txt(444,194,'感應到煙',amber,16)+txt(444,223,'連動裝置自動關門',teal,18)),
    'design/95':scene('通往兩座樓梯，哪一段是共用路徑？',
      '從同一個居室位置沿實際能走的路，分別畫到兩座樓梯。橘色的重複路段不得超過第 93 條容許步行距離的一半。假設本案上限是 30 公尺，共用部分最多 15 公尺。每條路的總長仍要檢核。',
      rect(22,22,356,213,paper,ink,3)+rect(23,103,146,131,soft)+line('M23 103h146v36m0 36v59M228 81H23M228 81V23M271 82h106M271 82v95h106',slate,4)+
      stepBox(292,29)+stepBox(292,183)+txt(93,130,'居室')+txt(93,204,'起點',amber,16)+
      line('M91 157H248V126',amber,8)+line('M248 126V53H291',teal,5)+line('M248 126V205H291',blue,5)+
      dot(91,157,7,amber)+dot(248,126,7,ink)+txt(206,123,'分岔',ink,16)+
      motion(dot(0,0,8,paper)+dot(0,0,5,teal),'91 157;248 157;248 126;248 53;291 53;291 53',6,'0;.38;.46;.66;.78;1')+
      motion(dot(0,0,8,paper)+dot(0,0,5,blue),'91 157;248 157;248 126;248 205;291 205;291 205',6,'0;.38;.46;.66;.78;1')+
      txt(487,52,'假設容許 30 m',ink,18)+txt(487,93,'共用路段',amber,20)+txt(487,127,'≤ 15 m',amber,28)+
      line('M411 163h34',teal,5)+txt(510,169,'往樓梯甲',teal,17)+line('M411 200h34',blue,5)+txt(510,206,'往樓梯乙',blue,17)),
    'design/162':scene('陽臺和共同梯廳分別合格，合計還要再算',
      '假設本層計算基準為 100 平方公尺，陽臺 9、共同梯廳 8 平方公尺，梯廳淨深至少 2 公尺，且其他條件都符合。兩項各未超過 10%，合計卻達 17%。超出 15% 的 2 平方公尺要計入。沒有共同梯廳的住宅另有規定。',
      txt(29,33,'本層面積基準 100 m²',ink,18,'start')+txt(565,33,'每格 1 m²',slate,16,'end')+
      txt(31,81,'陽臺',teal,18,'start')+txt(31,128,'梯廳',blue,18,'start')+
      [59,106].map(y=>rect(105,y,240,26,paper,lineGrey,2)).join('')+
      bar(105,59,216,26,teal,7)+bar(105,106,192,26,blue,7,.08)+
      row(9,i=>line(`M${129+i*24} 59v26m0 21v26`,paper,1.4))+
      txt(361,80,'9 m²',teal,18,'start')+txt(361,127,'8 m²',blue,18,'start')+
      txt(504,79,'各自上限',slate,17)+txt(504,112,'10 m²',ink,22)+
      txt(31,190,'合計',ink,18,'start')+rect(105,167,408,30,paper,lineGrey)+bar(105,167,216,30,teal,7,.12)+bar(321,167,144,30,blue,7,.26)+bar(465,167,48,30,amber,7,.42)+
      row(16,i=>line(`M${129+i*24} 167v30`,paper,1.4))+line('M465 151v57',amber,3)+
      dim(105,209,360)+txt(285,237,'合計免計上限 15 m²',teal,18)+txt(500,234,'計入 2 m²',amber,18)),
    'design/165':scene('一塊基地跨兩個使用分區，空地怎麼算？',
      '假設甲區 200 平方公尺須留空 40%，乙區 100 平方公尺須留空 30%，分別算出 80 及 30 平方公尺，合計留空 110 平方公尺。色塊示範計算，實際配置另依適用規定。都市計畫法第 32 條的其他使用區及特定專用區不適用本條。',
      rect(29,31,316,181,paper,ink,2)+rect(30,32,209,179,'#e7f5ee')+rect(240,32,104,179,'#e8effb')+
      bar(30,138,209,73,teal,7)+bar(240,157,104,54,blue,7,.19)+guide('M239 20V223')+
      txt(135,70,'甲區',teal,18)+txt(135,102,'200 m²',ink,22)+txt(293,70,'乙區',blue,18)+txt(293,102,'100 m²',ink,19)+
      rect(96,152,78,46,teal,'none',6)+rect(261,163,64,41,blue,'none',6)+txt(135,184,'40%',paper,20)+txt(293,192,'30%',paper,19)+
      txt(187,242,'虛線為分區界線',slate,16)+
      txt(466,43,'假設各區留空比例',ink,18)+txt(466,87,'200 × 40% = 80',teal,19)+txt(466,128,'100 × 30% = 30',blue,19)+
      line('M370 150H563',lineGrey,2)+txt(466,181,'合計保留空地',slate,17)+
      phase(txt(466,219,'110 m²',ink,29),'1;1;.25;.25;1;1',7,'0;.08;.16;.6;.72;1'))
  };
})();
