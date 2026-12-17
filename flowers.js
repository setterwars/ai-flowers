const art=document.querySelector('#art');
const flowers=[
 [306,72,69,'Je t’aime','fr','#efa7b8','#862942',-9],
 [151,130,84,'I love you','en','#e54841','#fff6df',-18],
 [454,127,87,'Ti amo','it','#f9c758','#803d21',16],
 [535,250,70,'Te amo','es','#df393d','#fff8e2',18],
 [97,274,74,'Seni seviyorum','tr','#ffcb63','#793420',-19],
 [438,309,73,'Я тебя люблю','ru','#f39eaa','#822238',15],
 [297,236,108,'Мин сине яратам','tt','#c4243c','#fff4da',-6]
];
art.setAttribute('aria-label',flowers.map(f=>f[3]).join(', '));
const group=(transform,s)=>`<g transform="${transform}">${s}</g>`;
const path=(d,fill,stroke='none',w=1)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"/>`;
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
function blossom([x,y,r,phrase,lang,base,ink,angle],i){
 const n=[9,10,11,8,10,9,12][i];
 const petals=repeat(n,j=>group('rotate('+360*j/n+') scale('+(10/n)+' '+(1+.033*Math.sin(j*23))+')',
 path('M0 0 Q-57 -92 -8 -98 C46 -109 42 -56 0 0',base)+
 path('M-7 -91 Q-16 -84 -14 -77 M-2 -94 L-5 -85 M5 -91 L5 -87','none','#fff9da44',2)));
 const text=[0,1].map(k=>{
 const id='curve'+i+k;
 const d=k?'M-60 0A60 60 0 0 0 60 0':'M-46 0A46 46 0 0 1 46 0';
 return `<path id="${id}" fill="none" d="${d}"/><text lang="${lang}" fill="${ink}" font-family="Poem,Georgia" font-size="${phrase.length>12?21:26}" text-anchor="middle"><textPath href="#${id}" startOffset="50%">${phrase}</textPath></text>`;
 }).join('');
 const core=repeat(23,j=>group('rotate('+j*360/23+')',path('M0 -14 L0 -31','none','#762322',1.8)+dot(0,-31-j%3,2,'#79201e')))+dot(0,0,24,'#842523')+dot(0,0,21,'#ffb83d')+
 repeat(36,j=>group('rotate('+j*137.5+')',dot(0,3*Math.sqrt(j),1.65,j%3?'#ac5121':'#fff1a4')));
 return group(`translate(${x} ${y}) rotate(${angle}) scale(${r/100})`,`<g class="grow flower" role="button" tabindex="0" aria-label="${phrase}" data-index="${i}" style="animation-delay:${.15+i*.225}s"><circle r="75" fill="${base}"/>${petals+text+core+dot(53,0,3,ink)+dot(-53,0,3,ink)}</g>`);
}
function leaf(x,y,a,s,c){
 return group(`translate(${x} ${y}) rotate(${a}) scale(${s})`,
 path('M0 0 Q-48 -39 7 -111 Q44 -26 0 0',c)+
 path('M0 0 Q-6 -43 6 -99 M-1 -27 L-15 -51 M-1 -42 L14 -67 M1 -59 L-7 -77','none','#fff3c780',1.6));
}
const stems=flowers.map(([x,y],i)=>path(`M${x} ${y} Q${(x+320)/2} 318 320 431 L${320+(320-x)*.21} ${503+i%3*10}`,'none',['#44613d','#6d803e','#879347'][i%3],6)).join('');
const foliage=[[310,424,-58,1.35],[294,405,-35,1.22],[241,380,-73,1],[336,419,54,1.48],[366,395,76,1.07],[471,327,68,1],[493,233,54,1.26],[429,140,-27,1.3],[230,161,-8,1.31],[140,233,-57,1.3],[189,323,16,.91],[368,364,-2,.96],[196,369,-46,.78],[281,410,-82,.91],[369,409,89,.78]].map((v,i)=>leaf(...v,['#446646','#829548','#56774a'][i%3])).join('');
function sprig(x,y,a,s){
 return group(`translate(${x} ${y}) rotate(${a}) scale(${s})`,path('M0 0 Q-14 -70 0 -134','none','#698041',3)+repeat(7,j=>group(`translate(-5 ${-38-j*14}) rotate(${j===6?8:j%2?48:-47})`,path('M0 0L0 -29','none','#698041',2)+repeat(5,k=>group('translate(0 -29) rotate('+72*k+')',dot(0,6,5,'#fffdf3')+dot(0,0,3,'#f5ae35'))))));
}
const ribbon=group('translate(320 429)',path('M0 0C-51 8 -34 75 -139 47L-119 69L-132 83C-25 98 -35 29 0 9C51 32 12 93 141 70L118 54L129 39C28 76 63 -1 0 0','#cc2135')+
[-1,1].map(k=>group('scale('+k+' 1) rotate('+(k*6)+')',path('M0 1C39 -54 115 -68 104 -23C99 8 71 15 0 6','#ed3d42')+path('M6 3 Q110 6 95 -32 Q82 -50 6 3','#a41931')+path('M11 -4 Q53 -42 84 -43','none','#ff8980',3))).join('')+path('M-14 -8Q-4 -18 13 -10L16 10Q1 20 -14 11Z','#ee4148','#b42032',2));
const ornaments=[[55,74,1],[583,51,.85],[171,444,.7],[510,437,.75],[379,29,.46],[585,343,.42],[59,368,.53],[202,32,.55]].map(([x,y,s],i)=>group(`translate(${x} ${y}) scale(${s}) rotate(${i%2?17:-17})`,i<4?path('M0 15 C-41 -17 -7 -25 0 -8 C14 -29 34 -10 0 15','#e74847'):path('M0 -22Q2 -1 15 0Q2 1 0 22Q-2 1 -15 0Q-2 -1 0 -22','#d99633'))).join('');
function draw(){
 art.innerHTML=ornaments+'<g class="grow" style="transform-origin:320px 429px">'+stems+foliage+sprig(148,209,-40,1.10)+sprig(460,197,36,1.05)+sprig(257,390,-52,.88)+sprig(455,368,62,.87)+'</g>'+flowers.map(blossom).join('')+ribbon;
}
const languages=['французском','английском','итальянском','испанском','турецком','русском','татарском'];
let active=-1;
function selectFlower(index){
 active=index===active?-1:index;
 const heading=document.querySelector('h1');
 heading.textContent=flowers[active]?.[3]??'Я тебя люблю';
 heading.lang=flowers[active]?.[4]??'ru';
 document.querySelector('.caption').textContent=active<0?'На семи языках':'На '+languages[active];
 heading.style.transform='';
 const scale=Math.min(1,innerWidth*.92/heading.getBoundingClientRect().width);
 heading.style.transform='scale('+scale+')';
}
art.addEventListener('click',e=>{
 const flower=e.target.closest('.flower');
 if(flower)selectFlower(+flower.dataset.index);
});
art.addEventListener('keydown',e=>{
 if(e.target.matches('.flower')&&['Enter',' '].includes(e.key)){
  e.preventDefault();
  selectFlower(+e.target.dataset.index);
 }
});
draw();
document.querySelector('#replay').onclick=()=>{
 selectFlower(-1);
 draw();
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
  document.querySelector('footer').animate([{opacity:0},{opacity:1}],{duration:1000,delay:2000,fill:'backwards'});
};
let context, timer, step=0;
const sound=document.querySelector('#sound');
sound.onclick=()=>{
 if(context){
  clearInterval(timer);context.close();context=null;
 }else{
  context=new AudioContext();
  const play=()=>{
   const note=[0,7,12,16,19,16,12,7,-3,4,9,12,16,12,9,4,-5,2,7,11,14,11,7,2,-7,0,5,9,12,9,7,5][step++%32];
   const oscillator=context.createOscillator(),gain=context.createGain(),t=context.currentTime;
   oscillator.frequency.value=261.63*2**(note/12);
   gain.gain.setValueAtTime(0,t);
   gain.gain.linearRampToValueAtTime(.065,t+.025);
   gain.gain.exponentialRampToValueAtTime(.0001,t+2);
   oscillator.connect(gain).connect(context.destination);
   oscillator.start();oscillator.stop(t+2);
  };
  play();timer=setInterval(play,410);
 }
 sound.setAttribute('aria-pressed',String(!!context));
};
