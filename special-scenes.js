// 原創教學示意。所有尺寸均以圖上標註為準。
const specialScenes=(()=>{
 const ink='#105650',accent='#bc4d2d',coral='#dc633f',light='#e0f0eb',edge='#7da8a0',muted='#426b69',white='#fff';
 const rect=(x,y,w,h,fill=light,stroke=edge,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
 const line=(d,c=ink,w=2,more='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
 const txt=(x,y,t,size=16,c=ink,a='middle')=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="${a}" font-size="${size}" font-weight="600">${t}</text>`;
 const trail=(d,duration=4)=>line(d,coral,4,`pathLength="100" class="spec-draw" style="animation-duration:${duration}s"`);
 const dimension=(x1,x2,y,s)=>line(`M${x1} ${y}H${x2} M${x1} ${y-5}v10 M${x2} ${y-5}v10`,muted,1.4)+txt((x1+x2)/2,y-8,s,15,muted);
 const frame=(label,inside)=>`<svg viewBox="0 0 600 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}" style="display:block;width:100%;height:auto;font-family:system-ui,'Microsoft JhengHei',sans-serif" class="permit-spec">
 <style>
 .permit-spec .spec-draw{stroke-dasharray:100 100;animation:spec-draw-line 4s ease-in-out infinite}
 .permit-spec .spec-breathe{animation:spec-breathe-color 3s ease-in-out infinite}
 .permit-spec .spec-sweep{transform-box:fill-box;transform-origin:50% 100%;animation:spec-shadow-sweep 5s ease-in-out infinite}
 .permit-spec .spec-alarm{animation:spec-alarm-on 4s ease-in-out infinite}
 @keyframes spec-draw-line{0%,6%{stroke-dashoffset:100}60%,90%{stroke-dashoffset:0;opacity:1}99%,100%{stroke-dashoffset:0;opacity:.32}}
 @keyframes spec-breathe-color{0%,100%{opacity:.35}45%,70%{opacity:1}}
 @keyframes spec-shadow-sweep{0%,8%{transform:scaleY(.04)}55%,85%{transform:scaleY(1)}100%{transform:scaleY(.04)}}
 @keyframes spec-alarm-on{0%,10%{opacity:.22}30%,84%{opacity:1}100%{opacity:.22}}
 @media(prefers-reduced-motion:reduce){.permit-spec *{animation:none!important}}
 </style>
 ${rect(0,0,600,300,'#f6faf8','none',0)}${inside}</svg>`;
 const footer=(s)=>rect(16,252,568,36,'#e4f0ed','none',7)+txt(300,276,s,16);
 const stair=(x,y)=>rect(x,y,67,73,'#d2ede6',ink)+Array.from({length:8},(_,i)=>line(`M${x+7} ${y+8+i*8}h53`,edge,1.3)).join('')+line(`M${x+34} ${y+61}v-49m-6 7l6-7 6 7`,ink,2);
 return {
 'design/163':{
  title:'從建築線量到最遠的出入口',
  caption:'例中通路服務的建物合計樓地板面積為 800 ㎡。長度從建築線量到最遠的出入口或共同出入口。若合計達 1,000 ㎡，應依 6 m 寬度規定檢核。',
  svg:frame('18 公尺長基地內通路的量測起訖和 3 公尺最小寬度',
  rect(27,23,97,214,'#dbe6e5','none')+line('M76 36V221',white,2,'stroke-dasharray="13 10"')+
  line('M124 22V235',ink,2.5)+txt(137,40,'建築線',16,ink,'start')+txt(75,111,'道路')+
  rect(124,113,314,52,'#fcebdd',coral,0)+rect(438,43,128,183,light,ink)+rect(436,121,5,36,'#fcebdd','none',0)+
  txt(502,91,'建築物',18)+txt(502,118,'800 ㎡',17)+txt(502,178,'出入口',16,muted)+
  dimension(124,438,89,'通路長度 18 m')+line('M124 92V109 M438 92V109',edge,1.3)+
  line('M124 139H438','#eaa184',2,'stroke-dasharray="5 6"')+trail('M124 139H438')+
  line('M425 131l13 8-13 8',accent,2.5)+line('M345 113h14 M352 113v52 M345 165h14 M352 166v22',ink,1.5)+
  txt(352,208,'淨寬至少 3 m',17,accent)+txt(141,208,'量測起點',15,muted,'start')+line('M125 143v49h13',edge,1.5)+
  footer('10 m ≤ 通路長度 ＜ 20 m　｜　此例最小寬度 3 m'))
 },
 'design/164':{
  title:'建築高度及道路陰影要分別檢查',
  caption:'例中面前道路寬 10 m、基地臨路長 20 m，未採用對側永久性空地的加倍規定。剖面看各部高度，平面再看全棟投影面積及最遠界線。',
  svg:frame('道路十公尺、退縮二公尺，高度上限四十三點二公尺，陰影上限一百平方公尺',
  txt(24,29,'剖面 ／ 高度控制',17,ink,'start')+line('M285 20V237','#cadfda',1)+
  rect(33,58,92,162,light,ink,0)+Array.from({length:8},(_,i)=>line('M34 '+(76+i*18)+'H124',edge,1)).join('')+
  rect(132.5,220,37.5,16,'#d0dfdf','none',0)+line('M20 220H256',muted,2)+
  line('M132.5 50V220',edge,1.5,'stroke-dasharray="4 5"')+
  line('M125 58L170 220','#dfaf9c',2)+trail('M125 58L170 220')+txt(78,146,'43.2 m',18,ink)+
  txt(150,65,'退縮 2 m',15,accent,'start')+line('M127 49h6m-6-3v6m6-6v6',accent,1.5)+txt(176,143,'高比距',15,muted,'start')+txt(176,166,'3.6 比 1',16,accent,'start')+txt(181,235,'路寬 10 m',15,ink,'start')+
  txt(302,29,'平面 ／ 投影範圍',17,ink,'start')+rect(322,70,238,119,'#deebeb',edge,1)+
  dimension(322,560,61,'臨路長 20 m')+line('M322 70H560',ink,2)+txt(441,93,'對側境界線',14,muted)+
  '<g class="spec-sweep">'+rect(322,129.5,238,59.5,'#fbd8c6',coral,0)+'</g>'+txt(441,167,'投影上限 100 ㎡',17,accent)+
  line('M322 189H560',ink,2)+txt(441,214,'基地臨路側',16,ink)+
  footer('3.6 × (10＋2) ＝ 43.2 m　｜　20 × 10 ÷ 2 ＝ 100 ㎡'))
 },
 'design/229':{
  title:'高層退縮要從每一側分開量',
  caption:'本例以塔樓高度 64 m 計算。距離取該部高度平方根的一半，須同時檢查建築線和地界線。50 m 以下部分可免本條退縮，仍須核對其他規定。',
  svg:frame('六十四公尺高的塔樓，從建築線及地界線均應退縮至少四公尺',
  txt(28,31,'立面 ／ 各部高度',17,ink,'start')+line('M249 20V238','#c5dcd8',1.5)+
  rect(75,54,102,177,'#dfeee9',ink,1)+rect(75,54,102,39,'#ffdfcf',coral,1)+
  Array.from({length:13},(_,i)=>line('M76 '+(65+i*12.6)+'H176',edge,1)).join('')+
  line('M31 231H225',ink,2)+line('M27 93H224',accent,1.4,'stroke-dasharray="5 4"')+
  txt(186,59,'64 m',15,accent,'start')+txt(185,89,'50 m',15,accent,'start')+txt(126,162,'塔樓',17)+
  line('M61 54v177m-5 0h10m-10-177h10',ink,1.3)+trail('M61 231V54')+
  txt(269,31,'平面 ／ 64 m 處的外緣',17,ink,'start')+
  rect(303,62,247,151,'#fce5d7',edge,0)+rect(337,96,179,83,light,ink,0)+
  line('M303 62V213H550',ink,2.5)+txt(427,82,'地界線',15,muted)+txt(427,140,'塔樓外緣',17)+
  line('M303 138H337 M427 179V213',accent,2)+txt(293,143,'4 m',15,accent,'end')+txt(442,201,'4 m',15,accent,'start')+
  trail('M303 138H337V179H516V96H337V138')+txt(427,234,'建築線',16,ink)+
  footer('退縮距離 ＝ √64 ÷ 2 ＝ 4 m　｜　沿各側逐點核對'))
 },
 'design/241':{
  title:'兩條避難路徑，各有獨立排煙室',
  caption:'兩座特別安全梯分處不同位置，中間走廊獨立作防火區劃。橘線由同一出發點分別走向兩座梯。地上與地下梯間不得直通，實案另核步行距離及開門淨寬。',
  svg:frame('走廊兩端分別接獨立排煙室與特別安全梯，兩條橘色箭頭指向相反方向',
  rect(24,42,552,182,white,ink,3)+rect(24,42,145,182,light,ink)+rect(431,42,145,182,light,ink)+
  rect(169,104,262,59,'#fff1e8',ink,0)+rect(109,92,60,83,'#c8e3db',ink)+rect(431,92,60,83,'#c8e3db',ink)+
  stair(34,97)+stair(499,97)+txt(96,68,'特別安全梯 A',16)+txt(503,68,'特別安全梯 B',16)+
  txt(300,75,'獨立走廊區劃',17)+txt(300,191,'防火時效至少 1 小時',16,muted)+
  txt(139,116,'排煙',14)+txt(139,162,'室 A',14)+txt(461,116,'排煙',14)+txt(461,162,'室 B',14)+
  [101,109,169,431,491,499].map(x=>line('M'+x+' 124v19',white,4)).join('')+
  line('M76 133H524','#e2a68c',2,'stroke-dasharray="4 5"')+
  trail('M300 133H75')+trail('M300 133H525')+line('M87 125l-12 8 12 8 M513 125l12 8-12 8',accent,3)+
  '<circle cx="300" cy="133" r="7" fill="#bc4d2d" stroke="white" stroke-width="2"/>'+
  txt(300,24,'高層建築　標準層平面',16,muted)+txt(96,204,'西側梯間',14,muted)+txt(503,204,'東側梯間',14,muted)+
  footer('兩個方向　｜　分開的梯間　｜　不得共用排煙室'))
 },
 'design/258':{
  title:'八樓起火，哪些樓層的警鈴鳴動？',
  caption:'以地上八樓起火為例，應鳴動的樓層為七、八、九、十樓。地面層起火時改為地面、其上一層與全部地下層。地下起火時為所有地下層與地面層。',
  svg:frame('八樓起火，警鈴範圍為起火層、上二層及下一層，圖中顯示七至十樓',
  txt(29,29,'剖面 ／ 局部樓層',16,ink,'start')+
  Array.from({length:7},(_,i)=>{
   const floor=11-i,y=42+28*i,on=floor>=7&&floor<=10,source=floor===8;
   return rect(51,y,212,26,white,edge,1)+
   (on?'<g class="spec-alarm" style="animation-delay:'+(.22*Math.abs(floor-8))+'s">'+rect(52,y+1,210,24,source?'#f7bca1':'#fce4d5','none',0)+
   line('M214 '+(y+9)+'q5 4 0 8m6-12q10 8 0 16',accent,2)+'</g>':'')+
   txt(88,y+18,floor+' F',15,on?accent:muted)+txt(158,y+18,source?'起火層':on?'警鈴鳴動':'未鳴動',14,on?accent:muted);
  }).join('')+
  line('M275 70h10v110h-10',accent,2.4)+line('M285 139h30',accent,2.4)+
  txt(328,69,'地上二層以上起火',18,ink,'start')+
  txt(328,105,'9、10 樓　上兩層',17,muted,'start')+
  txt(328,144,'8 樓　　　起火層',18,accent,'start')+
  txt(328,181,'7 樓　　　下一層',17,muted,'start')+
  txt(328,221,'橘色表示警鈴鳴動範圍',15,muted,'start')+
  footer('本例一起鳴動　｜　7 樓、8 樓、9 樓、10 樓'))
 }
 };
})();

