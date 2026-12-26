/* ═════════ CASE STUDIES ═════════
   Each case: id (used as the page's #hash), ready, folder info, and sections.
   Every section has: id, nav (jump menu label), kicker, title, tldr (short version), body (full version, HTML).
   Anything with class "key" inside body also stays visible in TL;DR mode. */
(function(){
const I='img/odiseja/';
const slot=(t)=>`<div class="cs-slot"><span>📷 Process photo coming soon</span><small>${t}</small></div>`;
const check='<svg viewBox="0 0 16 16"><path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const cross='<svg viewBox="0 0 16 16"><path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

/* wavy phone case path (Odiseja mockups) */
function wavyPath(W=100,H=202,r=24,a=1.7,n=24){
  const segs=[];const sl=W-2*r,sh=H-2*r,q=Math.PI*r/2;
  const L=2*sl+2*sh+4*q;const P=[];
  const on=s=>{
    if(s<sl)return[r+s,0,0,-1];s-=sl;
    if(s<q){const t=-Math.PI/2+s/r;return[W-r+r*Math.cos(t),r+r*Math.sin(t),Math.cos(t),Math.sin(t)]}s-=q;
    if(s<sh)return[W,r+s,1,0];s-=sh;
    if(s<q){const t=s/r;return[W-r+r*Math.cos(t),H-r+r*Math.sin(t),Math.cos(t),Math.sin(t)]}s-=q;
    if(s<sl)return[W-r-s,H,0,1];s-=sl;
    if(s<q){const t=Math.PI/2+s/r;return[r+r*Math.cos(t),H-r+r*Math.sin(t),Math.cos(t),Math.sin(t)]}s-=q;
    if(s<sh)return[0,H-r-s,-1,0];s-=sh;
    const t=Math.PI+s/r;return[r+r*Math.cos(t),r+r*Math.sin(t),Math.cos(t),Math.sin(t)];
  };
  for(let k=0;k<400;k++){const d=k/400*L;const[x,y,nx,ny]=on(d);const o=a*Math.sin(2*Math.PI*n*d/L);P.push((x+nx*o).toFixed(2)+' '+(y+ny*o).toFixed(2))}
  return 'M'+P.join('L')+'Z';
}
const WP=wavyPath();
let WN=0;
const WAVY=()=>{const id='wvg'+(++WN);return `<svg viewBox="-3 -3 106 208" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E4FF7A"/><stop offset=".55" stop-color="#C5EF1A"/><stop offset="1" stop-color="#A9D60F"/></linearGradient></defs><path d="${WP}" fill="url(#${id})"/><path d="${WP}" fill="none" stroke="#FFF8C7" stroke-width="1.1" transform="translate(3 3.2) scale(.94 .97)"/></svg>`};
const wavy=(img,alt)=>`<div class="wavy">${WAVY()}<div class="phone"><div class="phone-scr"><img src="${img}" alt="${alt}"></div></div></div>`;

/* emotion map data: Discover, Plan, Get there, Arrive, Find the way, Explore stories, Leave */
const STAGES=['Discover','Plan','Get there','Arrive','Find the way','Explore stories','Leave'];
const EMO=[
  {n:'Mariah',c:'#FF6A3D',v:[0,-2,-1.5,0,-.5,.5,-1]},
  {n:'Olaf',c:'#0F8F6A',v:[1.5,-.5,0,1,-1.5,-2,-1]},
  {n:'Emma',c:'#0C3B24',v:[.5,0,1,-.5,-1.5,-1.5,-1]}
];
function emotionSVG(){
  const W=720,H=330,L=48,R=96,T=36,B=46,cw=(W-L-R)/(STAGES.length-1),y=v=>T+(2-v)/4*(H-T-B),x=i=>L+i*cw;
  let s=`<svg class="cs-emo" viewBox="0 0 ${W} ${H}" role="img" aria-label="Emotion map for three personas across seven journey stages">`;
  s+=`<rect x="${x(.5)}" y="${T-10}" width="${cw*2}" height="${H-T-B+10}" fill="#FFF8C7"/><rect x="${x(3.5)}" y="${T-10}" width="${cw*2}" height="${H-T-B+10}" fill="#FFF8C7"/>`;
  s+=`<text x="${x(1.5)}" y="${T+6}" text-anchor="middle" class="t-s">Valley 1: before arrival</text><text x="${x(4.5)}" y="${T+6}" text-anchor="middle" class="t-s">Valley 2: inside the park</text>`;
  [-2,-1,0,1,2].forEach(v=>{s+=`<line x1="${L}" x2="${W-R+20}" y1="${y(v)}" y2="${y(v)}" stroke="${v===0?'#9b9b90':'#e4e2d6'}"/><text x="${L-10}" y="${y(v)+4}" text-anchor="end" class="t-s">${v>0?'+'+v:v}</text>`});
  STAGES.forEach((st,i)=>{s+=`<text x="${x(i)}" y="${H-16}" text-anchor="middle" class="t-s">${st}</text>`});
  EMO.forEach((p,k)=>{
    const d=p.v.map((v,i)=>`${i?'L':'M'}${x(i)} ${y(v)}`).join(' ');
    s+=`<path class="ln" d="${d}" fill="none" stroke="${p.c}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" style="--d:${k*.25}s"/>`;
    p.v.forEach((v,i)=>{s+=`<circle cx="${x(i)}" cy="${y(v)}" r="5" fill="${p.c}"/>`});
    s+=`<text x="${W-R+28}" y="${y(p.v[6])+4+(k-1)*16}" class="t-b" fill="${p.c}">${p.n}</text>`;
  });
  return s+'</svg>';
}

const VISITORS=[[2021,138783],[2022,158637],[2023,135803],[2024,125242],[2025,166715]];

const odiseja={
  id:'odiseja', ready:true,
  cover:`<div class="cover"><b>Odiseja</b>${wavy(I+'app-home.webp','')}<svg class="cv-trees" viewBox="0 0 300 40" preserveAspectRatio="none"><path d="M0 40V30l14-16 14 16 12-24 13 24 14-14 11 14 14-28 14 28 11-10 11 10 16-22 15 22 13-14 11 14 15-26 15 26 11-16 13 16 14-20 13 20 12-12 11 12 16-28 16 28 11-14 12 14 15-22 14 22V40z" fill="#C5EF1A"/></svg></div>`,
  title:'Odiseja: Walk with Sprīdītis',
  short:'Odiseja',
  cats:['Service design','Research'],
  tag:'Service design · LVM Tērvete Nature Park',
  blurb:'Turning a folk tale international visitors couldn’t read into the route they walk through Tērvete Nature Park.',
  hero:`<div class="cs-hero">
      <div class="cs-hero-copy">
        <span class="cs-badge">Service design</span>
        <h1><span>Odiseja</span><em>Walk with Sprīdītis</em></h1>
        <p>Turning a folk tale international visitors couldn’t read into the route they walk through Tērvete Nature Park.</p>
      </div>
      <div class="cs-hero-phone">
        ${wavy(I+'app-home.webp','Odiseja web app start screen: Seek your fortune with Sprīdītis, with language choice and a Start your journey button')}
        <a class="cs-hero-qr" href="https://tervete-park.vercel.app/" target="_blank" rel="noopener" aria-label="Open the Odiseja web app"><svg aria-hidden="true" viewBox="0 0 29 29" shape-rendering="crispEdges"><path d="M0 0h1v1h-1zM1 0h1v1h-1zM2 0h1v1h-1zM3 0h1v1h-1zM4 0h1v1h-1zM5 0h1v1h-1zM6 0h1v1h-1zM8 0h1v1h-1zM11 0h1v1h-1zM13 0h1v1h-1zM14 0h1v1h-1zM15 0h1v1h-1zM18 0h1v1h-1zM19 0h1v1h-1zM20 0h1v1h-1zM22 0h1v1h-1zM23 0h1v1h-1zM24 0h1v1h-1zM25 0h1v1h-1zM26 0h1v1h-1zM27 0h1v1h-1zM28 0h1v1h-1zM0 1h1v1h-1zM6 1h1v1h-1zM8 1h1v1h-1zM10 1h1v1h-1zM13 1h1v1h-1zM16 1h1v1h-1zM17 1h1v1h-1zM18 1h1v1h-1zM20 1h1v1h-1zM22 1h1v1h-1zM28 1h1v1h-1zM0 2h1v1h-1zM2 2h1v1h-1zM3 2h1v1h-1zM4 2h1v1h-1zM6 2h1v1h-1zM10 2h1v1h-1zM11 2h1v1h-1zM16 2h1v1h-1zM18 2h1v1h-1zM20 2h1v1h-1zM22 2h1v1h-1zM24 2h1v1h-1zM25 2h1v1h-1zM26 2h1v1h-1zM28 2h1v1h-1zM0 3h1v1h-1zM2 3h1v1h-1zM3 3h1v1h-1zM4 3h1v1h-1zM6 3h1v1h-1zM8 3h1v1h-1zM9 3h1v1h-1zM12 3h1v1h-1zM14 3h1v1h-1zM15 3h1v1h-1zM17 3h1v1h-1zM20 3h1v1h-1zM22 3h1v1h-1zM24 3h1v1h-1zM25 3h1v1h-1zM26 3h1v1h-1zM28 3h1v1h-1zM0 4h1v1h-1zM2 4h1v1h-1zM3 4h1v1h-1zM4 4h1v1h-1zM6 4h1v1h-1zM9 4h1v1h-1zM11 4h1v1h-1zM12 4h1v1h-1zM14 4h1v1h-1zM16 4h1v1h-1zM17 4h1v1h-1zM18 4h1v1h-1zM19 4h1v1h-1zM22 4h1v1h-1zM24 4h1v1h-1zM25 4h1v1h-1zM26 4h1v1h-1zM28 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM9 5h1v1h-1zM12 5h1v1h-1zM13 5h1v1h-1zM15 5h1v1h-1zM16 5h1v1h-1zM17 5h1v1h-1zM19 5h1v1h-1zM22 5h1v1h-1zM28 5h1v1h-1zM0 6h1v1h-1zM1 6h1v1h-1zM2 6h1v1h-1zM3 6h1v1h-1zM4 6h1v1h-1zM5 6h1v1h-1zM6 6h1v1h-1zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h1v1h-1zM23 6h1v1h-1zM24 6h1v1h-1zM25 6h1v1h-1zM26 6h1v1h-1zM27 6h1v1h-1zM28 6h1v1h-1zM8 7h1v1h-1zM9 7h1v1h-1zM10 7h1v1h-1zM12 7h1v1h-1zM15 7h1v1h-1zM16 7h1v1h-1zM17 7h1v1h-1zM19 7h1v1h-1zM0 8h1v1h-1zM2 8h1v1h-1zM3 8h1v1h-1zM5 8h1v1h-1zM6 8h1v1h-1zM7 8h1v1h-1zM12 8h1v1h-1zM13 8h1v1h-1zM15 8h1v1h-1zM17 8h1v1h-1zM18 8h1v1h-1zM22 8h1v1h-1zM25 8h1v1h-1zM27 8h1v1h-1zM28 8h1v1h-1zM5 9h1v1h-1zM7 9h1v1h-1zM9 9h1v1h-1zM13 9h1v1h-1zM14 9h1v1h-1zM15 9h1v1h-1zM18 9h1v1h-1zM19 9h1v1h-1zM21 9h1v1h-1zM22 9h1v1h-1zM23 9h1v1h-1zM24 9h1v1h-1zM28 9h1v1h-1zM0 10h1v1h-1zM4 10h1v1h-1zM6 10h1v1h-1zM8 10h1v1h-1zM10 10h1v1h-1zM11 10h1v1h-1zM13 10h1v1h-1zM16 10h1v1h-1zM21 10h1v1h-1zM23 10h1v1h-1zM24 10h1v1h-1zM26 10h1v1h-1zM27 10h1v1h-1zM0 11h1v1h-1zM3 11h1v1h-1zM5 11h1v1h-1zM8 11h1v1h-1zM10 11h1v1h-1zM11 11h1v1h-1zM12 11h1v1h-1zM16 11h1v1h-1zM18 11h1v1h-1zM21 11h1v1h-1zM22 11h1v1h-1zM23 11h1v1h-1zM28 11h1v1h-1zM1 12h1v1h-1zM2 12h1v1h-1zM3 12h1v1h-1zM4 12h1v1h-1zM5 12h1v1h-1zM6 12h1v1h-1zM10 12h1v1h-1zM11 12h1v1h-1zM12 12h1v1h-1zM14 12h1v1h-1zM15 12h1v1h-1zM17 12h1v1h-1zM19 12h1v1h-1zM23 12h1v1h-1zM25 12h1v1h-1zM26 12h1v1h-1zM1 13h1v1h-1zM2 13h1v1h-1zM3 13h1v1h-1zM4 13h1v1h-1zM7 13h1v1h-1zM9 13h1v1h-1zM10 13h1v1h-1zM12 13h1v1h-1zM14 13h1v1h-1zM16 13h1v1h-1zM17 13h1v1h-1zM19 13h1v1h-1zM21 13h1v1h-1zM22 13h1v1h-1zM26 13h1v1h-1zM27 13h1v1h-1zM28 13h1v1h-1zM4 14h1v1h-1zM6 14h1v1h-1zM8 14h1v1h-1zM12 14h1v1h-1zM13 14h1v1h-1zM15 14h1v1h-1zM16 14h1v1h-1zM18 14h1v1h-1zM19 14h1v1h-1zM21 14h1v1h-1zM22 14h1v1h-1zM24 14h1v1h-1zM26 14h1v1h-1zM27 14h1v1h-1zM28 14h1v1h-1zM0 15h1v1h-1zM1 15h1v1h-1zM3 15h1v1h-1zM4 15h1v1h-1zM9 15h1v1h-1zM10 15h1v1h-1zM11 15h1v1h-1zM12 15h1v1h-1zM14 15h1v1h-1zM16 15h1v1h-1zM19 15h1v1h-1zM21 15h1v1h-1zM24 15h1v1h-1zM27 15h1v1h-1zM0 16h1v1h-1zM2 16h1v1h-1zM3 16h1v1h-1zM6 16h1v1h-1zM8 16h1v1h-1zM11 16h1v1h-1zM12 16h1v1h-1zM14 16h1v1h-1zM15 16h1v1h-1zM18 16h1v1h-1zM21 16h1v1h-1zM24 16h1v1h-1zM25 16h1v1h-1zM27 16h1v1h-1zM1 17h1v1h-1zM2 17h1v1h-1zM11 17h1v1h-1zM12 17h1v1h-1zM14 17h1v1h-1zM16 17h1v1h-1zM17 17h1v1h-1zM20 17h1v1h-1zM23 17h1v1h-1zM25 17h1v1h-1zM26 17h1v1h-1zM27 17h1v1h-1zM0 18h1v1h-1zM2 18h1v1h-1zM3 18h1v1h-1zM5 18h1v1h-1zM6 18h1v1h-1zM10 18h1v1h-1zM11 18h1v1h-1zM12 18h1v1h-1zM13 18h1v1h-1zM14 18h1v1h-1zM15 18h1v1h-1zM16 18h1v1h-1zM20 18h1v1h-1zM23 18h1v1h-1zM24 18h1v1h-1zM26 18h1v1h-1zM2 19h1v1h-1zM3 19h1v1h-1zM8 19h1v1h-1zM9 19h1v1h-1zM12 19h1v1h-1zM13 19h1v1h-1zM14 19h1v1h-1zM15 19h1v1h-1zM16 19h1v1h-1zM17 19h1v1h-1zM20 19h1v1h-1zM21 19h1v1h-1zM26 19h1v1h-1zM1 20h1v1h-1zM2 20h1v1h-1zM5 20h1v1h-1zM6 20h1v1h-1zM7 20h1v1h-1zM9 20h1v1h-1zM11 20h1v1h-1zM12 20h1v1h-1zM13 20h1v1h-1zM14 20h1v1h-1zM15 20h1v1h-1zM16 20h1v1h-1zM17 20h1v1h-1zM19 20h1v1h-1zM20 20h1v1h-1zM21 20h1v1h-1zM22 20h1v1h-1zM23 20h1v1h-1zM24 20h1v1h-1zM25 20h1v1h-1zM26 20h1v1h-1zM8 21h1v1h-1zM9 21h1v1h-1zM10 21h1v1h-1zM17 21h1v1h-1zM18 21h1v1h-1zM20 21h1v1h-1zM24 21h1v1h-1zM25 21h1v1h-1zM26 21h1v1h-1zM27 21h1v1h-1zM28 21h1v1h-1zM0 22h1v1h-1zM1 22h1v1h-1zM2 22h1v1h-1zM3 22h1v1h-1zM4 22h1v1h-1zM5 22h1v1h-1zM6 22h1v1h-1zM8 22h1v1h-1zM12 22h1v1h-1zM14 22h1v1h-1zM18 22h1v1h-1zM19 22h1v1h-1zM20 22h1v1h-1zM22 22h1v1h-1zM24 22h1v1h-1zM25 22h1v1h-1zM27 22h1v1h-1zM0 23h1v1h-1zM6 23h1v1h-1zM8 23h1v1h-1zM12 23h1v1h-1zM13 23h1v1h-1zM14 23h1v1h-1zM16 23h1v1h-1zM20 23h1v1h-1zM24 23h1v1h-1zM25 23h1v1h-1zM28 23h1v1h-1zM0 24h1v1h-1zM2 24h1v1h-1zM3 24h1v1h-1zM4 24h1v1h-1zM6 24h1v1h-1zM9 24h1v1h-1zM11 24h1v1h-1zM12 24h1v1h-1zM15 24h1v1h-1zM16 24h1v1h-1zM17 24h1v1h-1zM20 24h1v1h-1zM21 24h1v1h-1zM22 24h1v1h-1zM23 24h1v1h-1zM24 24h1v1h-1zM26 24h1v1h-1zM27 24h1v1h-1zM0 25h1v1h-1zM2 25h1v1h-1zM3 25h1v1h-1zM4 25h1v1h-1zM6 25h1v1h-1zM8 25h1v1h-1zM10 25h1v1h-1zM11 25h1v1h-1zM15 25h1v1h-1zM16 25h1v1h-1zM17 25h1v1h-1zM20 25h1v1h-1zM23 25h1v1h-1zM24 25h1v1h-1zM25 25h1v1h-1zM28 25h1v1h-1zM0 26h1v1h-1zM2 26h1v1h-1zM3 26h1v1h-1zM4 26h1v1h-1zM6 26h1v1h-1zM8 26h1v1h-1zM9 26h1v1h-1zM11 26h1v1h-1zM12 26h1v1h-1zM13 26h1v1h-1zM16 26h1v1h-1zM19 26h1v1h-1zM23 26h1v1h-1zM26 26h1v1h-1zM28 26h1v1h-1zM0 27h1v1h-1zM6 27h1v1h-1zM9 27h1v1h-1zM12 27h1v1h-1zM13 27h1v1h-1zM14 27h1v1h-1zM15 27h1v1h-1zM19 27h1v1h-1zM20 27h1v1h-1zM22 27h1v1h-1zM24 27h1v1h-1zM25 27h1v1h-1zM27 27h1v1h-1zM0 28h1v1h-1zM1 28h1v1h-1zM2 28h1v1h-1zM3 28h1v1h-1zM4 28h1v1h-1zM5 28h1v1h-1zM6 28h1v1h-1zM8 28h1v1h-1zM10 28h1v1h-1zM11 28h1v1h-1zM12 28h1v1h-1zM16 28h1v1h-1zM18 28h1v1h-1zM19 28h1v1h-1zM20 28h1v1h-1zM21 28h1v1h-1zM25 28h1v1h-1zM27 28h1v1h-1z" fill="#0C3B24"/></svg><span>Scan to open<br>the app</span></a>
      </div>
      <svg class="cs-hero-trees" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 120V96l40-46 40 46 30-70 34 70 40-40 30 40 36-80 38 80 28-30 30 30 44-64 40 64 34-38 30 38 40-76 40 76 30-44 34 44 38-58 36 58 32-34 30 34 42-84 44 84 30-40 32 40 40-62 38 62 34-30 30 30 42-72 40 72 32-46 36 46 40-60 36 60 30-38 34 38 40-70 38 70 30-30 30 30V120z" fill="#C5EF1A"/></svg>
    </div>`,
  meta:[['Client','Latvia’s State Forest (LVM) Nature Park, Tērvete'],['Team','Ozioma, Ayşenur, Isabela, Khalid and Pratika'],['Duration','October to December 2026']],
  sections:[
  {id:'overview',nav:'Overview',kicker:'Overview',title:'The park had a story and a forest. What it lacked was a way to carry one through the other.',
   tldr:'International visitors walked past Tērvete’s fairytale statues without understanding any of them. We designed Odiseja, a sticker book, sticker posts, a web app and a trail map that turn the Sprīdītis folk tale into the route itself.',
   body:`<p>Twenty minutes after we walked into Tērvete Nature Park, two of us were lost. We had passed giant wooden statues and storyboards that every Latvian child understands, and none of us could say who any of them were.</p>
   <p>Odiseja is our answer: a sticker book, sticker posts, a web app and a two-sided trail map that turn Anna Brigadere’s <i>Sprīdītis</i> into the route itself. Visitors stop reading a story they can’t understand and start walking one they can follow.</p>
   <div class="cs-figs key"><div><b>4</b><span>touchpoints, one journey</span></div><div><b>12</b><span>testers in 5 sessions</span></div><div><b>21 → 1</b><span>How Might We questions</span></div><div><b>3</b><span>months, Oct to Dec</span></div></div>
   <div class="cs-chips"><span>Desk research</span><span>Field visit</span><span>Co-creation workshop</span><span>Staff interview</span><span>Stakeholder mapping</span><span>Personas</span><span>Journey &amp; emotion mapping</span><span>Evidence heat map</span><span>HMW clustering</span><span>Ideation</span><span>Phygital prototyping</span><span>User testing</span></div>`},

  {id:'brief',nav:'The brief',kicker:'Chapter 1',title:'A record year, and a harder question.',
   tldr:'LVM wants Tērvete to be the Baltics’ leading nature park. 2025 was a record year, but locals felt “been there, done that” and foreign visitors couldn’t read the folklore.',
   body:`<p>LVM came to us with one ambition: become the leading nature park in the Baltics. On paper, Tērvete was already doing well. It covers 1,200 ha, 200 ha of it paid access, across six themed zones, and 2025 brought a record 166,715 visitors.</p>
   <figure class="cs-card key"><figcaption><b>2025 was a record year after two years of decline</b><span>Visitors per year · 2025 up 33.1% on 2024 · source: LVM client briefing</span></figcaption>
     <div class="cs-bars">${VISITORS.map(([y,v])=>`<div class="${y===2025?'hi':''}"><em>${v.toLocaleString('en-GB')}</em><i style="--h:${(v/170000*100).toFixed(1)}%"></i><span>${y}</span></div>`).join('')}</div></figure>
   <p>The record hid a problem. LVM described two audiences with two different reasons to stay away:</p>
   <div class="cs-duo"><div class="lilac"><small>Locals</small><b>“Been there, done that.”</b><span>They need a reason to return.</span></div><div class="orange"><small>Foreign visitors</small><b>Without the folklore, a sculpture means little.</b><span>The story doesn’t cross the language border.</span></div></div>
   <p>The brief opened four doors: marketing to families, brand and new infrastructure hubs, navigation and the visitor journey, and value proposition and retention. We chose not to pick one yet. We went to find out which of them visitors actually felt.</p>`},

  {id:'discover',nav:'Discover',kicker:'Chapter 2',title:'Seeing the park through first-timers’ eyes.',
   tldr:'We walked the park as non-Latvian first-timers, then widened the view: a workshop with six locals split a budget almost equally between marketing, navigation and storytelling, and a park guide showed us the story never changes.',
   body:`<p>We started by becoming the visitor we would later design for: a first-timer who doesn’t read Latvian. Desk research told us the park was easy to miss online. The field trip told us what happened once you arrived.</p>
   <div class="cs-gallery key"><img src="${I}sign-exit.webp" alt="Lime green exit sign in the forest, in Latvian with small English text"><img src="${I}sign-distances.webp" alt="Distance signpost listing destinations"><img src="${I}statue-pair.webp" alt="Two carved wooden folk tale statues"></div>
   <div class="cs-obs">
     <div><b>Storytelling</b><span>We saw every storyboard and wooden statue and understood none of them without knowing Latvian folklore.</span></div>
     <div><b>Navigation</b><span>Two of us got lost. Wooden signposts show place names only, with no time or distance.</span></div>
     <div><b>Language</b><span>Almost everything was in Latvian. We translated signs with our phones; only newer signs added English.</span></div>
     <div><b>Marketing</b><span>The fairytale train and the new visitor centre were promoted on site in Latvian only.</span></div>
   </div>
   <h3>Asking locals what keeps people away</h3>
   <p>We ran a two-hour co-creation workshop with six locals who work with visitors or other cultures. Across seven activities they produced 36 ideas, ranked the best and worst moments of a visit, and split a budget of €2,310 between three costumed characters.</p>
   ${slot('Co-creation workshop')}
   <figure class="cs-card key"><figcaption><b>Only €55 separated first from last</b><span>How six locals split €2,310 between three characters</span></figcaption>
     <div class="cs-split"><div style="--w:34.4;--c:#C5EF1A"><b>€795</b><span>Hype Master · marketing</span></div><div style="--w:33.5;--c:#CDB6F7"><b>€775</b><span>Lost Explorer · navigation</span></div><div style="--w:32.1;--c:#FF6A3D"><b>€740</b><span>Forgotten Storyteller · stories</span></div></div>
     <p class="cs-cap">Nobody was willing to give up any of the three.</p></figure>
   <ul class="cs-list">
     <li><b>Reputation decides the visit.</b> The most-voted pain point, “locals don’t recommend it”, happens before anyone arrives.</li>
     <li><b>The map makes or breaks it.</b> “An easy map” was the top delight and “map too hard to read” a top frustration.</li>
     <li><b>Stories inspire most.</b> Storytelling raised the least money, yet story concepts earned the best peer ratings in Crazy 6s.</li>
   </ul>
   <p>We set ourselves one rule: participants were locals, not tourists. Anything they said about foreign visitors went on the wall as a hypothesis, under an Observed vs Inferred key.</p>
   <h3>The bunny in the gnome village</h3>
   <div class="cs-split2"><img src="${I}gnome-photo.webp" alt="Carved wooden gnome statue beside a forest path"><div>
   <p>We interviewed the guide who runs the park’s children’s workshop, playing a bunny in a gnome village.</p>
   <ul class="cs-list sm">
     <li>Many parents treat the workshop as childcare.</li>
     <li>Teenagers and adults without children have little to do.</li>
     <li>The story never changes, only the activities do. A stable story to build on.</li>
     <li>She speaks four languages and fills the gaps signage leaves by directing lost visitors herself.</li>
   </ul></div></div>`},

  {id:'define',nav:'Define',kicker:'Chapter 3',title:'Three visitors, two valleys, one question.',
   tldr:'Three personas showed the deepest low inside the park, where story and route should meet. Evidence and voting merged navigation and story into one How Might We question.',
   body:`<p>We turned the research into three people, each with a trip that goes wrong in a different place.</p>
   <div class="cs-personas">
     <div style="--c:#FF6A3D"><small>The trip planner</small><b>Mariah, 29</b><span>German consultant planning a first trip to Latvia for friends.</span><q>Every page, a different price.</q><em>Low point: planning</em></div>
     <div style="--c:#0F8F6A"><small>The dad on a clock</small><b>Olaf, 45</b><span>Three kids aged 9, 6 and 2, and two hours to spare.</span><q>They’re exhausted.</q><em>Low point: exploring</em></div>
     <div style="--c:#0C3B24"><small>The curious exchange student</small><b>Emma, 18</b><span>American art student visiting with her cohort on a budget.</span><q>Where are we?</q><em>Low point: finding the way</em></div>
   </div>
   <figure class="cs-card key"><figcaption><b>Every visit has two valleys: before arrival and inside the park</b><span>Feeling at each journey stage, from very frustrated (−2) to delighted (+2)</span></figcaption><div class="scroll">${emotionSVG()}</div></figure>
   <p>All three leave on a low. The averages put the deepest valley inside the park, at <b>Find the way (−1.17)</b> and <b>Explore the stories (−1.00)</b>: exactly where the story and the route were supposed to meet.</p>
   <h3>Following the evidence</h3>
   <div class="cs-two">
     <figure class="cs-card"><figcaption><b>Evidence score</b><span>Pain themes against six sources, out of 18</span></figcaption>
       <div class="cs-hbars">${[['Wayfinding',16],['Planning',16],['Story legibility',11],['Language',11]].map(([k,v])=>`<div><span>${k}</span><i style="--w:${v/18*100}%"></i><b>${v}</b></div>`).join('')}</div></figure>
     <figure class="cs-card"><figcaption><b>From 21 questions to one</b><span>How Might We funnel</span></figcaption>
       <div class="cs-funnel">${[['21','questions written'],['5','themes clustered'],['3','synthesised'],['1','won the dot vote']].map(([n,t],i)=>`<div style="--i:${i}"><b>${n}</b><span>${t}</span></div>`).join('')}</div></figure>
   </div>
   <p>Navigation and story won with 8 votes, against 6 for planning and 1 for marketing. They had stopped being two problems. They were one.</p>
   <blockquote class="cs-hmw key"><small>Our How Might We</small>How might we help first-time international visitors connect with Tērvete’s story as they move through the park, so that they leave with a memory worth sharing and a reason to return?</blockquote>`},

  {id:'concept',nav:'Concept',kicker:'Chapter 4',title:'From a story you read to a story you walk.',
   tldr:'Ideation merged a planning app with a sticker passport and a two-sided map. The Sprīdītis Sticker Book follows the tale across twelve real places in the park, with sticker posts, a web app and a trail map around it.',
   body:`<p>We put the question on a whiteboard and let it branch. On one side, a digital app: routes, time, costs, facilities, events. On the other, physical ideas: a colouring book, a passport with stickers and short theme stories, and a two-sided map. One line tied it together: <b>put all the information about the park in one place, and make it easy to understand for international visitors.</b></p>
   ${slot('Ideation session')}
   <p>The passport became the <b>Sprīdītis Sticker Book</b>: twelve chapters following Sprīdītis’s journey, from Mother Wind’s Hill to the Witch’s Grove and Swans’ Bridge, each matched to a real place in the park. Each chapter ends with a <i>Your Turn</i> prompt, like clapping three times and saying the magic words at Swans’ Bridge.</p>
   <div class="cs-touch">
     <div><i>📖</i><b>Sticker Book</b><span>The story in the hand: chapters, characters and stickers, and a keepsake to take home.</span></div>
     <div><i>📍</i><b>Sticker posts</b><span>One per story stop. Scanning the book releases that chapter’s sticker.</span></div>
     <div><i>📱</i><b>Web app</b><span>Plans by time and budget, guides by GPS, tells each stop’s story, ends with a summary.</span></div>
     <div><i>🗺️</i><b>Trail map</b><span>Facilities and a 200 m scale on one side, the illustrated story map on the other.</span></div>
   </div>
`},

  {id:'testing',nav:'Testing',kicker:'Chapter 5',title:'Twelve testers in one room.',
   tldr:'We built a compressed Tērvete indoors and tested with 12 people in 5 sessions. Children engaged instantly. Three problems repeated: three numbering systems, price as another add-on, and nothing for adults without children.',
   body:`<p>We built a compressed Tērvete indoors: station labels on the floor, printed sticker books, a working web app and a photobooth prop. We chose testers to stretch the concept, including a former Latvian National Tourism Agency evaluator who had assessed Tērvete for European tourism awards.</p>
   ${slot('Indoor user testing')}
   <div class="cs-testers">
     ${[['Rosanna','Italian adult, no kids','Story and navigation blended in one app; far fewer staff than actor-led concepts','Juggling app and book; a full book is hard to justify for adults'],
        ['Katrina & family','Parent of two, geocaching fans','Kids raced ahead to find stickers and asked to come back; €5 felt fair for two','Chapter numbers didn’t match station numbers; app labels too small'],
        ['Linda','Latvian parent, six-year-old early reader','“Digital app for parents, paper book for kids” fits screen-time goals','Wouldn’t pay extra after ~€100 on a past visit; text too dense'],
        ['Amber','Adult completionist','Time-based routes; would buy the book as a scrapbook keepsake','Mistook ground numbers for chapter numbers; hard to hold phone and book'],
        ['Artis, Toms & Modris','Tourism pro, a parent, a young adult','GPS routing solves map confusion; style is “cartoon, but not childish”','Map zoom crashed the app; adults won’t pick up a children’s book']
       ].map(([n,w,g,b])=>`<div><b>${n}</b><small>${w}</small><p class="ok">${check}${g}</p><p class="no">${cross}${b}</p></div>`).join('')}
   </div>
   <h3>Three problems in every session</h3>
   <ol class="cs-big key">
     <li><div><b>Numbers.</b><p>Chapter numbers in the book, station numbers on the ground and map numbers in the app were three different systems. Testers navigated by names, colours and illustrations instead.</p></div></li>
     <li><div><b>Price.</b><p>Parents weren’t rejecting the book. They were rejecting another add-on in a park that already charges separately for parking, the train and the butterfly house.</p></div></li>
     <li><div><b>Adults without children.</b><p>A children’s sticker book is the wrong object for them, but the route, the progress and a lighter keepsake are not.</p></div></li>
   </ol>`},

  {id:'iteration',nav:'Iteration',kicker:'Chapter 6',title:'What the testers changed.',
   tldr:'We unified numbering straight away and proposed design responses for the rest: bundled pricing, the app for parents and the book for children, a lighter adult route, and a web app with a paper backup.',
   body:`<p>The biggest shift was in how we described the product: not one object for everyone, but a clear split of roles.</p>
   <div class="cs-fix key">
     ${[['Three numbering systems confused every group','One number per story stop, shared by book, post, map and app',true],
        ['Testers found stops by name, colour and illustration','Station names set larger and bolder, matching the signs'],
        ['Parents resist another paid extra','The book bundled into family tickets above a spend threshold'],
        ['Families want fewer screens for children','“The app for parents, the book and map for children”'],
        ['Text too dense for early readers','Shorter chapters, larger type, bigger stickers'],
        ['Adults won’t carry a children’s book','A lighter adult route: postcard keepsake or digital stickers'],
        ['Nobody wants another app download','A web app, with the paper map as offline backup'],
        ['20 to 30 minutes between stops','Optional audio storytelling on the walk'],
        ['Photobooths add hardware at every stop','The camera built into the sticker post']
       ].map(([a,b,d])=>`<div><span>${a}</span><i>→</i><b>${b}${d?' <em>Done</em>':''}</b></div>`).join('')}
   </div>
   <p class="cs-honest"><b>Two honest limits.</b> The indoor setup couldn’t test real GPS wayfinding, half of our question, and the prices we showed were our own assumptions. Both became first steps in the roadmap rather than claims in the pitch.</p>`},

  {id:'solution',nav:'What we built',kicker:'Chapter 7',title:'One story, four touchpoints, one journey.',
   tldr:'The final service runs from a QR banner at the ticket desk to a web app that plans the visit and guides by GPS, with the Sticker Book, sticker posts and trail map along the route.',
   body:`<p>After testing, the pieces settled into one journey. Each touchpoint does one job and hands the visitor on to the next, all in the park’s own visual language.</p>
   <div class="cs-show key">
     <figure class="cs-show-photo"><img src="${I}arrive-banner.webp" alt="A family walks past the Tērvete ticket desk, beside a green roll-up banner reading Your fairytale starts here, Seek your fortune with Sprīdītis, Scan and step in, with a QR code"><figcaption><b>Arrive</b> The roll-up banner at the ticket desk: scan and step into the story.</figcaption></figure>
     <figure class="cs-show-app"><div class="cs-phones"><div class="phone"><div class="phone-scr"><img src="${I}app-home.webp" alt="Odiseja web app start screen with language choice in English, Latvian and Lithuanian"></div></div><div class="phone"><div class="phone-scr"><img src="${I}app-map.webp" alt="Odiseja map with the Mother Wind’s Hill story stop open: chapter 2, map number 25, 15 minutes away, with Read the story and Take me there buttons"></div></div></div><figcaption><b>Plan and walk</b> The web app opens in English, Latvian or Lithuanian, plans by time and budget, then guides by GPS. Tap a story stop on the map to see its chapter, distance and sticker. <a href="https://tervete-park.vercel.app/" target="_blank" rel="noopener">Open the live app ↗</a></figcaption></figure>
   </div>
   <figure class="cs-card key"><figcaption><b>Each sticker post sends visitors on; the unfinished book brings them back</b><span>The Odiseja service loop</span></figcaption>
     <div class="cs-loop">
       <div><small>1</small><b>Plan at home</b><span>Web app: choose 1 h, 3 h, 1 or 2 days; costs upfront</span></div>
       <div><small>2</small><b>Arrive</b><span>QR banner at the ticket desk; take the book and map</span></div>
       <div><small>3</small><b>Walk the story</b><span>GPS or paper map leads to the next character</span></div>
       <div class="hi"><small>4</small><b>Sticker post</b><span>Scan the page, get the sticker, read the chapter, play along</span></div>
       <div><small>5</small><b>Leave and share</b><span>% of park explored, photos and a half-filled book</span></div>
     </div><p class="cs-cap">↺ A reason to return: the pages still empty</p></figure>
   <h3>The sticker post as a real product</h3>
   <div class="cs-duo"><div class="lime"><small>Version A · mechanical</small><b>Hand-cranked, unpowered, 3D printed</b><span>One crank turn feeds one 46 mm sticker. A printed page-key lock lets each chapter’s notched tab open only its own post. No electricity, springs or app.</span></div><div class="lilac"><small>Version B · electronic</small><b>QR reader</b><span>Scan the chapter page to release the sticker.</span></div></div>`},

  {id:'pitch',nav:'The pitch',kicker:'Chapter 8',title:'Odiseja, pitched to LVM.',
   tldr:'A 28-slide story from market size to the forest floor. If fewer than 1% of visitors buy a €2.99 book, the service covers its running costs. The roadmap runs to 2036.',
   body:`<p>We pitched Odiseja in a 28-slide deck built as a story in its own right, moving from the size of the opportunity to the forest floor and back to LVM’s ambition.</p>
   <div class="cs-figs key"><div><b>$271B</b><span>travel experiences market, $342B by 2029</span></div><div><b>46%</b><span>of trail visitors come from abroad</span></div><div><b>&lt;1%</b><span>of visitors buying a €2.99 book covers running costs</span></div></div>
   <ol class="cs-steps">${['The market','The challenge','The design opportunity','The experience','The evidence','The business case','The road to leadership'].map(t=>`<li>${t}</li>`).join('')}</ol>
   <p>Three benchmarks for what LVM could become: Santa Claus Village for story, Liseberg for seasons, Tivoli for reach.</p>
   <figure class="cs-card"><figcaption><b>Roadmap to 2036</b><span>Five stages, each earning the next</span></figcaption>
     <div class="cs-road">${['Decide','Pilot','Seasons','Audiences','Platform'].map((t,i)=>`<div><small>${i+1}</small><b>${t}</b></div>`).join('')}</div>
     <p class="cs-cap">Next editions grow the same system: seasonal books, books for other ages and new characters, so locals have a new chapter to come back for.</p></figure>`},

  {id:'takeaways',nav:'Takeaways',kicker:'Takeaways',title:'What we take into the next project.',
   tldr:'Walk in as the user. Keep observed and inferred apart. The best ideas merge two problems. Price is a question of trust. Design for the operator too.',
   body:`<div class="cs-learn key">
     <div><b>Start where the visitor starts.</b><span>Walking in as non-Latvian first-timers showed us where to look. The workshop, interviews and testing showed us what it meant.</span></div>
     <div><b>Keep the observed apart from the inferred.</b><span>Labelling what locals said about foreigners as hypotheses kept us honest.</span></div>
     <div><b>The best ideas merge two problems.</b><span>Navigation and story only worked once one carried the other.</span></div>
     <div><b>Price is a question of trust.</b><span>Testers didn’t object to €2.99. They objected to one more hidden fee.</span></div>
     <div><b>Design for the operator too.</b><span>A service that runs without a cast of actors is one LVM can keep running.</span></div>
   </div>`}
  ]
};


/* ───────── JOINT ───────── */
const J='img/joint/';
const ph=(src,alt,cls='')=>`<div class="phone ${cls}"><div class="phone-scr"><img src="${J}${src}.webp" alt="${alt}" loading="lazy"></div></div>`;
const shirt=(src,alt)=>`<div class="shirt"><div class="plane">${ph(src,alt)}<div class="pk"></div></div></div>`;
const jLogo=`<svg class="jt-logo" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 11C11 5 8 1 1 1c0 7 4 10 10 10z" fill="#2DA40A"/><path d="M13 11c0-6 3-10 10-10 0 7-4 10-10 10z" fill="#FF5A1F"/><path d="M11 13c0 6-3 10-10 10 0-7 4-10 10-10z" fill="#0E63CB"/><path d="M13 13c0 6 3 10 10 10 0-7-4-10-10-10z" fill="#2E90FA"/></svg>`;
const van=`<svg viewBox="0 0 64 36" aria-hidden="true"><rect x="2" y="6" width="36" height="22" rx="4" fill="#fff"/><path d="M38 12h12l10 9v7H38z" fill="#fff"/><path d="M42 15h7l6 6H42z" fill="#0E63CB"/><circle cx="14" cy="29" r="5" fill="#0B2A63" stroke="#fff" stroke-width="2.5"/><circle cx="50" cy="29" r="5" fill="#0B2A63" stroke="#fff" stroke-width="2.5"/><path d="M9 14h10M9 19h18" stroke="#2DA40A" stroke-width="3" stroke-linecap="round"/></svg>`;

/* survey donuts: proportions read off the original charts, so drawn without numbers */
function donut(parts){
  const R=42,C=2*Math.PI*R;let off=0;
  return `<svg viewBox="0 0 100 100" class="jt-donut" aria-hidden="true"><circle cx="50" cy="50" r="${R}" fill="none" stroke="var(--line)" stroke-width="14"/>${parts.map(([v,c],i)=>{const s=`<circle cx="50" cy="50" r="${R}" fill="none" stroke="${c}" stroke-width="14" stroke-dasharray="${(v/100*C).toFixed(1)} ${C.toFixed(1)}" stroke-dashoffset="${(-off/100*C).toFixed(1)}" transform="rotate(-90 50 50)" style="--i:${i}"/>`;off+=v;return s}).join('')}</svg>`;
}
const B='#0E63CB',G='#2DA40A',O='#FF5A1F';
const SURVEY=[
  ['Everyone','What do you identify as?',[[58,B],[28,G],[14,O]],[['Online shopper',B],['Online vendor',G],['Both',O]],''],
  ['Vendors','Have you lost customers simply because delivery cost too much?',[[69,B],[31,G]],[['Yes',B],['No',G]],'Most said yes'],
  ['Vendors','Does delivery cost decide whether a customer buys from you?',[[86,B],[14,G]],[['Yes',B],['No',G]],'Most said yes'],
  ['Shoppers','Would high delivery cost stop you buying from a vendor you like?',[[89,B],[11,G]],[['Yes',B],['No',G]],'Most said yes'],
  ['Shoppers','Would you split delivery with people near you buying from the same vendor?',[[100,B]],[['Yes',B]],'Everyone said yes'],
  ['Vendors','Would you consider bulk delivery to customers in the same location?',[[100,B]],[['Yes',B]],'Everyone said yes']
];

const joint={
  id:'joint', ready:true,
  title:'Joint: Split the delivery bill',
  short:'Joint',
  cats:['Product design','Research'],
  tag:'Product design · Delivery app, Nigeria',
  blurb:'A mobile app that lets online shoppers in the same area share one delivery, and one delivery bill.',
  theme:'--fo:#0B2A63;--li:#8BE36A;--cr:#E6F0FF;--la:#CFE0FF;--or:#FF5A1F;--te:#0E63CB',
  cover:`<div class="cover jt-cover"><b>${jLogo}joint</b>${ph('home','')}</div>`,
  hero:`<div class="cs-hero jt-hero">
      <div class="cs-hero-copy">
        <span class="cs-badge">Product design</span>
        <h1><span>${jLogo}joint</span><em>Split the delivery bill</em></h1>
        <p>A mobile app that lets online shoppers in the same area share one delivery, and one delivery bill.</p>
      </div>
      <div class="jt-hero-phones one">${ph('home','Joint home screen: open delivery batches near you, with seats left and the split price')}<span class="jt-chip c1">🤝 Join a batch</span><span class="jt-chip c3">📦 Split the delivery</span></div>
      <div class="jt-road" aria-hidden="true"><i></i><span class="jt-van">${van}</span></div>
    </div>`,
  meta:[['Project','Personal project'],['Category','Delivery and logistics, Nigeria'],['Platform','Mobile app, iOS and Android'],['Duration','3 months, 2023']],
  sections:[
  {id:'overview',nav:'Overview',kicker:'Overview',title:'Shopping went online. The delivery bill came with it.',
   tldr:'After lockdown, Nigerians shopped online from vendors anywhere in the country, and delivery often cost as much as the product. Joint lets vendors open delivery batches so shoppers in the same area split one bill.',
   body:`<p>When the pandemic closed Nigeria’s markets, shopping moved to Instagram, WhatsApp and online stores. Buyers could suddenly order from a vendor in any state. Then the delivery fee arrived, often bigger than the thing they had bought.</p>
   <p>Joint is a mobile app built around one idea: if several people near each other are buying from the same vendor, they should not each pay for a separate trip. Vendors open a <b>delivery batch</b>, shoppers join it, and the cost is split.</p>
   <div class="cs-figs key"><div><b>81%</b><span>rise in online shopping in Nigeria</span></div><div><b>6</b><span>survey questions to vendors and shoppers</span></div><div><b>100%</b><span>of shoppers asked would split delivery</span></div><div><b>4</b><span>core flows designed and tested</span></div></div>
   <div class="cs-chips"><span>Secondary research</span><span>Social listening</span><span>Survey</span><span>Interviews</span><span>Personas</span><span>Empathy maps</span><span>Competitor analysis</span><span>How Might We</span><span>Storyboarding</span><span>UI design</span><span>Usability testing</span></div>`},

  {id:'problem',nav:'The problem',kicker:'Chapter 1',title:'When delivery costs more than the dress.',
   tldr:'E-commerce grew fast after lockdown, but delivery from a vendor in another state was so expensive that shoppers abandoned carts and vendors lost sales.',
   body:`<p>Before the pandemic, most Nigerians bought what they needed at the market. Lockdown kept buyers at home and sellers away from their stalls, and online shopping rose by 81% across the country.</p>
   <figure class="jt-sign key"><img src="${J}sign.webp" alt="A handwritten cardboard sign held up outdoors: Stop pricing delivery fees! Sellers don’t have a say over it!!!"><figcaption>The problem, as it was being shared online.</figcaption></figure>
   <p>Growth brought new problems: paying for goods, and getting them from vendor to buyer. The second one hurt most. A shopper in Abuja can now buy from a vendor in Lagos, but nobody has solved who pays to move the parcel 750 km, and how much.</p>
   <figure class="cs-card key" data-seen><figcaption><b>One real order, posted on Twitter</b><span>What a shopper paid for the product, and what they paid to get it</span></figcaption>
     <div class="jt-receipt">
       <div><span>Product</span><i style="--w:47.6%"></i><b>₦3,500</b></div>
       <div class="hot"><span>Delivery</span><i style="--w:52.4%"></i><b>₦3,850</b></div>
     </div><p class="cs-cap">Delivery was 110% of the price of the product.</p></figure>
   <blockquote class="cs-hmw"><small>The problem</small>Customers can now buy from any vendor, wherever they are. Nobody is managing what it costs to bring the goods from the vendor’s location to theirs.</blockquote>`},

  {id:'research',nav:'Research',kicker:'Chapter 2',title:'Listening on the timeline, then asking directly.',
   tldr:'Social listening showed the frustration was everywhere. A survey confirmed it: most vendors had lost sales to delivery cost, and every shopper asked would split delivery with neighbours. Two interviews put faces on the numbers.',
   body:`<h3>The problem, as seen on the streets of Instagram and Twitter</h3>
   <p>The first step was simply to read what people were already saying. Shoppers and vendors were posting about delivery fees every day, with jokes, complaints and the odd cry for help.</p>
   <div class="jt-tweets key">
     ${['Product 3500, <b>delivery fee</b> 3850. Shey you dey whine me ni oh 😂','<b>Delivery fee</b> is the thief of joy','Buying 20 agbalumo for 2k and paying the same amount as <b>delivery fee</b> 😳','The hike in the price of fuel is alarming… Vendors are suffering. Dispatch riders’ <b>fee</b> keeps increasing, but we can’t blame them. Customers lament that they can’t pay <b>delivery fee</b>. How do we make sales 😩','<b>Delivery fee</b> con expensive pass the product wey I one buy','What’s something you really detest paying for? <em>“Delivery fee.”</em>']
       .map((t,i)=>`<div style="--r:${[-1.5,1,-.5,1.2,-1,.6][i]}deg"><p>${t}</p><small>${i===3?'A vendor':'A shopper'} on Twitter</small></div>`).join('')}
   </div>
   <h3>Six questions</h3>
   <p>A short survey went to online vendors and shoppers. The answers pointed the same way from both sides of the sale.</p>
   <div class="jt-survey key">
     ${SURVEY.map(([who,q,parts,leg,head])=>`<figure><small>${who}</small><b>${q}</b><div class="jt-dn">${donut(parts)}${head?`<em>${head}</em>`:''}</div><ul>${leg.map(([l,c])=>`<li style="--c:${c}">${l}</li>`).join('')}</ul></figure>`).join('')}
   </div>
   <p class="cs-cap">Proportions are read from the original survey charts.</p>
   <h3>Two conversations</h3>
   <div class="jt-quotes key">
     <figure class="v"><small>Online vendor · thrift clothing, Abuja</small><blockquote>“For customers outside Abuja, the delivery charges are usually high. I have had customers forgo their purchase because the delivery cost was too high.”</blockquote></figure>
     <figure class="s"><small>Online shopper · student, Abuja</small><blockquote>“I purchased a product that cost me ₦2,000. The delivery charge was ₦2,500. Paying that for a ₦2,000 product did not sit right with me, so I kept postponing it.”</blockquote><p class="jt-stamp">The fee was never paid, and nothing more was bought from that vendor.</p></figure>
   </div>`},

  {id:'define',nav:'Define',kicker:'Chapter 3',title:'Two sides of the same parcel.',
   tldr:'Two personas, a budget-conscious student and a Lagos business owner, framed the problem from both ends. A look at DHL, FedEx, GIG Logistics and Jumia showed nobody making delivery cheaper by sharing it. Five How Might We questions led to one strategy.',
   body:`<div class="jt-personas key">
     <div class="s"><small>The shopper</small><b>Treasure, 21</b><span>Engineering student in Enugu and Instagram content creator, on a tight budget, buying from several vendors at once.</span><q>I spend so much money on just delivery charges.</q><dl><dt>Frustrations</dt><dd>Delivery sometimes costs more than the product. She can’t stockpile because she needs products quickly for her content.</dd><dt>Goals</dt><dd>Shop from as many vendors as she wants without paying “a tooth and a nail” for delivery.</dd></dl></div>
     <div class="v"><small>The vendor</small><b>Fayemi, 28</b><span>Imports beauty products, with a stall in Lagos’s Balogun Market and a large online customer base.</span><q>Customers abandon their purchase when they see the shipping cost.</q><dl><dt>Frustrations</dt><dd>Customers outside Lagos switch to vendors near them. Many don’t want to stockpile, so bulk orders don’t help.</dd><dt>Goals</dt><dd>Sell more outside Lagos and keep customers happy with cheaper delivery options.</dd></dl></div>
   </div>
   <div class="cs-duo"><div class="orange"><small>Pains, from the empathy maps</small><b>High delivery cost, broken budgets</b><span>Shopping across several vendors gets very expensive, and sticking to a budget gets hard.</span></div><div class="lilac"><small>Gains</small><b>Fair delivery, fast</b><span>Saving money on delivery, a good shopping experience, and getting goods quickly.</span></div></div>
   <h3>What the delivery market already offered</h3>
   <div class="jt-comp">
     ${[['DHL','Trusted, reliable, wide coverage','Expensive next to local couriers'],['FedEx','Well known, reliable, wide coverage','Expensive next to other services'],['GIG Logistics','Local, good reputation, low cost','Less coverage than global brands'],['Jumia','E-commerce with cheaper delivery','Limited range of products and vendors']]
       .map(([n,s,w])=>`<div><b>${n}</b><p class="ok">${s}</p><p class="no">${w}</p></div>`).join('')}
   </div>
   <p>Every option made delivery faster, safer or wider. None made it cheaper by letting people share it. Joint would work on top of these couriers, not against them.</p>
   <h3>How might we…</h3>
   <div class="jt-hmw">
     <div class="c"><small>For shoppers</small><p>…find vendors with cheaper delivery that is still efficient?</p><p>…manage delivery cost when buying from several vendors?</p><p>…stick to a budget and still get what we need?</p></div>
     <div class="v"><small>For vendors</small><p>…offer customers competitive delivery at a lower cost?</p><p>…reach more customers by offering cheaper delivery?</p><p>…make delivery budget-friendly for our customers?</p></div>
   </div>
   <div class="jt-strat key">
     ${[['💼','Business goal','Affordable delivery for online vendors and customers'],['📋','Core task','Find a vendor, split the delivery charge, pay'],['📱','Platform','Mobile app for iOS and Android'],['👥','Users','Vendors and shoppers aged 15 to 60'],['✅','Success metric','A budget-friendly delivery cost'],['🧑🏾‍💻','Model','Software as a service']]
       .map(([e,k,v])=>`<div><i>${e}</i><small>${k}</small><b>${v}</b></div>`).join('')}
   </div>`},

  {id:'concept',nav:'Concept',kicker:'Chapter 4',title:'One van, four parcels, one bill split four ways.',
   tldr:'Vendors on any platform open a delivery batch for customers in the same area. Shoppers join with a code and split the fee. A storyboard followed Treasure from Instagram to the pickup station.',
   body:`<p>The idea is simple enough to fit on a receipt. Vendors, on whatever platform they sell, open <b>delivery batches</b> for customers in the same location. Customers join a batch and split the delivery bill between them.</p>
   <figure class="cs-card key" data-seen><figcaption><b>The same trip, paid once or shared</b><span>The batch shown in the designs: a 4-person batch to GIGM Utako, Abuja</span></figcaption>
     <div class="jt-split">
       <div class="row"><span>Alone</span><div class="bar one"><i>₦4,000</i></div></div>
       <div class="row"><span>In a batch</span><div class="bar four">${[1,2,3,4].map(n=>`<i style="--n:${n}">₦1,000</i>`).join('')}</div></div>
     </div><p class="cs-cap">Each shopper in a full 4-person batch pays a quarter.</p></figure>
   <h3>Take a walk with Treasure</h3>
   <ol class="jt-story">
     ${[['📱','Finds a dress on Instagram','The vendor uses Joint for deliveries.'],['🔎','Searches for a batch','Others near her have bought from the same vendor.'],['🤝','Joins and pays her share','Order number, address, card. Done.'],['📦','Gets tracking updates','The vendor packs the batch and Joint updates everyone in it.'],['🎉','Collects at a pickup station','Far cheaper than paying alone. She starts choosing vendors who use Joint.']]
       .map(([e,t,d])=>`<li><i>${e}</i><b>${t}</b><span>${d}</span></li>`).join('')}
   </ol>`},

  {id:'design',nav:'The app',kicker:'Chapter 5',title:'Four flows, two kinds of user.',
   tldr:'Vendors create a batch and share its code. Shoppers find their vendor by ID, pick a batch to their area and pay their share. Everyone can track the batch and message the vendor, and any shopper can switch to a business account.',
   body:`<div class="jt-flow key">
     <div class="jt-flow-copy"><small>01 · Vendors</small><h3>Create a batch dispatch</h3><p>A vendor sets how many people share the batch, the state, the area and a pickup point. Joint returns a batch code to share with customers, who can also find open batches on the vendor’s page.</p></div>
     <div class="jt-stage cream" data-seen>${[['vendor-home','Tap Create Batch Dispatch','Vendor home with a Create Batch Dispatch card'],['create-batch','Fill in four fields','Create batch delivery form: 4 people, Federal Capital Territory, Abuja, pickup at GIGM Utako'],['batch-created','Share the batch code','Batch creation successful, with batch code FCT3045 and a Share link button']]
       .map(([s,c,a],i)=>`<figure style="--i:${i}">${ph(s,a)}<figcaption><b>${i+1}</b>${c}</figcaption></figure>`).join('')}</div>
   </div>
   <div class="jt-flow key">
     <div class="jt-flow-copy"><small>02 · Shoppers</small><h3>Join a batch dispatch</h3><p>After buying anywhere online, a shopper finds the vendor by their unique ID, picks an open batch going to their area, sees their share of the fee and pays.</p></div>
     <figure class="jt-video"><video src="${J}join-flow.mp4" poster="${J}join-flow-poster.webp" autoplay muted loop playsinline preload="metadata" aria-label="Screen recording of the join flow: find the vendor, pick a batch, see your share, check out, pay, done"></video></figure>
   </div>
   <div class="jt-flow key">
     <div class="jt-flow-copy"><small>03 · Everyone</small><h3>Track the parcel and message the vendor</h3><p>Shoppers follow the batch from “ongoing” to “at the dispatch location”. Once it is out for delivery, they can message the vendor directly to confirm where their parcel is.</p></div>
     <div class="jt-stage green one" data-seen><figure style="--i:0">${ph('track','Track your batch: timeline from ongoing batch to parcel at the dispatch location, with a message button for the vendor')}</figure>
       <ul class="jt-legend"><li><i></i>Ongoing batch</li><li><i></i>Batch complete</li><li><i></i>Preparing parcel for dispatch</li><li><i></i>Parcel at the dispatch location</li></ul></div>
   </div>
   <div class="jt-flow key">
     <div class="jt-flow-copy"><small>04 · Everyone</small><h3>Customer and business profiles</h3><p>Plenty of shoppers sell too. Any customer can upgrade to a business account to open batches for their own store, and still join other vendors’ batches.</p></div>
     <div class="jt-stage blue" data-seen>${[['setup-business','Set up the business','Setup business account form'],['id-verify','Verify your ID','Identity verification sheet asking for a government-issued ID'],['vendor-profile','Open your own batches','Vendor profile listing available batch deliveries, 2 of 4 filled']]
       .map(([s,c,a],i)=>`<figure style="--i:${i}">${ph(s,a)}<figcaption><b>${i+1}</b>${c}</figcaption></figure>`).join('')}</div>
   </div>`},
  {id:'testing',nav:'Testing',kicker:'Chapter 6',title:'A vendor and a student talk it through.',
   tldr:'Two people from the target audience tested the create and join flows. Vendors wanted fixed dispatch dates and a cap for large orders; shoppers wanted an arrival estimate. The batch screen gained a dispatch date and a 2.5 kg weight limit.',
   body:`<p>Testing focused on the two flows that matter most: creating a batch (vendor) and joining one (shopper). Each tester talked through the design as they used it.</p>
   <div class="cs-duo"><div class="lilac"><small>Tester 1</small><b>A business vendor</b><span>Walked through creating and sharing a batch.</span></div><div class="lime"><small>Tester 2</small><b>A student shopper</b><span>Walked through finding a vendor and joining a batch.</span></div></div>
   <ol class="cs-big key">
     <li><div><b>Vendors run on schedules.</b><p>They wanted a set dispatch date for each batch so they could plan the rest of the business around it.</p></div></li>
     <li><div><b>Big orders break the split.</b><p>One customer with a heavy order makes an equal split unfair for everyone else in the batch.</p></div></li>
     <li><div><b>Shoppers want to know when.</b><p>Saving money was not enough on its own. They wanted an estimated time of arrival.</p></div></li>
   </ol>
   <figure class="jt-ba key"><div><small>Before testing</small><img src="${J}before.webp" alt="Batch FCT3045 sheet before testing: pickup location, batch delivery cost ₦4,000 and split delivery cost ₦1,000"></div><i>→</i><div><small>After testing</small><img src="${J}after.webp" alt="Batch FCT3045 sheet after testing: adds a dispatch date and an order weight rule of 2.5 kg or less per order"></div></figure>
   <div class="cs-fix">
     ${[['Vendors need to plan dispatch','Every batch carries a pre-scheduled dispatch date',true],['Large orders make the split unfair','Each slot has a 2.5 kg limit; heavier orders pay for an extra slot',true],['Shoppers want an arrival estimate','The dispatch date on each batch tells shoppers when it leaves']]
       .map(([a,b,d])=>`<div><span>${a}</span><i>→</i><b>${b}${d?' <em>Done</em>':''}</b></div>`).join('')}
   </div>`},

  {id:'limits',nav:'Open questions',kicker:'Looking back',title:'The courier problem Joint doesn’t solve.',
   tldr:'Joint still relies on third-party couriers, and cheaper shared deliveries cut into their profit. That dependency is the biggest open question.',
   body:`<p class="cs-honest key"><b>The biggest limit.</b> Joint still depends on third-party logistics companies to move the goods. Batching makes delivery cheaper for shoppers, which also means less profit per parcel for those couriers. A version of Joint that lasts would need a deal that works for them too.</p>`}
  ]
};

/* ═════════ CASE 3: SMART MENU AI (restaurant side) ═════════ */
const S='img/smartmenu/';
const pin=(x,y,n)=>`<i class="sm-pin" style="left:${x}%;top:${y}%">${n}</i>`;
/* laptop mockup: shows the top 16:10 of a 1440-wide screen */
const lap=(src,alt,pins='',cls='')=>`<div class="sm-lap ${cls}"><div class="sm-lap-scr"><div class="sm-lap-view"><img src="${S}${src}.webp" alt="${alt}" loading="lazy">${pins}</div></div><div class="sm-lap-base"></div></div>`;
const panel=(src,alt,cls='')=>`<figure class="sm-panel ${cls}"><img src="${S}${src}.webp" alt="${alt}" loading="lazy"></figure>`;
const pinList=items=>`<ol class="sm-pins">${items.map((t,i)=>`<li><i>${i+1}</i><span>${t}</span></li>`).join('')}</ol>`;
const pill=(t,c)=>`<span class="sm-pill ${c}">${t}</span>`;
const smWord=`<img class="sm-word" src="${S}wordmark.png" alt="smartmenu">`;
const smWordW=`<img class="sm-word" src="${S}wordmark-white.png" alt="smartmenu">`;

const smartmenu={
  id:'smartmenu', ready:true,
  title:'Smart Menu AI: The restaurant side',
  short:'Smart Menu AI',
  cats:['Product design'],
  folder:'#A8DEDA',
  tag:'Product design · Dado Foods',
  blurb:'Digitising menus and order management for restaurants.',
  theme:'--fo:#084F61;--li:#F3DF4D;--cr:#FFFBE0;--la:#D5EEEC;--or:#03918B;--te:#03918B',
  cover:`<div class="cover sm-cover"><b>${smWordW}</b>${lap('dashboard','')}</div>`,
  hero:`<div class="cs-hero sm-hero">
      <div class="cs-hero-copy">
        <span class="cs-badge">Product design</span>
        <h1><span class="sm-title"><svg class="lt" role="img" aria-label="Smart Menu AI" viewBox="6 -750 5964 1000" style="width:5.964em"><path d="M531 -468C526 -595 432 -686 264 -686C102 -686 21 -601 21 -482C21 -398 61 -350 132 -318C179 -297 232 -285 314 -267C397 -249 417 -222 417 -183C417 -124 370 -89 288 -89C199 -89 142 -131 140 -199H6C9 -50 123 23 287 23C442 23 552 -42 552 -188C552 -282 506 -323 448 -349C399 -371 326 -389 251 -407C177 -425 148 -449 148 -491C148 -541 189 -569 267 -569C351 -569 392 -536 399 -468ZM1285 0V-341C1285 -433 1216 -505 1117 -505C1055 -505 1011 -481 984 -427C946 -484 914 -505 847 -505C782 -505 736 -485 703 -420V-492H581V0H711V-299C711 -363 738 -395 790 -395C847 -395 868 -375 868 -296V0H998V-294C998 -354 1033 -399 1081 -399C1127 -399 1158 -357 1158 -298V0ZM1625 -187C1624 -129 1574 -80 1507 -80C1466 -80 1444 -98 1444 -135C1444 -177 1468 -198 1542 -212C1590 -221 1613 -228 1626 -241ZM1756 0V-311C1756 -435 1702 -505 1546 -505C1388 -505 1332 -434 1330 -332H1451C1457 -376 1481 -405 1540 -405C1591 -405 1623 -386 1623 -354C1623 -320 1605 -307 1540 -298C1409 -280 1314 -264 1314 -122C1314 -42 1366 13 1478 13C1544 13 1596 -10 1627 -44C1628 -29 1631 -12 1635 0ZM1935 0V-256C1935 -335 1974 -375 2054 -375C2066 -375 2078 -374 2090 -372V-505H2073C2020 -505 1970 -499 1927 -433V-492H1805V0ZM2397 -196C2397 -135 2373 -100 2321 -100C2268 -100 2246 -136 2246 -198V-400H2518V-492H2246V-625H2118V-185C2118 -79 2175 13 2319 13C2458 13 2518 -80 2518 -184V-324H2397ZM3437 0V-664H3237L3117 -177L2997 -664H2793V0H2922V-453L3045 0H3183L3307 -455V0ZM3606 -294C3611 -362 3654 -402 3706 -402C3757 -402 3805 -367 3807 -294ZM3941 -212C3941 -407 3861 -505 3710 -505C3559 -505 3472 -407 3472 -255C3472 -77 3554 13 3718 13C3823 13 3904 -44 3934 -145H3800C3791 -111 3754 -90 3712 -90C3648 -90 3606 -138 3602 -212ZM4424 0V-341C4424 -448 4355 -505 4261 -505C4182 -505 4132 -475 4102 -420V-492H3978V0H4108V-282C4108 -357 4141 -395 4209 -395C4271 -395 4293 -374 4293 -298V0ZM4916 0V-492H4787V-208C4787 -143 4752 -96 4686 -96C4631 -96 4603 -126 4603 -188V-492H4473V-168C4473 -60 4542 13 4640 13C4708 13 4759 -13 4793 -69V0ZM5574 -251H5405L5490 -515H5491ZM5807 0 5573 -664H5412L5175 0H5322L5369 -137H5614L5656 0ZM5969 0V-664H5830V0Z"/></svg></span><em>The restaurant side</em></h1>
        <p>Digitising menus and order management for restaurants.</p>
      </div>
      <div class="sm-hero-lap">${lap('dashboard','Smart Menu restaurant dashboard: total scans, total orders and total revenue, with recent orders and available menus')}<span class="sm-chip c1">🧾 New order · Table 2</span><span class="sm-chip c2">${pill('Preparing','or')}</span></div>
    </div>`,
  meta:[['Client','Dado Foods'],['Product','Smart Menu AI'],['Focus','Restaurant dashboard'],['Platform','Web, desktop']],
  sections:[
  {id:'nutshell',nav:'In a nutshell',kicker:'In a nutshell',title:'A digital menu for diners. A control room for restaurants.',
   tldr:'Smart Menu AI lets diners scan a digital code at their table to order and pay from their phone. Behind it sits a dashboard where restaurants manage menus, tables, orders, delivery, stock and promotions. This case study is about that dashboard.',
   body:`<p>Smart Menu AI is a digital ordering platform for restaurants, built for Dado Foods. Guests scan a code on their table, browse the menu, order and pay from their phone, without waiting for a waiter or a paper menu.</p>
   <p class="key">Every one of those orders lands in a dashboard. That is where restaurants manage their menus, tables and incoming orders, and, as the product grew, their delivery riders, their stock and their promotions. This case study is about that side: the tools restaurants use to run the service.</p>`},

  {id:'problem',nav:'The problem',kicker:'The problem',title:'Restaurants run on minutes. Their tools waste them.',
   tldr:'Guests wait for menus and for someone to take their order, menu changes mean reprinting, offers are hard to promote and delivery is run on the side. Each of these slows service down and costs money.',
   body:`<p>In a busy restaurant, a few minutes decide whether a table turns over or sits waiting. Yet much of the work still runs on paper and memory:</p>
   <ul class="sm-list key">
     <li>Guests wait to be handed a menu, then wait again for someone to take the order.</li>
     <li>Orders are written down by hand and carried to the kitchen, where they can be misread.</li>
     <li>A new dish or a new price means printing the menus again.</li>
     <li>A weekend special or a happy hour has nowhere to live on a printed menu.</li>
     <li>Delivery orders are juggled over phone calls and chats.</li>
   </ul>
   <p>Each of these adds a little delay. Together they slow service down and cost the restaurant both happy guests and revenue.</p>`},

  {id:'vision',nav:'The vision',kicker:'The vision',title:'Let the guest’s phone take the order. Give the restaurant one place to run everything else.',
   tldr:'The guest’s phone becomes the menu and the order pad. The restaurant gets a single dashboard for its daily operations, from menus and orders to delivery, stock and promotions.',
   body:`<p>The idea started with the guest. Scan the code on the table, see the menu with photos, order, pay. No waiting for a menu, no flagging down a waiter.</p>
   <p class="key">But the bigger goal was on the other side of the counter: a <b>restaurant operating platform</b>. One dashboard where the owner sets up the menu before opening, the manager follows orders through the rush, and the day’s numbers add up on their own.</p>
   <blockquote class="cs-hmw key"><small>The design goal</small>Powerful enough to run a restaurant, simple enough to use in the middle of a dinner rush.</blockquote>`},

  {id:'users',nav:'The users',kicker:'Understanding the restaurant',title:'What restaurant owners needed.',
   tldr:'Restaurant owners wanted faster table turnover, menus they could update in minutes, a clear view of their sales and tools simple enough for busy staff.',
   body:`<p>The client’s requirements document set out what the platform had to do. Seen from the restaurant’s side, it came down to four needs:</p>
   <div class="sm-needs key">
     ${[['⏱️','Faster table turnover','Less time between a guest sitting down and food reaching the table.'],['✏️','Easy menu updates','Change a price or add a dish in minutes, with no reprinting.'],['📈','A clear view of sales','Know how today is going without adding up receipts.'],['👌🏾','Simple tools','Screens staff can use mid-shift without training.']]
       .map(([e,b,s])=>`<div><i>${e}</i><b>${b}</b><span>${s}</span></div>`).join('')}
   </div>
   <p>The dashboard was organised around those needs, with one section in the sidebar for each job: <b>Dashboard, Orders, Menu, Tables, Delivery, Inventory and Marketing</b>.</p>`},

  {id:'dashboard',nav:'The dashboard',kicker:'Designing the restaurant dashboard',title:'Built around how a restaurant actually works.',
   tldr:'The dashboard opens on scans, orders and revenue. Orders move from received to served with one dropdown. Menus are edited in minutes, with AI-generated dish photos. Every table gets its own digital code, so orders arrive knowing where to go.',
   body:`<p>The home screen answers the first question of every shift: how is today going? It shows the day’s scans, orders and revenue, updated with every new scan and order, beside the latest orders and the menus that are live.</p>
   <h3>Orders</h3>
   <p>Orders arrive in real time. Opening one slides in its details (the table, each dish and any changes the guest asked for) and a single status that staff move from <b>received</b> to <b>preparing</b>, <b>ready</b> and <b>served</b>. The guest sees the same status on their phone.</p>
   <div class="sm-stage mi key" data-seen>${lap('orders','Order history with status pills for received, preparing, ready and served orders')}</div>
   <h3>Menu</h3>
   <p>Restaurants can run several menus at once, like a lounge menu or a Friday special, and add a dish with its price, prep time and photo. No food photographer? AI can generate the photo. Restaurants can even upload the menu they already have and get it back as a digital menu, ready to edit.</p>
   <div class="sm-stage dk key" data-seen>${lap('menus','Menus list with item counts and a digital code for each menu')}</div>
   <h3>Tables</h3>
   <p>Each table gets its own digital code and a printable card with the restaurant’s logo and the table number. Because the code knows the table, every order arrives already tagged with where it needs to go.</p>
   <div class="sm-stage mi sm-qr key" data-seen><img src="${S}placard.webp" alt="Printable table card: The First-place Restaurant, Table 05, Scan for Menu, a digital code and Powered by smartmenu" loading="lazy"></div>`},

  {id:'expanding',nav:'Expanding',kicker:'Expanding the platform',title:'From taking orders to running the business.',
   tldr:'As the product grew, the dashboard gained in-house delivery with riders, inventory that updates itself from orders, and ads that appear inside the digital menu.',
   body:`<p>As the product evolved, more of the restaurant’s day moved into the dashboard, through three new sections.</p>
   <h3>Delivery</h3>
   <p>Restaurants with their own riders set delivery zones and fees, add riders, assign orders and track each one to the door, without a third-party delivery app.</p>
   <div class="sm-stage mi key" data-seen>${lap('delivery-orders','Delivery orders with status, address, assigned rider and ETA')}</div>
   <h3>Inventory</h3>
   <p>Each dish is linked to a recipe, so every order deducts its ingredients from stock. Low stock triggers an alert, and the analysis shows the margin on every menu item.</p>
   <div class="sm-stage dk key" data-seen>${lap('inventory-analysis','Inventory analysis with inventory value, potential profit and margin per menu item')}</div>
   <h3>Marketing</h3>
   <p>Restaurants create promotions and events that show up inside the digital menu, right where guests are deciding what to order.</p>
   <div class="sm-stage mi key" data-seen>${lap('marketing-full','Marketing page listing promotions and events, each active, scheduled or deactivated')}</div>`}
  ]
};

joint.folder=joint.folder||'#C8D6FF';
window.CASES=[
  odiseja,
  smartmenu,
  {id:'plot1792',ready:false,title:'Plot 1792: Luxury suites website',short:'Plot 1792',tag:'Website design · Serviced apartments, Abuja',cats:['Website design'],folder:'#EBDDC5',
   cover:`<div class="cover pl-cover"><b>Plot 1792</b><div class="sm-lap"><div class="sm-lap-scr"><div class="sm-lap-view"><img src="img/plot1792/desktop.webp" alt=""></div></div></div></div>`},
  joint
];
})();
