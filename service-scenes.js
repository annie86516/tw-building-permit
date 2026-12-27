'use strict';
// Schematic building-services sections and elevations. Each illustration is standalone.
const serviceScenes=(()=>{
 const ink='#105650',mid='#33857a',grey='#4c6964',rust='#c64c2d',water='#257998',shade='#d8eeea',fade='#f9e5dc',base='#f5faf8',white='#fff';
 const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
 const box=(x,y,w,h,f=white,s='none',r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'" stroke="'+s+'" stroke-width="1.5" rx="'+r+'"/>';
 const path=(d,c=ink,w=1.7,fill='none',dash='')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round" '+(dash?'stroke-dasharray="'+dash+'"':'')+'/>';
 const text=(x,y,t,size=16,c=ink,a='start')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-weight="600" font-size="'+size+'" text-anchor="'+a+'">'+t+'</text>';
 const ct=(x,y,t,s=16,c=ink)=>text(x,y,t,s,c,'middle');
 const dot=(x,y,r,f=rust,s='none')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+s+'" stroke-width="1.5" fill="'+f+'"/>';
 const g=(klass,s)=>'<g class="sv-'+klass+'">'+s+'</g>';
 const shift=(x,y,s)=>'<g transform="translate('+x+' '+y+')">'+s+'</g>';
 const h=(l,r,y,c=rust)=>path('M'+l+' '+y+'H'+r+'M'+l+' '+(y-6)+'v12M'+r+' '+(y-6)+'v12',c,1.7);
 const v=(t,b,x,c=rust)=>path('M'+x+' '+t+'V'+b+'M'+(x-6)+' '+t+'h12M'+(x-6)+' '+b+'h12',c,1.7);
 const css='<style>'+
 '@keyframes svEmph{0%,100%{opacity:.32}32%,62%{opacity:1}}'+
 '@keyframes svTrace{to{stroke-dashoffset:-48}}'+
 '@keyframes svFloat{0%,100%{transform:translateY(10px)}45%,60%{transform:translateY(0)}}'+
 '@keyframes svShift{0%,40%,100%{transform:translateX(0)}60%,75%{transform:translateX(12px)}}'+
 '.sv-diagram .sv-glow{animation:svEmph 4s ease-in-out infinite}'+
 '.sv-diagram .sv-alt{animation:svEmph 4s -2s ease-in-out infinite}'+
 '.sv-diagram .sv-flow path{animation:svTrace 2.4s linear infinite}'+
 '.sv-diagram .sv-tide{animation:svFloat 5s ease-in-out infinite}'+
 '.sv-diagram .sv-slide{animation:svShift 4.8s ease-in-out infinite}'+
 '@media(prefers-reduced-motion:reduce){.sv-diagram *{animation:none!important}}'+
 '</style>';
 const scene=(title,caption,drawing)=>({title,caption,svg:'<svg xmlns="http://www.w3.org/2000/svg" class="sv-diagram" viewBox="0 0 600 300" role="img" aria-label="'+title+'" font-family="system-ui,Microsoft JhengHei,sans-serif"><title>'+title+'</title>'+css+box(0,0,600,300,base,'none',14)+drawing+'</svg>'});
 const equipmentRoom=scene('配電場所設在地下一層時怎麼防水',
 '原則設於地面或地面以上。確有困難才可設在地下一層，並須設必要防水或擋水設施。若地面層所有開口均高於當地洪水位，可免此項設施要求。這項例外不會放寬到地下二層。圖示僅示意水位與開口關係。',
 text(21,30,'地面開口與洪水位',19)+box(205,50,279,82,white)+box(205,136,279,95,shade)+box(205,232,279,45,'#e9efed')+
 path('M205 130V49H485V277H205V131M205 231H485M205 133H255M322 133H485',ink,4)+
 box(201,71,9,58,white)+path('M17 133H205',ink,4)+
 g('tide',path('M18 106Q39 97 59 106T99 106T139 106T179 106T200 106V122H18Z',water,1.6,'#bfe1ee'))+
 path('M18 101H204',water,1.3,'none','5 4')+text(20,89,'當地洪水位',16,water)+
 box(199,85,11,47,rust)+g('glow',box(194,81,21,51,'none',rust,4))+
 path('M205 87L172 55H113',rust,1.7)+text(25,60,'擋水設施',16,rust)+
 path('M205 69L237 55H264',ink,1.3)+text(271,61,'地面層開口',16)+
 path('M251 133l70 67M252 135h12v11h12v11h12v11h12v11h12v11h12v10',mid,1.5)+
 box(357,153,93,75,'#fff',ink,3)+path('M388 154V228M419 154V228',ink,1.2)+
 repeat(3,i=>box(365+i*31,163,15,8,shade,mid,1)+dot(373+i*31,184,2.5,rust)+path('M'+(366+i*31)+' 211h13m-13 5h13',mid,1.2))+
 text(26,176,'確有困難時',16,grey)+text(26,202,'僅能設於 B1',19,ink)+path('M153 193H193l-8 -5m8 5-8 5',mid,1.8)+
 text(506,97,'地面層',17)+text(506,189,'B1',19)+text(506,261,'B2',18,grey)+
 ct(345,261,'不得設配電場所',17,rust));
 const branch='M124 94V115C124 137 148 137 148 117Q148 107 163 107Q177 107 177 120V143Q177 158 191 158L500 171';
 const sameFloor=scene('同層排水，橫支管留在本戶',
 '全部或部分採同層排水的區域，排水管、排水橫支管與相關給排水衛生設備均需同層敷設，不得貫穿分戶樓板。示意採架高地坪接至旁側管道間，並非指定唯一工法。正式圖面須核對實際管徑、洩水坡度及檢修空間。',
 text(22,30,'同一住戶內的管線路徑',19)+box(26,145,420,42,'#edf2ef')+
 box(26,187,420,21,'#c5d7d4',ink)+repeat(17,i=>path('M'+(30+24*i)+' 205l14 -15','#8faea6',1))+
 path('M26 145H168M186 145H447M447 48V214M556 48V215',ink,2.4)+
 box(451,52,100,160,shade)+ct(501,74,'管道間',16)+
 path('M501 93V232',ink,17)+path('M501 93V232','#cdebf0',12)+
 path('M71 76H176Q169 99 144 99H103Q80 99 71 76Z',ink,2,white)+
 path('M91 76V56H116V65',ink,4)+dot(115,70,2.6,water)+
 path(branch,ink,11)+path(branch,'#d9edf0',7)+g('flow',path(branch+'V231',water,3.3,'none','9 7'))+
 text(207,105,'排水橫支管',17)+path('M270 113L306 162',mid,1.5)+
 text(353,133,'完成地坪',15,grey)+
 path('M40 183V150m-5 6 5 -6 5 6m-10 21 5 6 5 -6',mid,1.4)+
 text(36,234,'分戶樓板',17)+path('M121 228L155 198',ink,1.3)+
 g('glow',path('M335 186V239',rust,3,'none','6 5')+path('M323 197l24 24m-24 0 24 -24',rust,4))+
 text(359,234,'不可穿過樓板',16,rust)+
 box(25,254,532,31,shade,'none',6)+ct(291,275,'下層住戶的空間',16));
 const cone=(cx,r,deg,cls,caption)=>{
  const tip=86,ground=164,ang=deg*Math.PI/180,ar=36,x=+(ar*Math.sin(ang)).toFixed(2),y=+(ar*Math.cos(ang)).toFixed(2);
  return shift(cx,0,ct(0,53,caption,18)+
   g(cls,path('M0 '+tip+'L'+(-r)+' '+ground+'H'+r+'Z','none',0,shade)+
    '<ellipse cx="0" cy="164" rx="'+r+'" ry="17" fill="#c4e5df" stroke="'+mid+'" stroke-width="1.4"/>')+
   path('M'+(-r)+' '+ground+'L0 '+tip+'L'+r+' '+ground,ink,2)+
   path('M0 86V164',ink,2.7)+dot(0,86,3.2,rust)+
   path('M0 122A36 36 0 0 0 '+x+' '+(tip+y),rust,2.8)+
   path('M-23 163V137H-7V163Z',ink,1.4,white)+
   ct(deg===60?36:24,151,deg+'°',16,rust)+
   ct(0,210,'保護角 ≤ '+deg+'°',19,ink));
 };
 const lightning=scene('避雷針保護角從垂直線量起',
 '富蘭克林避雷針的保護範圍是以針尖為頂點的圓錐。保護角是圓錐頂角的一半，從垂直軸量到邊界。危險物品倉庫上限 45°，其他建物上限 60°。圖為同針高、各取上限的示意，採其他受雷部須先依總則編第 4 條取得中央認可。',
 text(22,26,'富蘭克林避雷針 · 同一針高',17)+
 path('M300 44V221','#c5ddd6',1.3)+cone(151,135.1,60,'glow','其他建築物')+cone(451,78,45,'alt','危險物品倉庫')+
 box(30,240,540,39,shade,'none',9)+ct(300,265,'橘色弧線為保護角，等於圓錐頂角的一半',16));
 const sensor=(x,y)=>shift(x,y,box(-16,0,32,6,mid,ink,2)+path('M-12 6H12L8 15H-8Z',ink,1.5,white)+dot(0,11,2.4,rust));
 const fan=(x,y)=>shift(x,y,box(-16,0,32,8,shade,ink,1)+repeat(5,i=>path('M'+(-12+i*6)+' 2v4',ink,1.2)));
 const fanFlow=(x,y,up)=>shift(x,y,g('flow',repeat(3,i=>path('M'+(i*10-10)+' '+(up?30:0)+'v'+(up?-30:30),water,1.9,'none','4 4')))+
  repeat(3,i=>path('M'+(i*10-13)+' '+(up?5:25)+'l3 '+(up?-5:5)+' 3 '+(up?5:-5),water,1.5)));
 const card=(x,y,title,inner)=>shift(x,y,box(0,0,270,105,white,'#c5ddd6',9)+text(12,24,title,16)+path('M17 38H251',ink,2.5)+inner);
 const detector=scene('探測器與排氣口、出風口的距離',
 '四格各為一項要求，示意未按同一比例。探測器要在天花板下方 30 公分範圍內，有排氣口時要位於其周圍 1 公尺內。與天花板出風口應相距至少 1 公尺，牆面出風口至少 3 公尺。各條件要同時滿足，高溫處所另用耐高溫特種探測器。',
 text(22,28,'探測器位置',19)+dot(378,22,5,rust)+text(390,28,'探測器',15)+
 path('M472 22H490',water,3)+text(498,28,'氣流方向',15)+
 card(20,45,'距天花板下方 ≤ 30 cm',path('M28 88H249',mid,1.2,'none','6 5')+v(39,88,44)+
 path('M114 38V54',grey,2)+sensor(114,54)+g('glow',dot(114,65,17,'none',rust))+text(151,74,'安裝範圍',15,grey))+
 card(306,45,'排氣口周圍 ≤ 1 m',fan(56,38)+fanFlow(56,50,true)+sensor(210,38)+h(56,210,88)+ct(140,78,'靠近排氣',15,rust))+
 card(20,165,'天花板出風口 ≥ 1 m',fan(56,38)+fanFlow(56,50,false)+sensor(210,38)+h(56,210,88)+ct(140,78,'避開送風',15,rust))+
 card(306,165,'牆面出風口 ≥ 3 m',path('M19 39V92',ink,3)+box(19,49,9,26,shade,ink)+
 g('flow',path('M31 54H79M31 62H79M31 70H79',water,2,'none','4 4'))+
 path('M74 57l5 5-5 5',water,2)+sensor(226,38)+h(28,226,88)+ct(151,76,'避開側吹',15,rust)));
 const lift=scene('昇降機上方及機坑分開量',
 '以設計速度 75 公尺／分鐘為例，落在超過 60 至 90 公尺／分鐘以下一級，頂部安全距離至少 1.6 公尺、機坑至少 1.8 公尺。機廂停最高層並平層，從機廂上樑量到機道頂部天花板下，無上樑時從機廂上天花板量。坑深則從最下層出入口地板面量至機道地板面。其他速度另查第 111 條全表。',
 text(22,27,'機道剖面',18)+text(300,27,'例　設計速度 75 m／分',17)+
 box(63,43,157,222,white,ink)+box(60,36,163,8,ink)+box(60,265,163,8,ink)+
 path('M31 161H63M220 161H268M31 215H63M220 215H268',ink,4)+
 path('M75 46V261M207 46V261',mid,2)+
 box(89,95,104,66,shade,ink,3)+box(82,89,118,7,ink)+
 box(108,103,66,57,white,mid,2)+path('M141 104V159',mid,1.4)+
 path('M79 177l12 -6 12 6m75 0 12 -6 12 6M79 186l12 -6 12 6m75 0 12 -6 12 6',mid,1.5)+
 box(98,254,18,10,mid)+box(168,254,18,10,mid)+
 g('glow',box(88,45,106,43,fade)+path('M141 49V85m-4 -5 4 5 4 -5m-8 -26 4 -5 4 5',rust,2.4))+
 g('alt',box(88,216,106,36,fade)+path('M141 220V261m-4 -5 4 5 4 -5m-8 -31 4 -5 4 5',rust,2.4))+
 path('M199 44H274M199 89H274M205 215H274M221 265H274',grey,1.2,'none','4 4')+
 v(44,89,260)+v(215,265,260)+text(289,61,'頂部安全距離',17)+text(289,87,'至少 1.6 m',20,rust)+
 text(289,114,'上樑至機道天花板下',15,grey)+text(289,162,'最高層平層位置',15,grey)+
 text(289,210,'最下層出入口地板面',15,grey)+text(289,239,'機坑深度',17)+text(289,265,'至少 1.8 m',20,rust));
 const plate=scene('昇降階梯防夾保護板的位置',
 '從扶手上端外側水平量至天花板、樑或相鄰昇降階梯等。距離小於 50 公分時，須在該構造或設備底部設防夾保護板。板厚至少 6 公釐，角隅不得尖銳，下緣延伸至扶手上端以下 20 公分，碰撞時能滑動。圖中的 40 公分是案例，滑動方向與行程為示意。',
 text(21,29,'橫向剖面 · 例示淨距 40 cm',18)+
 box(344,43,226,38,'#c8dbd6',ink,1)+repeat(10,i=>path('M'+(348+i*21)+' 77l15 -29','#99b9b1',1.1))+
 box(396,49,123,25,base,'none',4)+ct(458,67,'樑或設備底部',15)+
 box(186,170,21,101,shade,mid,2)+box(169,151,55,23,ink,ink,11)+box(180,162,33,12,shade,'none',5)+
 path('M106 270H229V281H106',ink,1.7,shade)+
 text(25,145,'扶手上端外側',16)+path('M137 141L166 151H224',mid,1.4)+dot(224,151,3.4,rust)+
 path('M224 105V151M344 83V117',grey,1.2,'none','5 4')+h(224,344,111)+ct(284,102,'40 cm',17,rust)+
 path('M225 151H355M270 211H355',grey,1.3,'none','6 5')+v(151,211,277)+ct(272,235,'20 cm',17,rust)+
 box(338,81,42,10,ink,'none',2)+g('slide',box(347,91,10,120,fade,rust,4)+path('M352 103V196',rust,2.3))+
 path('M359 145H397',rust,1.3)+text(403,149,'防夾保護板',17,rust)+text(403,176,'厚度 ≥ 6 mm',16)+text(403,202,'角隅圓滑',16)+
 path('M340 244H380m-6 -5 6 5-6 5M346 239l-6 5 6 5',rust,2.1)+text(402,249,'碰撞時能滑動',16));
 return {'equipment/1-1':equipmentRoom,'equipment/29-1':sameFloor,'equipment/21':lightning,'equipment/70':detector,'equipment/111':lift,'equipment/125-1':plate};
})();

