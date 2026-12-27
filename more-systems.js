'use strict';
// 動作呈現原理，尺寸與位移均為示意。所有時間軸由閱讀器控制暫停、重播。
const moreSystems=(()=>{
 const ink='#174e53',deep='#0d6861',mint='#d2ece3',water='#23739e',sky='#d8eaf4',
       rust='#b6441f',sand='#fae6d2',grey='#657e80',slate='#cbdadc',white='#fff';
 const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const path=(d,c=ink,w=2,f='none',dash='')=>'<path d="'+d+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="'+(dash||'none')+'"/>';
 const rect=(x,y,w,h,f=white,c='none',r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'" stroke="'+c+'" stroke-width="2" rx="'+r+'"/>';
 const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
 const label=(x,y,s,c=ink,size=19)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-weight="650" font-size="'+size+'" fill="'+c+'">'+s+'</text>';
 const at=(x,y,body)=>'<g transform="translate('+x+' '+y+')">'+body+'</g>';
 const timing=(v,t,d)=>' values="'+v+'" keyTimes="'+t+'" dur="'+d+'s" repeatCount="indefinite"';
 const offset=(body,seconds)=>body.replace(/<animate(Transform)? /g,'<animate$1 begin="-'+seconds+'s" ');
 const motion=(body,v,t,d=6,type='translate')=>'<g>'+body+'<animateTransform attributeName="transform" type="'+type+'"'+timing(v,t,d)+'/></g>';
 const fade=(body,v,t,d=6)=>'<g opacity="'+v.split(';')[0]+'">'+body+'<animate attributeName="opacity"'+timing(v,t,d)+'/></g>';
 const flow=(d,c=water,w=4,speed=1.2)=>path(d,c,w,'none','10 10').replace('/>','><animate attributeName="stroke-dashoffset" from="40" to="0" dur="'+speed+'s" repeatCount="indefinite"/></path>');
 const arrow=(x,y,dir=0,c=rust,length=45)=>at(x,y,'<g transform="rotate('+dir+')">'+path('M0 0H'+length+'m-10 -7l10 7 -10 7',c,4)+'</g>');
 const down=(x,y,h=40)=>arrow(x,y,90,rust,h);
 const scene=(title,caption,body)=>({title,caption,svg:'<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+title+'" viewBox="0 0 640 294" font-family="system-ui, Microsoft JhengHei, sans-serif"><title>'+title+'</title><desc>'+caption+'</desc>'+rect(0,0,640,294,'#f6faf9','none',12)+body+'</svg>'});
 const split=path('M320 22V251','#cddfde',2);
 const slab=rect(0,0,248,120,mint,deep,3)+series(3,i=>path('M0 '+(i+1)*30+'h248','#97c9be',1))+series(7,i=>path('M'+(i+1)*31+' 0v120','#97c9be',1));
 const floor=scene('同一塊辦公室樓板，分兩次試算',
  '先把每平方公尺 300 公斤均勻鋪在樓板上試算，再改用 1 公噸集中在 80 × 80 公分的區域試算。比較兩次產生的應力，按較大者設計，兩種載重不相加。',
  split+label(160,37,'均勻分布')+label(480,37,'集中在局部')+
  at(36,76,slab+fade(series(32,i=>dot(15.5+i%8*31,15+Math.floor(i/8)*30,6,deep)),'1;1;.3;.3;1','0;.31;.44;.85;1'))+
  at(356,76,slab+motion(rect(0,30,61,60,sand,rust,3)+series(9,i=>dot(11+i%3*19,41+Math.floor(i/3)*19,5,rust)),'31 0;31 0;124 0;124 0;31 0','0;.2;.48;.72;1',7))+
  label(160,232,'每平方公尺 300 公斤',deep)+label(480,232,'1 公噸／80 × 80 公分',rust)+
  label(320,273,'分開計算，取應力較大的結果',ink,18));
 const footing=path('M-19 54H19V164H77V199H-77V164H-19Z',ink,3,slate)+path('M-61 183H61M-8 63V173M8 63V173',grey,2);
 const soil=rect(-132,200,264,31,'#eddfce')+series(13,i=>path('M'+(-124+i*20)+' 222l14 -15','#c9b595',1.5))+path('M-132 200H132',ink,3);
 const stability=scene('基腳會滑走，還是朝一側翻起？',
  '從側面推柱子，基腳可能沿地面滑動，也可能繞一側邊緣轉動。兩種穩定性都要檢核，安全係數依基礎構造設計規範。圖中放大了位移。',
  split+at(153,0,soil+path('M-77 163V199H77V163',grey,2,'none','5 5')+
   motion(footing+arrow(-103,82,0,rust,74),'0 0;0 0;39 0;39 0;0 0','0;.12;.4;.77;1'))+
  at(477,0,soil+path('M-77 163V199H77V163',grey,2,'none','5 5')+
   motion(footing+arrow(-103,82,0,rust,74),'0 77 199;0 77 199;12 77 199;12 77 199;0 77 199','0;.12;.4;.77;1',6,'rotate')+dot(77,199,7,rust))+
  label(158,33,'水平力 →',rust)+label(480,33,'水平力 →',rust)+label(160,267,'滑動 · 整體平移')+label(480,267,'傾覆 · 繞邊緣轉動'));
 const pile=scene('土層下沉，為什麼會往下拖樁？',
  '當周圍土層比樁身沉得更多，樁側可能受到向下的摩擦力，稱為負摩擦力。設計時要檢討這股額外作用，並分別核對地層支承能力與樁材強度。',
  rect(32,226,333,48,'#d8c8ae')+
  motion(rect(32,76,333,152,'#f2e3ce')+series(4,i=>path('M32 '+(95+32*i)+'q35 -9 69 0t68 0t68 0t68 0t60 0','#cbb695',2)),'0 0;0 0;0 28;0 28;0 0','0;.1;.58;.8;1',7)+
  rect(32,228,333,46,'#d8c8ae')+series(12,i=>path('M'+(36+i*27)+' 260l18 -15','#ad9b7d',2))+path('M32 76H365',grey,2,'none','6 5')+
  rect(175,46,47,221,slate,ink)+rect(119,33,159,27,mint,ink,3)+rect(182,9,33,24,slate,ink)+
  motion(down(152,99,57)+down(245,99,57),'0 0;0 0;0 28;0 28;0 0','0;.1;.58;.8;1',7)+
  path('M365 76H394L425 49H462M265 144H430M222 212H412L442 232H466',grey,2)+
  label(529,55,'原地面')+label(527,134,'負摩擦力',rust,21)+label(527,164,'沿樁側往下拖',rust,18)+label(528,238,'樁身')+label(94,202,'土層下沉',ink,16));
 const bricks=series(6,j=>fade(at(86,211-j*27,series(j%2?6:5,i=>{
  const w=j%2&&(i===0||i===5)?30:60,x=j%2?Math.max(0,i*60-30):i*60;
  return rect(x,0,w-2,25,(i+j)%2?'#c7754e':'#dd9168','none',2);
 })),'0;0;1;1;0',[0,.04+j*.078,.1+j*.078,.92,1].join(';'),8));
 const masonry=scene('加強磚造先砌牆，再澆柱與過梁',
  '先完成磚結構牆，再澆置兩側鋼筋混凝土加強柱與上方過梁。下方還要有鋼筋混凝土過梁或基礎。這個施工順序適用於加強磚造。',
  offset(rect(33,237,404,28,slate,ink,2)+path('M55 237V45H417V237M85 237V76H387V237',grey,1.7,'none','6 6')+
  bricks+fade(rect(54,74,30,162,slate,ink)+rect(387,74,30,162,slate,ink)+rect(54,44,363,30,slate,ink),'0;0;1;1;0','0;.57;.7;.92;1',8)+
  label(235,259,'基礎',ink,17)+label(529,86,'① 先砌磚牆',rust,20)+label(529,155,'② 再澆置',deep,20)+label(529,185,'加強柱與過梁',deep,19)+
  fade(path('M455 103H605',rust,4),'1;1;0;0;1','0;.5;.6;.95;1',8)+fade(path('M455 201H605',deep,4),'0;0;1;1;0','0;.5;.6;.95;1',8),5.8));
 const roof='M41 119L162 66L283 119H41Z';
 const rainPath='M283 125V201Q283 220 302 220H594';
 const drainPath='M121 175V243Q121 261 139 261H594';
 const plumbing=scene('雨水和生活雜排水要走不同的管',
  '沿兩條管線追到出口。沖洗式廁所排水、生活雜排水都不能與雨水管共用。住宅或集合住宅的住戶若有陽臺，每戶至少一處陽臺要設生活雜排水管並標示。',
  path(roof,ink,3,mint)+path('M63 120V236H254V120M63 236H100M140 236H254',ink,3)+
  rect(99,230,43,10,'#f6faf9')+path('M91 158H151Q151 176 123 176Q91 176 91 158Z',ink,2,white)+path('M104 157V139H122V145',grey,4)+
  series(6,i=>motion(path('M'+(76+37*i)+' 16l-6 13',water,3),'0 0;-11 28;0 0','0;.98;1',.8+i%3*.17))+
  path('M177 66L278 111',water,4)+rect(269,115,28,11,sky,water,2)+
  path(rainPath,'#b7d7e8',12)+flow(rainPath)+path(drainPath,'#addacf',12)+flow(drainPath,deep)+
  path('M590 213l10 7 -10 7',water,3)+path('M590 254l10 7 -10 7',deep,3)+
  label(197,164,'洗面盆',ink,17)+label(436,65,'從屋頂追到雨水管',water)+label(436,105,'從水盆追到雜排水管',deep)+
  label(448,203,'雨水',water)+label(448,249,'生活雜排水',deep));
 const head=path('M-13 0H13M-9 0L0 14L9 0M0 14v6m-13 0h26',ink,3);
 const spray=series(5,i=>flow('M0 25Q'+(i-2)*25+' 39 '+(i-2)*40+' 83',water,3,.82));
 const sprinkler=(dry)=>{
  const pipe='M-115 69H0V119';
  return path(pipe,ink,23)+path(pipe,dry?'#ebf1f1':'#98cce2',17)+
   (dry?fade(flow(pipe,grey,3), '1;1;0;0;1','0;.45;.54;.94;1',7)+
    path(pipe,'#98cce2',17,'none','165 165').replace('/>',' stroke-dashoffset="165"><animate attributeName="stroke-dashoffset" values="165;165;0;0;165" keyTimes="0;.34;.59;.94;1" dur="7s" repeatCount="indefinite"/></path>'):'')+
   at(0,119,head+(dry?fade(flow('M-4 26l-32 40M4 26l32 40',grey,3), '0;0;1;1;0;0','0;.23;.27;.51;.59;1',7):'')+
    fade(spray,'0;0;1;1;0',dry?'0;.59;.62;.93;1':'0;.23;.26;.93;1',7))+
   label(0,32,dry?'密閉乾式':'密閉濕式')+label(75,82,dry?'原有高壓空氣':'原有高壓水',dry?grey:water,17)+
   label(0,252,dry?'先排氣，再撒水':'作用時立即撒水',deep);
 };
 const sprinklers=scene('撒水頭動作時，管內原來裝什麼？',
  '濕式管內平時充滿高壓水。乾式先排出高壓空氣，接著才撒水。另有開放式，由火警感應器啟動控制閥供水。圖中時間只表示先後。',
  split+at(160,6,sprinkler(false))+at(480,6,sprinkler(true)));
 const damper=scene('風管穿牆處的閘板何時關閉？',
  '圖示為風管穿過具一小時防火時效的分間牆。溫度比正常運轉的最高溫再高 28°C 時，閘板須自動嚴密關閉。火警中要保持關閉，風管即使受損也要封住開口。',
  rect(291,15,58,76,slate,grey)+rect(291,199,58,79,slate,grey)+
  rect(28,91,584,108,white)+path('M28 91H612M28 199H612',ink,5)+
  fade(series(2,i=>flow('M38 '+(118+i*54)+'H600',deep,4)),'1;1;0;0;1','0;.33;.49;.95;1',8)+
  fade(series(2,i=>flow('M38 '+(118+i*54)+'H286',rust,4)),'0;0;1;1;0','0;.33;.49;.95;1',8)+
  motion(path('M268 145H372',rust,8),'0 320 145;0 320 145;90 320 145;90 320 145;0 320 145','0;.34;.5;.96;1',8,'rotate')+
  dot(320,145,8,ink)+dot(320,145,3,white)+label(152,49,'正常最高溫 ＋ 28°C',rust,18)+
  path('M178 61L222 91',grey,2)+dot(222,92,7,rust)+label(486,49,'分間牆',ink)+path('M358 43H427',grey,2)+
  label(158,247,'氣流方向 →',deep)+label(487,247,'感溫後封住開口',rust)+
  fade(path('M461 133l23 24m0 -24 -23 24',rust,5),'0;0;1;1;0','0;.43;.52;.95;1',8));
 const grease=scene('廚房濾脂網的角度與高度從哪裡量？',
  '濾脂網須用不燃材料，固定後仍要方便拆洗。從水平線量至少 45°，從燃燒設備頂面到網片下緣至少 120 公分。油脂沿斜網流進瀝油槽及金屬容器。',
  path('M70 157V129L191 28H316V7M381 7V28H422L487 129V157',ink,4)+
  path('M101 147H392',grey,2,'none','6 6')+path('M158 147L263 42',deep,11)+
  series(10,i=>path('M'+(159+i*10)+' '+(140-i*10)+'l6 6',white,1.8))+
  path('M124 147v12h48v-12M148 159v9',ink,3)+rect(128,168,40,28,slate,grey,4)+
  motion(dot(0,0,5,rust),'269 50;170 148;148 154;148 183;148 183','0;.68;.78;.9;1',3.4)+
  path('M211 147A53 53 0 0 0 195.48 109.52',rust,2)+label(259,134,'≥ 45°',rust,20)+
  rect(104,253,323,29,slate,ink,3)+path('M140 250H210M308 250H378',ink,5)+
  path('M158 147H515M427 253H515',grey,1.7,'none','5 6')+path('M510 147V253M501 147h18M501 253h18',rust,2.5)+
  label(570,195,'至少',rust,18)+label(570,220,'120 公分',rust,18)+label(347,91,'不燃濾脂網',deep)+
  path('M290 86H231',deep,1.6)+label(258,190,'金屬容器',ink,17)+path('M173 183H214',grey,2)+label(265,275,'燃燒設備頂面',ink,17));
 const door=(rear)=>{
  const t=rear?'0;.12;.28;.43;.58;1':'0;.6;.72;.83;.96;1';
  return rect(237,-7,166,14,'#f6faf9')+
   [-1,1].map(dir=>motion(rect(dir===-1?239:320,-6,81,12,mint,deep,2),
    '0 0;0 0;'+dir*78+' 0;'+dir*78+' 0;0 0;0 0',t,9)).join('')+
   fade(arrow(320,rear?-33:34,rear?90:-90,deep,60),'0;0;1;1;0;0',t,9);
 };
 const lift=scene('同一層有前後兩個電梯門，可以一起開嗎？',
  '俯視這部電梯。先開後門，關好後才開前門。同一樓層最多設兩處出入口，兩處不得同時開啟。前後的開啟順序僅為示意。',
  rect(176,67,288,160,white,ink,5)+rect(181,72,278,150,'#e7f1ef')+
  at(0,67,door(true))+at(0,227,door(false))+
  label(320,153,'電梯車廂')+label(225,38,'後門')+label(225,270,'前門')+
  label(83,139,'同一樓層',grey,17)+label(83,166,'平面圖',ink,20)+
  label(550,139,'兩門',ink,19)+label(550,166,'不能同開',rust,20)+
  path('M132 145H167M474 145H502',grey,2));
 const tread=series(8,i=>rect(76,25+i*33,188,31,'#deebe8',grey,2)+
  series(14,k=>path('M'+(88+k*12)+' '+(28+i*33)+'v24','#9cb5b1',1.3)));
 const stairs=scene('電扶梯運轉時，哪裡可能夾住鞋子？',
  '看踏階兩側和出入口的活動接縫。設計要避免夾住人或物，也要避開障礙物。額定速度、坡度和揚程高度另查 CNS 12651。圖中以鞋子示範夾點位置。',
  rect(49,21,242,250,slate,ink,8)+motion(tread,'0 0;0 -33','0;1',1.6)+
  rect(72,272,196,22,'#f6faf9')+rect(74,0,192,22,'#f6faf9')+
  rect(74,16,192,29,slate,ink,2)+series(16,i=>path('M'+(81+i*12)+' 41v14',rust,3))+
  path('M74 56V267M266 56V267',rust,4)+
  offset(fade(motion([0,44].map(x=>at(141+x,199,path('M-12 5Q-18 -26 -8 -38Q3 -47 12 -35Q19 -25 11 -7L11 12Q0 20 -11 12Z',ink,2,deep)+path('M-8 -23h17M-8 -16h17',white,2))).join(''),
    '0 0;0 -87','0;1',4.22),'0;1;1;0','0;.1;.9;1',4.22),1.6)+
  path('M262 54H360M268 146H360',grey,2)+dot(262,54,5,rust)+dot(268,146,5,rust)+
  label(478,60,'出入口的接縫',rust,20)+label(478,152,'踏階與側板之間',rust,20)+
  arrow(334,249,-90,deep,48)+label(470,230,'踏階移動方向',deep,18));
 return {
  'structure/20':floor,'structure/86':stability,'structure/90':pile,'structure/165':masonry,
  'equipment/29':plumbing,'equipment/54':sprinklers,'equipment/94':damper,
  'equipment/107':grease,'equipment/117':lift,'equipment/121':stairs
 };
})();

