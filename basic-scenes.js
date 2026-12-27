// 原創工程示意圖。動態只說明測量、位置和構造原理，數值須依條文核對。
const basicScenes=(()=>{
 const ink='#105650',accent='#c65130',light='#d9eeea',secondary='#496d70';
 const path=(d,stroke=ink,width=2,fill='none',other='')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" stroke-linejoin="round" stroke-linecap="round" '+other+'/>';
 const rect=(x,y,w,h,fill,stroke='none',r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.5"/>';
 const txt=(x,y,t,color=ink,size=18,a='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+a+'" font-size="'+size+'" font-weight="600" fill="'+color+'">'+t+'</text>';
 const dim=(x,y,xx,yy)=>path('M'+x+' '+y+'L'+xx+' '+yy+'M'+(x-4)+' '+(y+5)+'l8 -10M'+(xx-4)+' '+(yy+5)+'l8 -10',accent,1.8);
 const dash=d=>path(d,secondary,1.3,'none','stroke-dasharray="5 5"');
 const motion=(values,sec=5)=>'<animateTransform attributeName="transform" type="translate" values="'+values+'" dur="'+sec+'s" repeatCount="indefinite"/>';
 const pulse=(s,sec=5)=>'<g>'+s+'<animate attributeName="opacity" values=".25;1;1;.25" dur="'+sec+'s" repeatCount="indefinite"/></g>';
 const flow=(d,color)=>'<path d="'+d+'" stroke="'+color+'" stroke-width="4" stroke-linecap="round" stroke-dasharray="10 11" fill="none"><animate attributeName="stroke-dashoffset" from="42" to="0" dur="1.35s" repeatCount="indefinite"/></path>';
 const frame=(num,name,body)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300" role="img" aria-label="'+name+'" font-family="system-ui,Microsoft JhengHei,sans-serif"><title>'+name+'</title><defs><pattern id="bpH'+num+'" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#e0edeb"/><path d="M0 8L8 0" stroke="#a5c7bf" stroke-width="1"/></pattern><pattern id="bpG'+num+'" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" stroke="#dbece9" stroke-width="1" fill="none"/></pattern></defs>'+rect(0,0,600,300,'#f8fbfa')+rect(0,0,600,300,'url(#bpG'+num+')')+body+'</svg>';
 const hatch=n=>'url(#bpH'+n+')';
 const car='<g>'+rect(-53,-25,106,23,'#e3f2ee',ink,6)+path('M-33 -25L-16 -43H15L33 -25Z',ink,2,'#c1e0de')+path('M0 -42V-25',ink,1.6)+[-31,31].map(x=>'<circle cx="'+x+'" cy="-3" r="9" fill="'+ink+'"/><circle cx="'+x+'" cy="-3" r="3.5" fill="#ecf6f3"/>').join('')+rect(39,-20,10,6,'#f18458','none',2)+'</g>';
 return {
 'design/33':{title:'梯級的高度與深度從哪裡量？',caption:'以小學兒童樓梯為例。級高最多 16 cm，級深至少 26 cm，樓梯及平台寬度至少 1.4 m。其他用途應改查第 33 條附表。',svg:frame('33','小學樓梯剖面，階梯水平級深與垂直級高',
 txt(28,34,'小學兒童樓梯｜剖面',ink,18,'start')+
 path('M30 240H112V200H177V160H242V120H307V80H372V40H488V64H390L124 265H30Z',ink,2.4,hatch('33'))+
 path('M28 240H112V200H177V160H242V120H307V80H372V40H490',ink,3)+
 dash('M177 158V89M242 118V89M244 120H295M180 160H295')+dim(177,100,242,100)+dim(282,120,282,160)+
 txt(210,82,'26 cm',accent,17)+txt(302,147,'16 cm',accent,17,'start')+
 pulse(path('M177 160H242V120',accent,6),3.8)+
 '<circle r="6" fill="#fff" stroke="'+accent+'" stroke-width="3"><animateMotion path="M112 200H177V160H242V120H307V80H372V40" dur="5s" repeatCount="indefinite"/></circle>'+
 rect(368,175,202,95,'#fff','#c5ded9',10)+txt(388,204,'水平量級深',ink,17,'start')+txt(388,235,'垂直量級高',ink,17,'start')+path('M491 198h50m-7 -5l7 5 -7 5M514 220v30m-5 -6l5 6 5 -6',accent,2.5))},
 'design/38':{title:'陽臺欄杆的 10 樓分界',caption:'以 H-2 住宅陽臺為例，10 樓起欄杆高度至少 1.20 m。鏤空不可讓直徑 10 cm 的物體穿過，也不得有可攀爬的水平橫條。',svg:frame('38','兩座陽臺欄杆，九樓至少一點一公尺，十樓至少一點二公尺',
 [[9,32,120,'1.10 m'],[10,320,110,'1.20 m']].map(([level,x,y,label])=>'<g transform="translate('+x+' 0)">'+
 txt(90,35,level+' 樓 · 住宅陽臺')+rect(0,230,244,20,hatch('38'),ink)+
 Array.from({length:15},(_,i)=>path('M'+(12+i*11)+' '+y+'V230',ink,2.4)).join('')+
 path('M6 '+y+'H172',ink,6)+dash('M175 '+y+'H227')+dim(204,y,204,230)+
 txt(200,y-16,label,accent,18)+
 '<g opacity=".4">'+rect(9,y,159,230-y,'#99d9cb')+'<animate attributeName="opacity" values=".1;.65;.1" dur="4s" repeatCount="indefinite"/></g>'+
 pulse(path('M11 '+y+'H166',accent,4),level===9?4:3)+
 txt(88,278,'完成地坪',secondary,16)+'</g>').join('')+path('M297 14V285','#bcd4d0',1))},
 'design/59-1':{title:'騎樓內側才開始量緩衝車道',caption:'地下車道出入口鄰接騎樓或人行道時，要從內側界線再向基地內留至少 2 m 深的緩衝車道。車輛未按比例繪製，僅示意坡道銜接。',svg:frame('591','地下停車坡道先接平緩衝，再通往騎樓及道路',
 rect(240,66,132,144,'#ffecdf')+rect(372,66,108,144,'#deefec')+
 path('M24 221L240 178H576V202H243L24 245Z',ink,2,hatch('591'))+
 path('M24 221L240 178H576',ink,3)+
 path('M370 18H480V33H370Z',ink,2,hatch('591'))+
 path('M464 33V178H476V33',ink,2,hatch('591'))+
 dash('M240 75V245M372 35V248M480 32V245')+
 txt(130,95,'地下車道',ink,19)+txt(306,48,'緩衝車道',accent,18)+
 txt(422,91,'騎樓',ink,17)+txt(535,91,'道路',ink,17)+
 dim(240,90,372,90)+txt(306,117,'至少 2 m',accent,18)+
 '<g transform="translate(306 171)"><g>'+motion('-162 20;-99 7;-66 1;-30 0;0 0;0 0;0 0;-30 0;-66 1;-99 7;-162 20',7)+'<g>'+car+'<animateTransform attributeName="transform" type="rotate" values="-11;-11;-6;0;0;0;0;0;-6;-11;-11" dur="7s" repeatCount="indefinite"/></g>'+'</g></g>'+
 pulse(path('M241 177H371',accent,5),4)+
 path('M372 243V255H324',secondary,1.4)+txt(315,261,'騎樓內側界線',secondary,16,'end')+txt(483,278,'道路境界線',secondary,16))}
,
 'design/85':{title:'風管穿牆處如何阻擋火勢？',caption:'示範在區劃牆右側風管內安裝防火閘板。也可設於左側。閘板與貫穿部位的合成構造須有至少 1 小時防火時效，動畫只示意關閉動作。',svg:frame('85','防火區劃牆及穿越風管，閘板轉至垂直位置關閉',
 rect(264,16,51,107,hatch('85'),ink)+rect(264,197,51,82,hatch('85'),ink)+
 path('M264 114H315V128H264ZM264 192H315V205H264Z',accent,1.7,'#f4ad8b')+
 rect(25,129,550,62,'#eaf4f2')+path('M25 125H575M25 195H575',ink,6)+
 path('M25 129H575M25 191H575','#84b3ae',1.6)+
 txt(36,45,'防火區劃牆',ink,18,'start')+path('M146 40H241L282 67',secondary,1.4)+
 rect(341,116,17,89,'#d2e4df',ink,2)+rect(342,126,15,68,'#eaf4f2')+
 txt(392,51,'防火閘板',accent,18,'start')+path('M387 59L350 83V115',accent,1.7)+
 [147,160,173].map(y=>flow('M41 '+y+'H309',accent)).join('')+
 '<g>'+[147,160,173].map(y=>flow('M391 '+y+'H552',secondary)).join('')+'<animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;.23;.4;.82;1" dur="6s" repeatCount="indefinite"/></g>'+
 '<g>'+path('M320 160H380',accent,6)+'<animateTransform attributeName="transform" type="rotate" values="0 350 160;0 350 160;90 350 160;90 350 160;0 350 160" keyTimes="0;.23;.4;.82;1" dur="6s" repeatCount="indefinite"/></g>'+
 '<circle cx="350" cy="160" r="5" fill="white" stroke="'+ink+'" stroke-width="3"/>'+
 txt(106,234,'風管內部',secondary,17)+path('M106 215V195',secondary,1.4)+
 path('M305 201L350 248H375',accent,1.7)+txt(389,242,'合成構造',ink,17,'start')+txt(389,270,'至少 1 小時',accent,19,'start'))},
 'design/4-1':{title:'防水閘板從哪裡量高度？',caption:'本例由基地地面往上量 90 cm。山坡地基地除外，地方另定高度時從其規定。地下層窗戶與其他開口另須檢查距基地地面 90 cm 以下的部分。',svg:frame('41','地面車道入口設防水閘板，以基地地面起算高度',
 txt(28,35,'戶外',ink,18,'start')+txt(399,35,'地下停車坡道',ink,18,'start')+
 path('M24 193H305L579 259V280L303 215H24Z',ink,2,hatch('41'))+
 path('M24 193H305L579 259',ink,3)+
 '<g><path d="M24 192H267V100H24Z" fill="#83cbdc" opacity=".48"><animate attributeName="d" values="M24 192H267V180H24Z;M24 192H267V100H24Z;M24 192H267V100H24Z;M24 192H267V180H24Z" dur="6s" repeatCount="indefinite"/></path>'+
 '<g>'+motion('0 80;0 0;0 0;0 80',6)+path('M24 100H267','#318092',2)+'</g></g>'+txt(108,80,'示意水位','#256170',16)+
 rect(267,67,19,126,'#f4a783',accent,3)+[93,119,145,171].map(y=>path('M269 '+y+'H284',accent,1.6)).join('')+
 path('M254 192H300V185H281M267 185H254V192',accent,3)+
 txt(249,51,'防水閘板',accent,18,'end')+path('M257 46L275 65',accent,1.5)+
 dash('M289 67H364M308 193H368')+dim(345,67,345,193)+
 txt(363,124,'原則至少',ink,17,'start')+txt(363,149,'90 cm',accent,22,'start')+
 pulse(path('M256 67H298',accent,4),3)+
 path('M152 240L192 193',secondary,1.3)+txt(144,258,'基地地面',ink,17))} 
 };
})();
