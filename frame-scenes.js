'use strict';
// All engineering sketches are schematic. CSS keyframes can be paused by the common reader.
const frameScenes = (() => {
 const ink='#105650', dim='#496965', mid='#32877c', coral='#cb5131', paper='#f5faf8', pale='#d9eeea', pink='#fbe3d8';
 const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const line=(d,c=ink,w=1.6,attrs='')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round" stroke-linejoin="round" '+attrs+'/>';
 const rect=(x,y,w,h,fill='none',s='none',r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+s+'" stroke-width="1.5"/>';
 const label=(x,y,t,size=16,c=ink,align='start',weight=600)=>'<text x="'+x+'" y="'+y+'" text-anchor="'+align+'" fill="'+c+'" font-size="'+size+'" font-weight="'+weight+'">'+t+'</text>';
 const center=(x,y,t,size=16,c=ink)=>label(x,y,t,size,c,'middle');
 const circle=(x,y,r,fill,s='none',w=1.5)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+s+'" stroke-width="'+w+'"/>';
 const group=(cls,data)=>'<g class="fs-'+cls+'">'+data+'</g>';
 const dimH=(x1,x2,y,c=dim)=>line('M'+x1+' '+y+'H'+x2+'M'+x1+' '+(y-5)+'v10M'+x2+' '+(y-5)+'v10',c,1.2);
 const dimV=(y1,y2,x,c=dim)=>line('M'+x+' '+y1+'V'+y2+'M'+(x-5)+' '+y1+'h10M'+(x-5)+' '+y2+'h10',c,1.2);
 const dot='stroke-dasharray="5 5"';
 const css='<style>'+
 '@keyframes framePulse{0%,82%,100%{opacity:.18}26%,58%{opacity:1}}'+
 '@keyframes frameSink{0%,10%{stroke-dashoffset:145}58%,91%{stroke-dashoffset:0}100%{stroke-dashoffset:145}}'+
 '@keyframes frameShow{0%,28%{opacity:1}34%,94%{opacity:.22}100%{opacity:1}}'+
 '@keyframes frameDrift{to{stroke-dashoffset:-30}}'+
 '.fs-drawing .fs-pulse{animation:framePulse 4.6s ease-in-out infinite}'+
 '.fs-drawing .fs-late{animation:framePulse 4.6s -2.3s ease-in-out infinite}'+
 '.fs-drawing .fs-drill path{stroke-dasharray:145;animation:frameSink 5s ease-in-out infinite}'+
 '.fs-drawing .fs-d2 path{animation-delay:.45s}'+
 '.fs-drawing .fs-r1,.fs-drawing .fs-r2,.fs-drawing .fs-r3{animation:frameShow 7.5s linear infinite}'+
 '.fs-drawing .fs-r2{animation-delay:-5s}.fs-drawing .fs-r3{animation-delay:-2.5s}'+
 '.fs-drawing .fs-drift path{animation:frameDrift 2s linear infinite}'+
 '@media(prefers-reduced-motion:reduce){.fs-drawing *{animation:none!important}}'+
 '</style>';
 const scene=(title,caption,data)=>({title,caption,svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300" class="fs-drawing" role="img" aria-label="'+title+'" font-family="system-ui,Microsoft JhengHei,sans-serif"><title>'+title+'</title>'+css+rect(0,0,600,300,paper,'none',14)+data+'</svg>'});
 const mapPoint=(x,y,t)=>circle(x,y,11,paper,ink)+line('M'+(x-15)+' '+y+'h30M'+x+' '+(y-15)+'v30',mid,1.1)+circle(x,y,4,coral)+label(x+17,y-9,t,17);
 const strata=rect(346,90,228,144,'#ebf2ed')+
 '<path d="M346 126Q396 112 448 134T574 137V234H346Z" fill="#d9e8de"/>'+
 '<path d="M346 184Q412 168 452 185T574 174V234H346Z" fill="#bedaD3"/>'+
 line('M346 90H574M346 126Q396 112 448 134T574 137M346 184Q412 168 452 185T574 174',mid,1.3)+
 many(4,i=>line('M'+(357+i*53)+' 214l10 -6',mid,1))+
 [391,528].map((x,i)=>center(x,75,i?'B':'A',17)+line('M'+x+' 91V221',dim,1,dot)+group(i?'drill fs-d2':'drill',line('M'+x+' 91V221',coral,5))).join('');
 const bore=scene('探勘點數與深度怎麼看',
 '假設基地 1,200 平方公尺，基礎涵蓋 600 平方公尺，兩種基準都算得 2 點。同一基地至少 2 點，達所需深度者至少半數且不得少於 2 點。若兩點地層差異明顯，應視需要增點。孔位、深度及大基地例外另依工址與規範判斷。',
 label(25,32,'基地平面',19)+label(345,32,'地下剖面',19)+
 rect(42,67,248,186,'#e9f4ef',ink)+rect(73,98,186,124,pale,mid)+
 dimH(42,290,56)+center(166,48,'40 m',14,dim)+dimV(67,253,31)+
 '<g transform="translate(19 160) rotate(-90)">'+center(0,0,'30 m',14,dim)+'</g>'+
 line('M91 116L241 204',mid,1.3,dot)+mapPoint(95,119,'A')+mapPoint(237,202,'B')+
 group('pulse',circle(166,160,17,pink,coral,2)+circle(166,160,4,coral)+label(181,146,'增點？',14,coral))+
 center(166,282,'基礎範圍 30 × 20 m',16)+strata+
 dimH(346,574,246)+center(460,272,'達所需深度至少 2 點',16));
 const support=x=>'<path d="M'+x+' 43l-8 12h16Z" fill="#fff" stroke="'+ink+'" stroke-width="1.4"/>'+line('M'+(x-11)+' 57h22',ink,1.3);
 const load=x=>line('M'+x+' 6v24m-4 -6 4 6 4 -6',coral,2.4);
 const patterns=[[1,1,1],[1,1,0],[1,0,1]];
 const beamRow=(i)=>'<g transform="translate(0 '+(44+i*80)+')">'+rect(22,10,98,35,pale,'none',8)+center(71,34,['全跨載重','相鄰兩跨','隔跨載重'][i],17)+
 rect(144,35,420,8,ink)+many(4,j=>support(144+140*j))+
 group('r'+(i+1),many(3,j=>patterns[i][j]?rect(145+j*140,1,138,32,pink,'none',3)+many(5,a=>load(159+140*j+27*a)):'')+
 line('M145 35H563',coral,2))+'</g>';
 const beam=scene('連續梁為什麼要改變載重位置',
 '以三跨連續梁為例，橘色箭頭只代表本次配置的活載重，固定自重仍須計入。分別移動載重並比較各斷面的剪力與彎矩，設計時採用最不利結果。圖中三種排列為示例，還須檢查其他可能的排列。',
 label(23,26,'三跨連續梁',19)+many(3,i=>center(214+140*i,27,'第 '+(i+1)+' 跨',15,dim))+many(3,beamRow)+
 line('M22 114H577 M22 194H577','#c6ddd6',1.1));
 const tower=(x,base,height,floors)=>rect(x,base-height,84,height,'#e0f1ed',ink)+
 many(floors,i=>line('M'+x+' '+(base-i*height/floors)+'h84',mid,1.1))+
 many(3,i=>line('M'+(x+21+i*21)+' '+(base-height)+'v'+height,mid,1))+
 line('M'+(x-5)+' '+base+'h94',ink,3);
 const seismic=scene('高度與樓層任一達標就要動力分析',
 '左棟地上 14 層，高度 52 公尺，因高度達標。右棟高度 45 公尺，地上 15 層，因樓層達標。高度達 50 公尺或地上達 15 層均須採動力分析，兩項都未達時仍須查耐震規範其他適用條件。',
 label(22,30,'動力分析門檻',19)+tower(71,243,182,14)+tower(254,243,157.5,15)+
 line('M28 68H363',coral,1.6,dot)+label(164,60,'50 m',16,coral)+
 dimV(61,243,53)+dimV(85.5,243,357)+
 '<g transform="translate(42 153) rotate(-90)">'+center(0,0,'52 m',16)+'</g>'+
 '<g transform="translate(375 164) rotate(-90)">'+center(0,0,'45 m',16)+'</g>'+
 group('pulse',rect(70,60,86,184,'none',coral)+rect(71,61,84,7,coral)+line('M53 62V241',coral,3))+
 group('late',rect(253,84.5,86,159.5,'none',coral)+many(15,i=>rect(256,235-i*10.5,9,6,coral)))+
 center(113,273,'地上 14 層',16)+center(296,273,'地上 15 層',16)+
 rect(396,57,185,188,'#fff','#c5dfd7',12)+center(489,87,'高度達 50 m',18)+
 center(489,115,'或',16,coral)+center(489,143,'地上達 15 層',18)+
 line('M489 158v25m-6 -7 6 7 6 -7',mid,2.2)+rect(411,195,155,35,pale,'none',7)+center(489,219,'須動力分析',18));
 const wood=scene('木梁跨中下側缺口的扣減示例',
 '本例梁深 30 公分，跨中下側的缺口深 3 公分且影響強度。抗彎計算須扣掉兩倍缺口深度，因此按 24 公分淨深計算。右圖是計算斷面，並非現場要再削掉一層木材。其他位置或破壞模式須另行檢核。',
 label(24,32,'現場木梁側視',19)+label(362,32,'抗彎計算斷面',19)+
 '<path d="M49 76H305V196H196V184H158V196H49Z" fill="#ede3c9" stroke="'+ink+'" stroke-width="2"/>'+
 many(6,i=>line('M56 '+(88+i*16)+'q29 -6 54 0t60 0t63 0t63 0','#b6a67f',1.1))+
 dimV(76,196,39)+'<g transform="translate(26 136) rotate(-90)">'+center(0,0,'30 cm',16)+'</g>'+
 '<path d="M65 196l-12 16h24Zm224 0-12 16h24Z" fill="'+pale+'" stroke="'+ink+'" stroke-width="1.6"/>'+
 line('M46 214H84M270 214H308',ink,1.5)+line('M158 196V184H196V196',coral,3)+
 group('pulse',rect(158,184,38,12,pink,coral))+line('M177 190V222',coral,1.6)+center(177,244,'跨中下側缺口 3 cm',16,coral)+
 line('M318 135H347m-7 -6 7 6 -7 6',mid,2.2)+
 rect(377,76,109,120,'#fdf1df',ink)+rect(377,76,109,96,pale,ink)+
 group('pulse',rect(378,173,107,22,pink)+many(9,i=>line('M'+(378+i*11)+' 194l15 -20',coral,1.6)))+
 line('M377 172H486M377 184H486',coral,1.5,dot)+dimV(76,172,501)+dimV(172,196,501,coral)+
 label(512,130,'24 cm',17)+label(512,191,'6 cm',17,coral)+center(461,241,'扣減 2 × 3 cm',16,coral)+
 rect(154,258,292,32,'#e2f2ed','none',8)+center(300,280,'30 − 2 × 3 ＝ 24 cm',18));
 const joint=scene('梁柱接頭的箍筋如何穿過鋼梁',
 '包覆型鋼骨鋼筋混凝土的梁柱接頭應配置適當箍筋。箍筋要穿過鋼梁腹板時，在設計圖標出孔位，並核對孔徑及間距不損害抗剪能力。圖示為梁側視，橘點代表垂直紙面的箍筋，孔數與比例不作設計值。',
 label(23,30,'梁側視 · 局部剖開',19)+label(369,30,'腹板孔位放大',19)+
 rect(113,51,132,207,'#e0eee9',mid,2)+rect(31,92,295,126,'#c5dfd8',ink)+
 rect(31,84,295,10,ink)+rect(31,216,295,10,ink)+
 line('M145 54V80M145 230V255M213 54V80M213 230V255',ink,4)+
 many(4,i=>line('M125 '+(111+i*29)+'h106',dim,1.2,dot)+
 [143,215].map(x=>circle(x,111+i*29,6,'#fff',ink,1.4)+circle(x,111+i*29,3.2,coral)).join(''))+
 group('pulse',circle(215,140,14,'none',coral,3))+group('drift',line('M227 132L378 89M226 150L378 210',coral,1.4,dot))+
 label(32,72,'翼板',15)+line('M68 68H79L91 84',dim,1.1)+label(48,159,'腹板',16)+center(178,281,'圓點為箍筋穿越處',16)+
 rect(373,61,101,177,'#d4eae5',ink,5)+[105,192].map(y=>circle(425,y,19,'#fff',ink,2)+circle(425,y,9,coral)).join('')+
 line('M425 105H520M425 192H520',mid,1.2,dot)+dimV(105,192,511)+label(522,154,'間距',16)+
 dimH(406,444,75,coral)+label(481,79,'孔徑',16,coral)+line('M444 75H473',coral,1.1)+
 group('pulse',circle(425,105,19,'none',coral,3))+group('late',line('M511 105V192',coral,3))+
 center(474,271,'孔徑、間距與抗剪',16));
 return {'structure/28':beam,'structure/43-2':seismic,'structure/65':bore,'structure/204':wood,'structure/514':joint};
})();

