// Architectural axonometric drawing. Dimensions are illustrative.
function elevation(){
 let buffer='',seed=81;
 const rand=()=> (seed=seed*16807%2147483647)/2147483647;
 const point=([x,y,z=0])=>[147+x+y,179+x*.262-y*.48-z].map(v=>v.toFixed(1)).join(',');
 function shape(vertices,color='none',line='#a5e0d9',w=.85,extra=''){
   buffer+='<'+(color==='none'?'polyline':'polygon')+' points="'+vertices.map(point).join(' ')+'" fill="'+color+'" stroke="'+line+'" stroke-width="'+w+'" '+extra+'/>';
 }
 const seg=(a,b,c='#91d2cd',w=.65,e='')=>shape([a,b],'none',c,w,e);
 const front=(x,y,z,w,h,c,side=false,stroke='#b3ebe1',weight=.75)=>{
    let a=side?x:x+w,b=side?y+w:y;
    shape([[x,y,z],[a,b,z],[a,b,z+h],[x,y,z+h]],c,stroke,weight);
 };
 const slab=(x,y,z,w,d,h,top='#32676a',f='#1e545b',s='#12424c')=>{
   front(x,y,z,w,h,f);front(x+w,y,z,d,h,s,true);
   shape([[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]],top);
 };
 const dot=(x,y,r,col)=>buffer+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'"/>';
 const dash='stroke-dasharray="5 4"';
 function tree(x,y,h){
   const [u,v]=point([x,y]).split(',').map(Number);
   buffer+='<g transform="translate('+u+' '+v+')" stroke="#91dcd0" fill="none" stroke-width=".56">';
   buffer+='<ellipse rx="'+h*.27+'" ry="'+h*.065+'" opacity=".55"/><path d="M0 0 L-1 -'+h*.77+' M1 0 L1 -'+h*.38+'"/>';
   for(let j=0;j<13;j++){
     let s=j%2?1:-1,dx=s*rand()*h*.235,dy=-(.38+rand()*.46)*h;
     buffer+='<path d="M0 '+(dy+h*.19)+' Q'+dx*.8+' '+(dy+h*.10)+' '+dx+' '+dy+'" />';
   }
   for(let j=0;j<14;j++){
     let angle=j*2.4,r=h*(.04+rand()*.16),cx=Math.cos(angle)*r,cy=-h*.675+Math.sin(angle)*r*1.06;
     let d='';for(let k=0;k<24;k++){let a=k*Math.PI/12,p=h*(.09+rand()*.063);d+=(k?'L':'M')+(cx+p*Math.cos(a))+' '+(cy+p*Math.sin(a))}
     buffer+='<path d="'+d+'Z" fill="#154c51" fill-opacity=".43" stroke-width=".52"/>';
   }
   for(let j=0;j<120;j++){let a=rand()*6.28,r=rand()*.31*h;dot(Math.cos(a)*r,Math.sin(a)*r*1.1-h*.68,.49,'#91dcd0')}
   buffer+='</g>';
 }
 buffer='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 620 254" preserveAspectRatio="xMidYMid meet"><g stroke-linejoin="round">';
 // Ground contours, setbacks, and construction lines.
 for(let x of [-47,-18,0,80,145,217,245,275])seg([x,-105],[x,252],'#72b5b1',.45,dash);
 for(let y of [-32,-16,0,115,140])seg([-105,y],[398,y],'#86c7be',.55);
 for(let z of [0,38,76,114]){seg([-62,0,z],[282,0,z],'#89bbb7',.48,dash);seg([217,-27,z],[217,196,z],'#80c2b9',.52,dash)}
 for(let [x,y] of [[0,0],[217,0],[217,115],[0,115],[-30,0],[253,115]])seg([x,y,-22],[x,y,182],'#82c8bd',.5);
 tree(-30,113,62);tree(247,142,71);
 slab(-23,-12,-3,266,151,3,'#194f55');
 for(let k=0;k<5;k++)slab(13,-16+k*3,k*1.3,52,10,1.3);
 const glass=(x,y,z,w,h,n,side=false)=>{
   front(x,y,z,w,h,'#0c343f',side);
   for(let i=0;i<n;i++){
     let l=w/n,ox=side?x:x+i*l,oy=side?y+i*l:y;
     front(ox+(side?0:1),oy+(side?1:0),z+1,l-2,h-2,i%3===1?'#1d5058':'#16464e',side,'#a4e0d8',.53);
     if(i%3===0)for(let j=0;j<3;j++)seg([ox+(side?0:3+j*2),oy+(side?3+j*2:0),z+5],[ox+(side?0:10+j*2),oy+(side?10+j*2:0),z+17],'#69a39e',.48);
   }
 };
 const railing=(x,y,z,w,side=false)=>{
    for(let t=0;t<2;t++)seg([x,y,z+11+t*2],[x+(side?0:w),y+(side?w:0),z+11+t*2],'#bef3e9',.75);
    for(let k=0;k<=w;k+=4){let a=side?x:x+k,b=side?y+k:y;seg([a,b,z],[a,b,z+11],'#a6ded7',.51)}
 };
 for(let f=0;f<3;f++){
   let z=f*38;
   slab(3,8,z,207,97,36,'#2c6166','#20525b','#154149');
   glass(7,8,z+2,57,33,4);
   glass(83,8,z+2,123,33,9);
   glass(210,12,z+2,44,33,3,true);
   glass(210,69,z+5,29,28,3,true);
   for(let pos of [4,63,116,155,203])slab(pos,2,z,4,7,36);
   if(f>0){slab(-5,-6,z,222,122,3.6);glass(7,8,z+4,50,30,4);glass(87,8,z+4,118,30,9);glass(210,12,z+4,41,30,3,true);railing(82,-6,z+3.6,135);railing(217,-6,z+3.6,55,true)}
   else {slab(-4,0,0,6,16,38);slab(211,0,0,6,112,38);glass(217,7,3,90,32,6,true)}
   if(f===2)slab(-5,-6,z,6,120,38);
 }
 slab(59,-6,0,27,22,120,'#386c6a','#397170','#1d5358');
 for(let a=61;a<86;a+=2.6)seg([a,-6,0],[a,-6,120],'#c9eee4',.55);
 slab(205,54,0,11,58,115,'#2a585a','#204e53','#236069');
 for(let a=56;a<112;a+=3)seg([216,a,0],[216,a,115],'#a0d5ce',.5);
 for(let b of [15,53,91])front(216,65,b,33,6,'#133e47',true);
 slab(-5,-6,114,222,122,5.4,'#30666a','#417977','#29585e');
 for(let j=2;j<114;j+=9)seg([0,j,119.5],[214,j,119.5],'#7bb6b0',.42);
 slab(17,46,119.5,69,49,15);glass(21,46,120,47,12,6);slab(13,43,134,78,55,2);
 for(let i=0;i<=8;i++)seg([119+i*9,18,120],[119+i*9,98,120],'#9bd5cb',.6);
 slab(-5,114,119.5,222,2,4);slab(-5,-6,119.5,2,120,4);slab(215,-6,119.5,2,122,4);slab(-5,-6,119.5,222,2,4);
 for(let i=0;i<9;i++)seg([60+i*14,-11,0],[60+i*14,0,0]);
 tree(-14,19,78);tree(-45,0,53);tree(263,61,91);tree(300,69,56);
 // Dimension ticks.
 for(let [x,y,h] of [[-55,0,116],[263,120,120]]){
    seg([x,y,0],[x,y,h],'#a6dbd0',.65);
    for(let z of [0,38,76,114]){
      seg([x-8,y,z],[x+8,y,z]);seg([x-2.5,y,z-3],[x+2.5,y,z+3],'#caf9e9',1.1);
    }
 }
 seg([0,-29,0],[217,-29,0]);
 for(let i of [0,62,118,155,217]){seg([i,-35,0],[i,-16,0]);seg([i-2,-29,-3],[i+2,-29,3],'#cbf3e5',1)}
 return buffer+'</g></svg>';
}
