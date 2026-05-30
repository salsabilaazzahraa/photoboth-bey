/* ============================================================
   PHOTOBOOTH BEY V4 — app.js
   + Childhood photos B&W at bottom of strip
   + 2-word captions with varied fonts/colors
   + Rich BG patterns
   + Single date bottom, no badge numbers, no rocket
   ============================================================ */
'use strict';

/* ─── 2-WORD CAPTIONS with style data ──── */
const CAPS = {
  vibe: [
    { text:'love u',      font:'Playfair Display', style:'italic', color:'#f9a8d4', shadow:'#be185d' },
    { text:'stay soft',   font:'Caveat',            style:'normal', color:'#93c5fd', shadow:'#1d4ed8' },
    { text:'ur mine',     font:'Bebas Neue',         style:'normal', color:'#fde68a', shadow:'#b45309' },
    { text:'miss u',      font:'Cormorant Garamond', style:'italic', color:'#c4b5fd', shadow:'#5b21b6' },
    { text:'only u',      font:'Syne',               style:'normal', color:'#86efac', shadow:'#15803d' },
    { text:'be mine',     font:'Playfair Display',   style:'italic', color:'#fca5a5', shadow:'#991b1b' },
    { text:'ur world',    font:'Caveat',             style:'normal', color:'#67e8f9', shadow:'#0e7490' },
    { text:'dream on',    font:'Bebas Neue',          style:'normal', color:'#fdba74', shadow:'#c2410c' },
  ],
  cute: [
    { text:'happy bey',   font:'Caveat',             style:'normal', color:'#f9a8d4', shadow:'#be185d' },
    { text:'so cute',     font:'Playfair Display',   style:'italic', color:'#c4b5fd', shadow:'#5b21b6' },
    { text:'love this',   font:'Bebas Neue',          style:'normal', color:'#fde68a', shadow:'#92400e' },
    { text:'sweet day',   font:'Cormorant Garamond', style:'italic', color:'#86efac', shadow:'#166534' },
    { text:'shine on',    font:'Caveat',             style:'normal', color:'#93c5fd', shadow:'#1e40af' },
    { text:'you glow',    font:'Syne',               style:'normal', color:'#fca5a5', shadow:'#9f1239' },
    { text:'stay gold',   font:'Bebas Neue',          style:'normal', color:'#fde68a', shadow:'#b45309' },
    { text:'be real',     font:'Playfair Display',   style:'italic', color:'#d8b4fe', shadow:'#7c3aed' },
  ],
  bold: [
    { text:'main vibe',   font:'Bebas Neue',          style:'normal', color:'#fde68a', shadow:'#78350f' },
    { text:'slay day',    font:'Syne',               style:'normal', color:'#f9a8d4', shadow:'#9d174d' },
    { text:'no filter',   font:'Bebas Neue',          style:'normal', color:'#86efac', shadow:'#064e3b' },
    { text:'real one',    font:'Syne',               style:'normal', color:'#93c5fd', shadow:'#1e3a8a' },
    { text:'era shift',   font:'Playfair Display',   style:'italic', color:'#fdba74', shadow:'#9a3412' },
    { text:'core dump',   font:'Bebas Neue',          style:'normal', color:'#c4b5fd', shadow:'#4c1d95' },
    { text:'true self',   font:'Caveat',             style:'normal', color:'#fca5a5', shadow:'#7f1d1d' },
    { text:'new dawn',    font:'Cormorant Garamond', style:'italic', color:'#6ee7b7', shadow:'#065f46' },
  ],
};
const ALL_CAPS = [...CAPS.vibe,...CAPS.cute,...CAPS.bold];

/* ─── FRAME SHAPES ──────────────────────── */
const SHAPES = [
  { id:'rect-sm',    label:'kotak kecil',    w:380, h:460, r:8,   type:'rect' },
  { id:'rect-md',    label:'kotak medium',   w:420, h:510, r:12,  type:'rect' },
  { id:'rect-lg',    label:'kotak besar',    w:455, h:550, r:16,  type:'rect' },
  { id:'rounded-sm', label:'rounded kecil',  w:380, h:460, r:40,  type:'rect' },
  { id:'rounded-md', label:'rounded medium', w:415, h:510, r:65,  type:'rect' },
  { id:'rounded-lg', label:'rounded besar',  w:440, h:540, r:100, type:'rect' },
  { id:'oval-sm',    label:'oval kecil',     w:340, h:430, r:999, type:'oval' },
  { id:'oval-md',    label:'oval medium',    w:375, h:480, r:999, type:'oval' },
  { id:'oval-lg',    label:'oval besar',     w:415, h:530, r:999, type:'oval' },
];

/* ─── RICH BG PATTERNS ───────────────────── */
const BG_PATTERNS = [
  // Colorful / patterned backgrounds
  { id:'polka-pink',   label:'polka pink',    bg:['#fce7f3','#fbcfe8'], draw:(c,W,H)=>drawPolka(c,W,H,'#f9a8d4',.55,20) },
  { id:'polka-blue',   label:'polka blue',    bg:['#dbeafe','#bfdbfe'], draw:(c,W,H)=>drawPolka(c,W,H,'#93c5fd',.55,20) },
  { id:'polka-lav',    label:'polka lavender',bg:['#f5f3ff','#ede9fe'], draw:(c,W,H)=>drawPolka(c,W,H,'#c4b5fd',.55,20) },
  { id:'polka-yel',    label:'polka yellow',  bg:['#fefce8','#fef9c3'], draw:(c,W,H)=>drawPolka(c,W,H,'#fde047',.55,20) },
  { id:'polka-mint',   label:'polka mint',    bg:['#ecfdf5','#d1fae5'], draw:(c,W,H)=>drawPolka(c,W,H,'#6ee7b7',.55,20) },
  { id:'checker-pink', label:'checker pink',  bg:['#fce7f3','#fff'],   draw:(c,W,H)=>drawChecker(c,W,H,'#fbcfe8','#fff') },
  { id:'checker-blue', label:'checker blue',  bg:['#dbeafe','#fff'],   draw:(c,W,H)=>drawChecker(c,W,H,'#bfdbfe','#fff') },
  { id:'checker-lav',  label:'checker lav',   bg:['#f5f3ff','#fff'],   draw:(c,W,H)=>drawChecker(c,W,H,'#ddd6fe','#fff') },
  { id:'stripe-pink',  label:'stripe pink',   bg:['#fce7f3','#fff'],   draw:(c,W,H)=>drawStripe(c,W,H,'#f9a8d4','#fff',18) },
  { id:'stripe-blue',  label:'stripe blue',   bg:['#dbeafe','#fff'],   draw:(c,W,H)=>drawStripe(c,W,H,'#93c5fd','#fff',18) },
  { id:'stripe-lav',   label:'stripe lav',    bg:['#f5f3ff','#fff'],   draw:(c,W,H)=>drawStripe(c,W,H,'#c4b5fd','#fff',18) },
  { id:'stripe-diag',  label:'stripe diag',   bg:['#fce7f3','#fff'],   draw:(c,W,H)=>drawDiagStripe(c,W,H,'#f9a8d4','#fff',14) },
  { id:'grid-pink',    label:'grid pink',     bg:['#fff','#fff'],      draw:(c,W,H)=>drawGrid(c,W,H,'#f9a8d4',.5,24) },
  { id:'grid-blue',    label:'grid blue',     bg:['#fff','#fff'],      draw:(c,W,H)=>drawGrid(c,W,H,'#93c5fd',.5,24) },
  { id:'dots-red',     label:'dots red',      bg:['#fee2e2','#fff'],   draw:(c,W,H)=>drawPolka(c,W,H,'#fca5a5',.65,22) },
  { id:'dots-dark',    label:'dots dark',     bg:['#1e1b4b','#0f0c29'],draw:(c,W,H)=>drawPolka(c,W,H,'rgba(255,255,255,.12)',.8,18) },
  { id:'floral-pink',  label:'floral pink',   bg:['#fce7f3','#fff'],   draw:(c,W,H)=>drawFloral(c,W,H,'#f9a8d4','#fde68a') },
  { id:'floral-lav',   label:'floral lav',    bg:['#f5f3ff','#fff'],   draw:(c,W,H)=>drawFloral(c,W,H,'#c4b5fd','#fde68a') },
  { id:'wave-blue',    label:'wave blue',     bg:['#dbeafe','#bfdbfe'],draw:(c,W,H)=>drawWave(c,W,H,'#93c5fd') },
  { id:'wave-pink',    label:'wave pink',     bg:['#fce7f3','#fbcfe8'],draw:(c,W,H)=>drawWave(c,W,H,'#f9a8d4') },
  { id:'zigzag-yel',   label:'zigzag yellow', bg:['#fefce8','#fff'],   draw:(c,W,H)=>drawZigZag(c,W,H,'#fde047','#fff') },
  { id:'zigzag-pink',  label:'zigzag pink',   bg:['#fce7f3','#fff'],   draw:(c,W,H)=>drawZigZag(c,W,H,'#f9a8d4','#fff') },
  { id:'hearts-bg',    label:'hearts bg',     bg:['#fce7f3','#fff'],   draw:(c,W,H)=>drawHeartsBg(c,W,H,'#f9a8d4') },
  { id:'confetti-col', label:'confetti',      bg:['#fff','#f8f8ff'],   draw:(c,W,H)=>drawConfettiPat(c,W,H) },
  { id:'star-field',   label:'starfield',     bg:['#0f0c29','#1e1b4b'],draw:(c,W,H)=>drawStarField(c,W,H) },
  { id:'diamond-pink', label:'diamond pink',  bg:['#fce7f3','#fff'],   draw:(c,W,H)=>drawDiamond(c,W,H,'#f9a8d4') },
  { id:'diamond-blue', label:'diamond blue',  bg:['#dbeafe','#fff'],   draw:(c,W,H)=>drawDiamond(c,W,H,'#93c5fd') },
  { id:'retro-pop',    label:'retro pop',     bg:['#fff8e1','#fff'],   draw:(c,W,H)=>drawRetroPop(c,W,H) },
];

/* ─── FRAME THEMES ──────────────────────── */
const THEMES = [
  { id:'sky',      label:'sky blue',    h1:'#4facde',h2:'#1e88c8',f1:'#1e88c8',f2:'#1358a0',acc:'#fde68a',dot:['#fde68a','#f9a8d4','#86efac','#c4b5fd','#fdba74'] },
  { id:'pink',     label:'rosy pink',   h1:'#f9a8d4',h2:'#e879a4',f1:'#e879a4',f2:'#be185d',acc:'#fde68a',dot:['#fde68a','#86efac','#93c5fd','#c4b5fd','#fca5a5'] },
  { id:'lavender', label:'lavender',    h1:'#c4b5fd',h2:'#7c3aed',f1:'#7c3aed',f2:'#4c1d95',acc:'#fde68a',dot:['#fde68a','#f9a8d4','#86efac','#93c5fd','#fdba74'] },
  { id:'mint',     label:'mint green',  h1:'#86efac',h2:'#16a34a',f1:'#16a34a',f2:'#065f46',acc:'#fde68a',dot:['#fde68a','#f9a8d4','#93c5fd','#c4b5fd','#fdba74'] },
  { id:'sunset',   label:'sunset',      h1:'#fdba74',h2:'#ea580c',f1:'#ea580c',f2:'#9a3412',acc:'#fde68a',dot:['#fde68a','#f9a8d4','#86efac','#c4b5fd','#93c5fd'] },
  { id:'night',    label:'midnight',    h1:'#6366f1',h2:'#1e1b4b',f1:'#1e1b4b',f2:'#0f0c29',acc:'#fde68a',dot:['#fde68a','#f9a8d4','#86efac','#c4b5fd','#93c5fd'] },
  { id:'peach',    label:'peachy',      h1:'#fca5a5',h2:'#dc2626',f1:'#dc2626',f2:'#7f1d1d',acc:'#fde68a',dot:['#fde68a','#86efac','#93c5fd','#c4b5fd','#fdba74'] },
  { id:'ocean',    label:'ocean',       h1:'#22d3ee',h2:'#0e7490',f1:'#0e7490',f2:'#164e63',acc:'#fde68a',dot:['#fde68a','#f9a8d4','#86efac','#c4b5fd','#fdba74'] },
  { id:'retro',    label:'retro pop',   h1:'#facc15',h2:'#ca8a04',f1:'#7c3aed',f2:'#4c1d95',acc:'#fff',   dot:['#fff','#f9a8d4','#86efac','#93c5fd','#c4b5fd'] },
  { id:'blossom',  label:'blossom',     h1:'#fda4af',h2:'#e11d48',f1:'#e11d48',f2:'#9f1239',acc:'#fde68a',dot:['#fde68a','#c4b5fd','#86efac','#93c5fd','#fdba74'] },
  { id:'dark-rose',label:'dark rose',   h1:'#9f1239',h2:'#4c0519',f1:'#4c0519',f2:'#1a0008',acc:'#fda4af',dot:['#fda4af','#c4b5fd','#fde68a','#93c5fd','#86efac'] },
];

/* ─── AESTHETIC STICKERS (SVG canvas) ───── */
const STK_SETS = [
  { label:'✦ geometric', items:[
    {id:'star4',draw:stkStar4,label:'4pt star'},
    {id:'star6',draw:stkStar6,label:'6pt star'},
    {id:'heart',draw:stkHeart,label:'heart'},
    {id:'circle',draw:stkCircle,label:'ring'},
    {id:'bow',draw:stkBow,label:'ribbon'},
    {id:'cross',draw:stkCross,label:'plus'},
    {id:'moon',draw:stkMoon,label:'moon'},
    {id:'cloud',draw:stkCloud,label:'cloud'},
    {id:'bolt',draw:stkBolt,label:'bolt'},
    {id:'diam',draw:stkDiamond,label:'diamond'},
  ]},
  { label:'🌸 floral', items:[
    {id:'daisy',draw:stkDaisy,label:'daisy'},
    {id:'rose',draw:stkRose,label:'rose'},
    {id:'leaf',draw:stkLeaf,label:'leaf'},
    {id:'cherry',draw:stkCherry,label:'cherry'},
    {id:'sunf',draw:stkSunf,label:'sunflower'},
  ]},
  { label:'🎀 y2k', items:[
    {id:'clip',draw:stkClip,label:'clip'},
    {id:'film',draw:stkFilm,label:'film'},
    {id:'pin',draw:stkPin,label:'pin'},
    {id:'badge',draw:stkBadge,label:'badge'},
    {id:'pill',draw:stkPill,label:'capsule'},
    {id:'smiley',draw:stkSmiley,label:'smiley'},
    {id:'check',draw:stkCheck,label:'check'},
    {id:'wink',draw:stkWink,label:'wink'},
  ]},
  { label:'✨ sparkle', items:[
    {id:'sp1',draw:stkSpk1,label:'sparkle'},
    {id:'sp2',draw:stkSpk2,label:'burst'},
    {id:'sp3',draw:stkSpk3,label:'star8'},
    {id:'sp4',draw:stkSpk4,label:'comet'},
    {id:'sp5',draw:stkSpk5,label:'glitter'},
  ]},
];

const CORNERS = ['tl','tr','bl','br','ml','mr','tl2','tr2'];
let cornerCursor = 0;

/* ─── STATE ─────────────────────────────── */
let stream = null, shots = [], slot = 0, shooting = false;
let stripDataUrl = null; // simpan hasil render strip sebagai base64
let layout = 3, shapeId = 'rounded-md', bgPatId = 'polka-pink', themeId = 'sky';
let captionObj = CAPS.vibe[0];
let placedStickers = [];
let kidImages = [null,null,null,null]; // preloaded childhood photos
let rTimer = null;
let facingMode = 'user', hasBothCams = false;
let camTimerSecs = 0; // timer countdown sebelum foto

/* ─── INIT ──────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  drawBgCanvas();
  window.addEventListener('resize', drawBgCanvas);
  document.getElementById('todayDateTag').textContent = todayStr();
  document.getElementById('welcomeQuote').textContent = rnd(CAPS.vibe).text + ' 💙';
  document.getElementById('vibeQ').textContent = `"${rnd(CAPS.vibe).text}"`;
  buildShapeGrid();
  buildBgPatternGrid();
  buildFrameThemeGrid();
  buildCapPills('vibe');
  buildStickerPanel();
  buildThumbGrid();
  buildSlotDots();
  preloadKidPhotos();
});

/* ─── PRELOAD CHILDHOOD PHOTOS (dari base64 embed, tidak cross-origin) ── */
let kidPhotosReady = Promise.resolve();
function preloadKidPhotos() {
  // KID_B64 didefinisikan di js/kidphotos.js — data URI, tidak tainted
  const sources = (typeof KID_B64 !== 'undefined') ? KID_B64
    : ['assets/kid1.png','assets/kid2.png','assets/kid3.png','assets/kid4.png'];
  kidPhotosReady = Promise.all(sources.map((src, i) => new Promise(resolve => {
    const img = new Image();
    img.onload  = () => { kidImages[i] = img; resolve(); };
    img.onerror = () => { kidImages[i] = null; resolve(); };
    img.src = src;
  })));
}

/* ─── BACKGROUND CANVAS ─────────────────── */
function drawBgCanvas() {
  const cv = document.getElementById('bgCanvas');
  cv.width = window.innerWidth; cv.height = window.innerHeight;
  const ctx = cv.getContext('2d');
  const g = ctx.createLinearGradient(0,0,cv.width,cv.height);
  g.addColorStop(0,'#dbeeff'); g.addColorStop(.4,'#ede9fe');
  g.addColorStop(.7,'#fce7f3'); g.addColorStop(1,'#d1fae5');
  ctx.fillStyle=g; ctx.fillRect(0,0,cv.width,cv.height);
  const blobs=[{x:.1,y:.1,r:.3,c:'rgba(147,197,253,.18)'},{x:.85,y:.15,r:.25,c:'rgba(249,168,212,.2)'},{x:.5,y:.55,r:.35,c:'rgba(196,181,253,.15)'},{x:.15,y:.8,r:.28,c:'rgba(134,239,172,.18)'},{x:.88,y:.75,r:.3,c:'rgba(253,230,138,.2)'}];
  blobs.forEach(b=>{
    const bx=b.x*cv.width,by=b.y*cv.height,br=b.r*Math.min(cv.width,cv.height);
    const bg=ctx.createRadialGradient(bx,by,0,bx,by,br);
    bg.addColorStop(0,b.c);bg.addColorStop(1,'transparent');
    ctx.fillStyle=bg;ctx.fillRect(0,0,cv.width,cv.height);
  });
  ctx.fillStyle='rgba(79,172,222,0.05)';
  for(let x=0;x<cv.width;x+=28) for(let y=0;y<cv.height;y+=28){ctx.beginPath();ctx.arc(x,y,1.2,0,Math.PI*2);ctx.fill();}
}

/* ─── PAGE NAV ──────────────────────────── */
function go(id) {
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  const pg=document.getElementById(id);if(!pg)return;
  pg.classList.add('active');
  if(id==='pageEdit'){buildThumbGrid();schedRender();}
  window.scrollTo({top:0,behavior:'smooth'});
}

/* ─── LAYOUT ────────────────────────────── */
function pickLayout(n) {
  layout=n;
  document.querySelectorAll('.lay-card').forEach(c=>c.classList.toggle('selected',parseInt(c.dataset.n)===n));
  resetShots();
}

/* ─── SHAPE GRID ────────────────────────── */
function buildShapeGrid() {
  const g=document.getElementById('shapeGrid');if(!g)return;g.innerHTML='';
  SHAPES.forEach(sh=>{
    const d=document.createElement('div');
    d.className='shape-opt'+(sh.id===shapeId?' sel':'');d.dataset.id=sh.id;
    d.onclick=()=>{shapeId=sh.id;document.querySelectorAll('.shape-opt').forEach(e=>e.classList.toggle('sel',e.dataset.id===sh.id));schedRender();};
    const t=document.createElement('div');t.className='shape-thumb';t.style.width='50px';
    const isOval=sh.type==='oval';
    t.style.height=isOval?'64px':'56px';
    t.style.borderRadius=isOval?'50%':(sh.r>=90?'24px':sh.r+'px');
    d.appendChild(t);
    const lbl=document.createElement('p');lbl.className='shape-label';lbl.textContent=sh.label;d.appendChild(lbl);
    g.appendChild(d);
  });
}

/* ─── BG PATTERN GRID ───────────────────── */
function buildBgPatternGrid() {
  const g=document.getElementById('bgPatternGrid');if(!g)return;g.innerHTML='';
  BG_PATTERNS.forEach(bp=>{
    const cv=document.createElement('canvas');cv.width=58;cv.height=58;
    cv.className='bg-pat-opt'+(bp.id===bgPatId?' sel':'');cv.dataset.id=bp.id;cv.title=bp.label;
    const ctx=cv.getContext('2d');
    const gg=ctx.createLinearGradient(0,0,0,58);
    gg.addColorStop(0,bp.bg[0]);gg.addColorStop(1,bp.bg[1]);
    ctx.fillStyle=gg;ctx.fillRect(0,0,58,58);
    bp.draw(ctx,58,58);
    cv.onclick=()=>{bgPatId=bp.id;document.querySelectorAll('.bg-pat-opt').forEach(e=>e.classList.toggle('sel',e.dataset.id===bp.id));schedRender();};
    g.appendChild(cv);
  });
}

/* ─── FRAME THEME GRID ──────────────────── */
function buildFrameThemeGrid() {
  const g=document.getElementById('frameThemeGrid');if(!g)return;g.innerHTML='';
  THEMES.forEach(th=>{
    const d=document.createElement('div');d.className='frame-opt'+(th.id===themeId?' sel':'');d.dataset.id=th.id;
    d.onclick=()=>{themeId=th.id;document.querySelectorAll('.frame-opt').forEach(e=>e.classList.toggle('sel',e.dataset.id===th.id));schedRender();};
    d.innerHTML=`<div class="frame-color-preview" style="background:linear-gradient(135deg,${th.h1},${th.h2})"></div><span>${th.label}</span>`;
    g.appendChild(d);
  });
}

/* ─── CAPTION PILLS ─────────────────────── */
const PILL_COLORS = [
  ['#1e1b4b','#e0e7ff'],['#4c0519','#fce7f3'],['#064e3b','#d1fae5'],
  ['#451a03','#fef3c7'],['#1e3a5f','#dbeafe'],['#3b0764','#f3e8ff'],
  ['#1c1917','#f5f5f4'],['#0c4a6e','#e0f2fe'],
];
function buildCapPills(type) {
  const wrap=document.getElementById('capPills');if(!wrap)return;wrap.innerHTML='';
  const list=type==='all'?ALL_CAPS:(CAPS[type]||CAPS.vibe);
  list.forEach((c,i)=>{
    const [bg,fg]=PILL_COLORS[i%PILL_COLORS.length];
    const btn=document.createElement('button');
    btn.className='cpill'+(c===captionObj?' sel':'');
    btn.style.cssText=`background:${bg};color:${fg};font-family:'${c.font}',sans-serif;font-style:${c.style};font-size:1.05rem;`;
    btn.textContent=c.text;
    btn.onclick=()=>{
      captionObj=c;
      document.querySelectorAll('.cpill').forEach(p=>p.classList.remove('sel'));
      btn.classList.add('sel');
      document.getElementById('customCap').value='';
      schedRender();
    };
    wrap.appendChild(btn);
  });
}
function capTab(type,btn) {
  document.querySelectorAll('.ctab').forEach(b=>b.classList.remove('active'));btn.classList.add('active');buildCapPills(type);
}
function onCustomCap() {
  const v=document.getElementById('customCap').value.trim();
  if(v){
    captionObj={text:v,font:'Caveat',style:'normal',color:'#fde68a',shadow:'#92400e'};
    document.querySelectorAll('.cpill').forEach(p=>p.classList.remove('sel'));schedRender();
  }
}

/* ─── STICKER PANEL ─────────────────────── */
function buildStickerPanel() {
  const wrap=document.getElementById('stickerWrap');if(!wrap)return;wrap.innerHTML='';
  STK_SETS.forEach(set=>{
    const sec=document.createElement('div');
    sec.innerHTML=`<p class="stk-set-lbl">${set.label}</p>`;
    const row=document.createElement('div');row.className='stk-row';
    set.items.forEach(stk=>{
      const btn=document.createElement('div');btn.className='stk-item';btn.title=stk.label;
      const cv=document.createElement('canvas');cv.width=40;cv.height=40;
      const ctx=cv.getContext('2d');stk.draw(ctx,20,20,14,'#4facde');
      btn.appendChild(cv);btn.onclick=()=>addSticker(stk);
      row.appendChild(btn);
    });
    sec.appendChild(row);wrap.appendChild(sec);
  });
}
function addSticker(stk) {
  const corner=CORNERS[cornerCursor%CORNERS.length];cornerCursor++;
  const colors=['#4facde','#f9a8d4','#86efac','#c4b5fd','#fde68a','#fdba74'];
  placedStickers.push({draw:stk.draw,corner,color:colors[placedStickers.length%colors.length]});
  schedRender();toast(`${stk.label} → ${corner}`,'ok');
}
function clearStickers(){placedStickers=[];cornerCursor=0;schedRender();toast('stickers cleared','');}

/* ─── CAMERA ────────────────────────────── */
async function startCam() {
  try {
    const devices=await navigator.mediaDevices.enumerateDevices();
    hasBothCams=devices.filter(d=>d.kind==='videoinput').length>=2;
    const fb=document.getElementById('flipBtn');if(fb)fb.style.display=hasBothCams?'flex':'none';
    await openStream();
    document.getElementById('permScreen').style.display='none';
    document.getElementById('videoBox').style.display='block';
    buildSlotDots();updateStatus();
  } catch(e) {
    toast(e.name==='NotAllowedError'?'akses kamera ditolak! izinkan di browser 🔒':'kamera error: '+e.message,'err');
  }
}
async function openStream() {
  if(stream)stream.getTracks().forEach(t=>t.stop());
  stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:facingMode},width:{ideal:720},height:{ideal:1280}},audio:false});
  const vid=document.getElementById('vid');vid.srcObject=stream;
  vid.style.transform=facingMode==='user'?'scaleX(-1)':'scaleX(1)';
  const lbl=document.getElementById('camLabel');if(lbl)lbl.textContent=facingMode==='user'?'📷 kamera depan':'📸 kamera belakang';
}
async function flipCam() {
  if(!hasBothCams){toast('device hanya 1 kamera','');return;}
  const fb=document.getElementById('flipBtn');if(fb){fb.disabled=true;fb.style.opacity='.5';}
  facingMode=facingMode==='user'?'environment':'user';
  try{await openStream();toast(facingMode==='user'?'kamera depan aktif':'kamera belakang aktif','ok');}
  catch{facingMode=facingMode==='user'?'environment':'user';toast('gagal ganti kamera','err');}
  if(fb){fb.disabled=false;fb.style.opacity='1';}
}

/* ─── TIMER SELECTOR ────────────────────── */
function setTimerSecs(secs, btn) {
  camTimerSecs = secs;
  document.querySelectorAll('.t-pill').forEach(p => p.classList.remove('active'));
  if (btn) btn.classList.add('active');
}

/* ─── SHOOT ─────────────────────────────── */
async function shoot() {
  if(shooting||slot>=layout)return;shooting=true;
  document.getElementById('shootBtn').disabled=true;
  const cel=document.getElementById('cdownEl');

  if(camTimerSecs > 0) {
    // Ada timer — tampilkan countdown sesuai detik yang dipilih
    for(let n=camTimerSecs;n>=1;n--){
      cel.textContent=n; cel.classList.add('show');
      updateStatus(n===3?'3... ready!':n===2?'2... focus!':'1... cheese! 🧀');
      await wait(1000); cel.classList.remove('show'); await wait(60);
    }
  }
  // camTimerSecs === 0 → langsung ambil foto, tanpa countdown sama sekali

  const fe=document.getElementById('flashEl');fe.classList.add('on');await wait(90);fe.classList.remove('on');
  const vid=document.getElementById('vid');
  const tmp=document.createElement('canvas');tmp.width=480;tmp.height=640;
  const tc=tmp.getContext('2d');
  if(facingMode==='user'){tc.save();tc.translate(480,0);tc.scale(-1,1);tc.drawImage(vid,0,0,480,640);tc.restore();}
  else{tc.drawImage(vid,0,0,480,640);}
  shots[slot]=tmp.toDataURL('image/jpeg',.92);
  slot++;shooting=false;buildSlotDots();buildThumbGrid();updateStatus();updateStripBadge();
  if(slot<layout){document.getElementById('shootBtn').disabled=false;}
  else{updateStatus('all done! → edit your strip 🎞️');await wait(700);go('pageEdit');}
}
function resetShots(){shots=[];slot=0;shooting=false;const sb=document.getElementById('shootBtn');if(sb)sb.disabled=false;buildSlotDots();buildThumbGrid();updateStatus();updateStripBadge();}
function buildSlotDots(){const r=document.getElementById('slotDots');if(!r)return;r.innerHTML='';for(let i=0;i<layout;i++){const d=document.createElement('div');d.className='sdot'+(i<shots.length?' done':(i===slot?' active':''));r.appendChild(d);}}
function updateStatus(){const m=[`shot ${slot+1}/${layout} — pose!`,`shot ${slot+1}/${layout} — flex!`,`shot ${slot+1}/${layout} — last one!`,'all captured!'];const el=document.getElementById('slotStatus');if(el)el.textContent=m[Math.min(slot,3)];}
function updateStripBadge(){
  const filled=shots.filter(Boolean).length;
  const badge=document.getElementById('stripBadge');
  const hint=document.getElementById('stripHint');
  const btn=document.getElementById('btnGoEdit');
  if(badge)badge.textContent=`${filled}/${layout}`;
  if(hint)hint.textContent=filled===0?'Ambil foto untuk mengisi strip! 📸':`${filled} dari ${layout} foto sudah diambil`;
  if(btn)btn.style.display=filled>=layout?'':'none';
}
function buildThumbGrid(){const g=document.getElementById('thumbGrid');if(!g)return;g.innerHTML='';for(let i=0;i<layout;i++){const s=document.createElement('div');s.className='thumb-slot'+(shots[i]?' done':'');if(shots[i]){s.innerHTML=`<img src="${shots[i]}" alt="shot ${i+1}"/><div class="thumb-badge">${i+1}</div>`;}else{s.textContent=(i+1)+'';}g.appendChild(s);}}

/* ══════════════════════════════════════════
   RENDER ENGINE
══════════════════════════════════════════ */
const SW = 520;
const HEADER = 170, FOOTER = 310, GAP = 14, PADV = 16;

function getShape(){return SHAPES.find(s=>s.id===shapeId)||SHAPES[4];}
function getTheme(){return THEMES.find(t=>t.id===themeId)||THEMES[0];}
function getBgPat(){return BG_PATTERNS.find(p=>p.id===bgPatId)||BG_PATTERNS[0];}
function getStripH(){const sh=getShape();return HEADER+PADV+layout*(sh.h+GAP)-GAP+PADV+FOOTER;}

function schedRender(){clearTimeout(rTimer);rTimer=setTimeout(()=>renderStrip(false),90);}

async function renderStrip(full=false) {
  const cv=full?document.getElementById('stripCanvas'):document.getElementById('prevCanvas');
  if(!cv)return;
  const ldr=document.getElementById('prevLoading');
  if(!full&&ldr)ldr.classList.add('show');
  // Pastikan font dan gambar childhood sudah loaded sebelum render teks ke canvas
  try { await Promise.all([document.fonts.ready, kidPhotosReady]); } catch(_) {}

  const sh=getShape(),th=getTheme(),bp=getBgPat();
  const SH=getStripH();
  const PAD_X=(SW-sh.w)/2;

  cv.width=SW;cv.height=SH;
  const ctx=cv.getContext('2d');

  /* ── 1. BG ── */
  const gg=ctx.createLinearGradient(0,0,0,SH);
  gg.addColorStop(0,bp.bg[0]);gg.addColorStop(1,bp.bg[1]);
  ctx.fillStyle=gg;ctx.fillRect(0,0,SW,SH);
  bp.draw(ctx,SW,SH);

  /* ── 2. HEADER ── */
  await drawHeader(ctx,th);

  /* ── 3. PHOTOS ── */
  const ps=[];
  for(let i=0;i<layout;i++){
    const py=HEADER+PADV+i*(sh.h+GAP);
    ps.push(drawPhotoSlot(ctx,shots[i],PAD_X,py,sh.w,sh.h,sh.r,sh.type,th));
  }
  await Promise.all(ps);

  /* ── 4. FOOTER (caption + childhood photos + single date) ── */
  await drawFooter(ctx,th,SH);

  /* ── 5. ORNAMENTS ── */
  const togStars  = document.getElementById('togStars')?.checked  ??true;
  const togDots   = document.getElementById('togDots')?.checked   ??true;
  const togCorner = document.getElementById('togCorner')?.checked ??true;
  const togSide   = document.getElementById('togSide')?.checked   ??true;
  if(togStars)  drawOrnamentStars(ctx,SW,SH,th);
  if(togDots)   drawDotBorders(ctx,SW,SH,th);
  if(togSide)   drawSideOrn(ctx,SW,SH,th);
  if(togCorner) drawHeaderCornerOrn(ctx,SW,th);

  /* ── 6. STICKERS ── */
  const cornerMap={
    tl:{x:32,y:HEADER+36},tr:{x:SW-32,y:HEADER+36},
    bl:{x:32,y:SH-FOOTER+30},br:{x:SW-32,y:SH-FOOTER+30},
    ml:{x:22,y:SH/2},mr:{x:SW-22,y:SH/2},
    tl2:{x:55,y:HEADER+70},tr2:{x:SW-55,y:HEADER+70},
  };
  placedStickers.forEach(ps=>{
    const pos=cornerMap[ps.corner]||cornerMap.tl;
    ps.draw(ctx,pos.x,pos.y,22,ps.color);
  });

  if(!full&&ldr)ldr.classList.remove('show');
  // Simpan hasil render sebagai dataUrl (aman dari taint issue)
  try { stripDataUrl = cv.toDataURL('image/png'); } catch(_) {}
  return cv;
}

/* ── HEADER ─────────────────────────────── */
async function drawHeader(ctx,th) {
  /* Gradient bar */
  const hg=ctx.createLinearGradient(0,0,SW,HEADER);
  hg.addColorStop(0,th.h1);hg.addColorStop(1,th.h2);
  ctx.fillStyle=hg;ctx.fillRect(0,0,SW,HEADER);

  /* Top bunting / banner line */
  drawBunting(ctx, SW, 10, th);

  /* Dot row bottom of header */
  for(let i=0;i<14;i++){
    ctx.fillStyle=th.dot[i%th.dot.length];ctx.globalAlpha=.85;
    ctx.beginPath();ctx.arc(18+i*35+8,HEADER-14,5,0,Math.PI*2);ctx.fill();
  }
  ctx.globalAlpha=1;

  /* Corner stars */
  stkStar4(ctx,28,30,13,th.acc);stkStar4(ctx,SW-28,30,13,th.acc);
  stkStar6(ctx,50,HEADER-38,9,'rgba(255,255,255,.7)');stkStar6(ctx,SW-50,HEADER-38,9,'rgba(255,255,255,.7)');
  stkHeart(ctx,24,HEADER-34,8,th.dot[1]||'#f9a8d4');stkHeart(ctx,SW-32,HEADER-34,8,th.dot[1]||'#f9a8d4');

  /* Aesthetic subtitle row */
  ctx.textAlign='center';
  ctx.fillStyle='rgba(255,255,255,.75)';
  safeFont(ctx,'italic 14px Cormorant Garamond, serif');
  ctx.fillText('— captured with love —', SW/2, 30);

  /* Main title: "this is ur day." */
  ctx.fillStyle='rgba(255,255,255,.88)';
  safeFont(ctx,'700 16px Syne, sans-serif');
  ctx.letterSpacing='4px';
  ctx.fillText('THIS IS UR DAY', SW/2, 56);
  ctx.letterSpacing='0px';

  /* Big name */
  ctx.fillStyle=th.acc;
  ctx.shadowColor='rgba(0,0,0,.28)';ctx.shadowBlur=10;
  safeFont(ctx,'900 58px Playfair Display, serif');
  ctx.fillText('bey ✦', SW/2, 112);
  ctx.shadowBlur=0;ctx.shadowColor='transparent';

  /* Subtitle */
  ctx.fillStyle='rgba(255,255,255,.7)';
  safeFont(ctx,'600 12px Nunito, sans-serif');
  ctx.fillText('happy 19th birthday  ·  may your day be golden', SW/2, 140);

  /* Small sparkle row */
  ctx.fillStyle='rgba(255,255,255,.6)';
  safeFont(ctx,'13px serif');
  ctx.fillText('✦ ◇ ✦ ◇ ✦', SW/2, 157);
}

/* ── BUNTING ─────────────────────────────── */
function drawBunting(ctx, W, y, th) {
  ctx.save();
  const segW = W/10;
  const cols = ['#fde68a','#f9a8d4','#86efac','#c4b5fd','#fdba74','#93c5fd','#fca5a5','#6ee7b7','#fde68a','#c4b5fd'];
  // string
  ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();
  // triangles
  for(let i=0;i<10;i++){
    const x=i*segW;
    ctx.fillStyle=cols[i];ctx.globalAlpha=.85;
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+segW/2,y+18);ctx.lineTo(x+segW,y);ctx.closePath();ctx.fill();
  }
  ctx.globalAlpha=1;ctx.restore();
}

/* ── PHOTO SLOT ──────────────────────────── */
async function drawPhotoSlot(ctx,dataUrl,x,y,w,h,r,type,th) {
  return new Promise(resolve=>{
    const isOval=type==='oval';
    if(!dataUrl){
      ctx.save();ctx.globalAlpha=.28;ctx.fillStyle='#fff';
      clipShape(ctx,x,y,w,h,r,isOval);ctx.fill();
      ctx.globalAlpha=.45;ctx.strokeStyle='rgba(255,255,255,.5)';
      ctx.lineWidth=2;ctx.setLineDash([6,4]);ctx.stroke();ctx.setLineDash([]);
      ctx.globalAlpha=1;ctx.fillStyle='rgba(255,255,255,.55)';ctx.textAlign='center';
      safeFont(ctx,'bold 13px Nunito');ctx.fillText('📷 foto',x+w/2,y+h/2);
      ctx.restore();resolve();return;
    }
    const img=new Image();
    img.onload=()=>{
      ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=16;ctx.shadowOffsetX=3;ctx.shadowOffsetY=4;
      const brd=9,bot=30;
      ctx.fillStyle='#fff';
      if(isOval){ctx.beginPath();ctx.ellipse(x+w/2,y+h/2+bot/2,w/2+brd,(h+bot)/2+brd,0,0,Math.PI*2);ctx.fill();}
      else{rrect(ctx,x-brd,y-brd,w+brd*2,h+brd+bot,r+4);ctx.fill();}
      ctx.shadowColor='transparent';ctx.shadowBlur=0;ctx.shadowOffsetX=0;ctx.shadowOffsetY=0;

      /* Bottom white area — brand only, NO date, NO number */
      ctx.textAlign='center';
      safeFont(ctx,'bold 11px Nunito');ctx.fillStyle=th.h1;
      ctx.fillText('✦ bey photobooth ✦',x+w/2,y+h+22);

      /* Photo clip */
      ctx.save();clipShape(ctx,x,y,w,h,r,isOval);ctx.drawImage(img,x,y,w,h);
      const vig=ctx.createRadialGradient(x+w/2,y+h/2,w*.28,x+w/2,y+h/2,w*.72);
      vig.addColorStop(0,'transparent');vig.addColorStop(1,'rgba(0,0,0,.12)');
      ctx.fillStyle=vig;ctx.fillRect(x,y,w,h);ctx.restore();

      if(!isOval) drawCornerBrackets(ctx,x,y,w,h,th.acc);
      resolve();
    };
    img.onerror=()=>resolve();img.src=dataUrl;
  });
}

/* ── FOOTER: caption + childhood + date ─── */
async function drawFooter(ctx, th, SH) {
  const FY = SH - FOOTER;

  /* Footer gradient bar */
  const fg=ctx.createLinearGradient(0,FY,0,SH);
  fg.addColorStop(0,th.f1);fg.addColorStop(1,th.f2);
  ctx.fillStyle=fg;ctx.fillRect(0,FY,SW,FOOTER);

  /* Dot row top */
  for(let i=0;i<14;i++){
    ctx.fillStyle=th.dot[i%th.dot.length];ctx.globalAlpha=.8;
    ctx.beginPath();ctx.arc(18+i*35+8,FY+14,5,0,Math.PI*2);ctx.fill();
  }
  ctx.globalAlpha=1;

  /* ── BIG CAPTION ── */
  const cap = captionObj;
  ctx.textAlign='center';
  ctx.shadowColor='rgba(0,0,0,.4)';ctx.shadowBlur=14;
  // Measure font size dynamically — 2 words should be BIG
  const capFontSize = cap.text.length<=6?52:(cap.text.length<=9?44:36);
  safeFont(ctx,`${cap.style==='italic'?'italic ':''}900 ${capFontSize}px "${cap.font}", sans-serif`);
  ctx.fillStyle=cap.color;
  ctx.fillText(cap.text.toUpperCase(), SW/2, FY+72);
  ctx.shadowBlur=0;ctx.shadowColor='transparent';

  /* Divider line */
  ctx.strokeStyle='rgba(255,255,255,.25)';ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(40,FY+88);ctx.lineTo(SW-40,FY+88);ctx.stroke();

  /* ── CHILDHOOD PHOTOS SECTION ── */
  await drawChildhoodSection(ctx, FY+100, th);

  /* ── SINGLE DATE at very bottom ── */
  ctx.textAlign='center';
  ctx.fillStyle='rgba(255,255,255,.6)';
  safeFont(ctx,'600 11px Nunito, sans-serif');
  ctx.fillText(todayStr(), SW/2, SH-18);

  /* bottom deco row */
  ctx.fillStyle='rgba(255,255,255,.5)';
  safeFont(ctx,'12px serif');
  ctx.fillText('✦ ◆ ✦ ◆ ✦', SW/2, SH-36);
}

/* ── CHILDHOOD SECTION ───────────────────── */
async function drawChildhoodSection(ctx, startY, th) {
  const sectionH = 170;
  // Label
  ctx.textAlign='center';
  ctx.fillStyle='rgba(255,255,255,.78)';
  safeFont(ctx,'italic 13px Cormorant Garamond, serif');
  ctx.fillText('— little bey through the years —', SW/2, startY);

  // 4 photos in a row — 2 left, 2 right with gap in center
  const CARD_W = 100, CARD_H = 120;
  const totalW = CARD_W*4 + 12*3;
  const startX = (SW-totalW)/2;
  const yPos   = startY + 14;

  const loadPromises = kidImages.map((img,i) => {
    return new Promise(resolve => {
      const x = startX + i*(CARD_W+12);
      drawKidCard(ctx, img, x, yPos, CARD_W, CARD_H, i, th);
      resolve();
    });
  });
  await Promise.all(loadPromises);
}

function drawKidCard(ctx, img, x, y, w, h, idx, th) {
  ctx.save();

  /* Decorative card container — wavy scalloped look */
  const colors=[th.dot[0],th.dot[1],th.dot[2],th.dot[3]];
  const borderCol=colors[idx%colors.length];

  // Outer glow ring
  ctx.shadowColor=borderCol;ctx.shadowBlur=10;
  ctx.fillStyle='rgba(255,255,255,.15)';
  ctx.beginPath();ctx.roundRect?ctx.roundRect(x-3,y-3,w+6,h+34,14):rrectPath(ctx,x-3,y-3,w+6,h+34,14);
  ctx.fill();
  ctx.shadowBlur=0;ctx.shadowColor='transparent';

  // White card bg
  ctx.fillStyle='rgba(255,255,255,.92)';
  rrectPath(ctx,x,y,w,h+30,10);ctx.fill();

  // Colored top ribbon
  ctx.fillStyle=borderCol;
  ctx.fillRect(x,y,w,8);

  // Birthday hat decoration at top
  drawMiniHat(ctx, x+w/2, y-8, 12, borderCol);

  // Stars decorating corners of card
  stkStar4(ctx,x+5,y+5,5,'rgba(255,255,255,.8)');
  stkStar4(ctx,x+w-5,y+5,5,'rgba(255,255,255,.8)');

  // Photo area — clip to rounded rect
  if(img && img.complete && img.naturalWidth>0) {
    ctx.save();
    rrectPath(ctx,x+3,y+10,w-6,h-10,6);ctx.clip();
    // Draw B&W photo — already processed
    ctx.filter='grayscale(100%) contrast(1.1)';
    ctx.drawImage(img,x+3,y+10,w-6,h-10);
    ctx.filter='none';
    ctx.restore();
    // Slight pink/warm overlay for aesthetic
    ctx.save();
    rrectPath(ctx,x+3,y+10,w-6,h-10,6);ctx.clip();
    ctx.fillStyle='rgba(249,168,212,0.08)';ctx.fillRect(x+3,y+10,w-6,h-10);
    ctx.restore();
  } else {
    // Placeholder
    ctx.fillStyle='rgba(200,200,200,.4)';rrectPath(ctx,x+3,y+10,w-6,h-10,6);ctx.fill();
    ctx.fillStyle='rgba(0,0,0,.3)';ctx.textAlign='center';safeFont(ctx,'11px serif');
    ctx.fillText('🎀',x+w/2,y+h/2);
  }

  // Bottom label area
  ctx.fillStyle='rgba(255,255,255,.9)';
  ctx.fillRect(x,y+h,w,30);
  // Colored bottom strip
  ctx.fillStyle=borderCol;ctx.fillRect(x,y+h+22,w,8);
  // Year label
  ctx.fillStyle='#333';ctx.textAlign='center';safeFont(ctx,'bold 8px Nunito');
  const labels=['baby bey','little bey','growing bey','bey vibes'];
  ctx.fillText(labels[idx]||'bey',x+w/2,y+h+15);

  // Photo corner folded effect
  ctx.fillStyle='rgba(255,255,255,.6)';
  ctx.beginPath();ctx.moveTo(x+w-14,y+h+30);ctx.lineTo(x+w,y+h+16);ctx.lineTo(x+w,y+h+30);ctx.closePath();ctx.fill();

  ctx.restore();
}

function drawMiniHat(ctx,cx,ty,size,col) {
  ctx.save();ctx.fillStyle=col;ctx.globalAlpha=.9;
  ctx.beginPath();ctx.moveTo(cx,ty-size*1.4);ctx.lineTo(cx-size*.6,ty);ctx.lineTo(cx+size*.6,ty);ctx.closePath();ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.7)';
  ctx.beginPath();ctx.ellipse(cx,ty,size*.65,size*.25,0,0,Math.PI*2);ctx.fill();
  // Stripe on hat
  ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=1.5;
  ctx.beginPath();ctx.moveTo(cx-size*.2,ty-size*.6);ctx.lineTo(cx+size*.15,ty-size*.05);ctx.stroke();
  // Star tip
  ctx.fillStyle='#fde68a';ctx.globalAlpha=1;
  ctx.beginPath();ctx.arc(cx,ty-size*1.4,3,0,Math.PI*2);ctx.fill();
  ctx.restore();
}

/* ── ORNAMENTS ───────────────────────────── */
function drawOrnamentStars(ctx,SW,SH,th){
  const rng=srng(17);
  for(let i=0;i<14;i++){
    const x=30+rng()*(SW-60),y=HEADER+20+rng()*(SH-HEADER-FOOTER-40),sz=rng()*6+2;
    ctx.globalAlpha=.15;stkStar4(ctx,x,y,sz,th.acc);ctx.globalAlpha=1;
  }
}
function drawDotBorders(ctx,SW,SH,th){
  const count=14;
  for(let i=0;i<count;i++){
    const t=i/(count-1),y=HEADER+30+t*(SH-HEADER-FOOTER-60);
    ctx.fillStyle=th.dot[i%th.dot.length];ctx.globalAlpha=.4;
    ctx.beginPath();ctx.arc(8,y,4,0,Math.PI*2);ctx.fill();
    ctx.beginPath();ctx.arc(SW-8,y,4,0,Math.PI*2);ctx.fill();
  }
  ctx.globalAlpha=1;
}
function drawSideOrn(ctx,SW,SH,th){
  const mid=HEADER+(SH-HEADER-FOOTER)/2;
  [.25,.5,.75].forEach(t=>{
    const y=HEADER+t*(SH-HEADER-FOOTER);
    ctx.globalAlpha=.35;stkStar4(ctx,14,y,7,th.acc);stkStar4(ctx,SW-14,y,7,th.acc);ctx.globalAlpha=1;
  });
}
function drawHeaderCornerOrn(ctx,SW,th){
  ctx.globalAlpha=.6;stkStar4(ctx,16,HEADER-22,9,th.acc);stkStar4(ctx,SW-16,HEADER-22,9,th.acc);ctx.globalAlpha=1;
}

/* ── BG PATTERNS ─────────────────────────── */
function drawPolka(ctx,W,H,col,alpha,step){ctx.fillStyle=col;for(let x=step/2;x<W;x+=step)for(let y=step/2;y<H;y+=step){ctx.globalAlpha=alpha;ctx.beginPath();ctx.arc(x,y,step*.28,0,Math.PI*2);ctx.fill();}ctx.globalAlpha=1;}
function drawChecker(ctx,W,H,c1,c2){const s=24;for(let x=0;x<W;x+=s)for(let y=0;y<H;y+=s){ctx.fillStyle=(Math.floor(x/s)+Math.floor(y/s))%2===0?c1:c2;ctx.globalAlpha=.6;ctx.fillRect(x,y,s,s);}ctx.globalAlpha=1;}
function drawStripe(ctx,W,H,c1,c2,s){for(let y=0;y<H;y+=s){ctx.fillStyle=(Math.floor(y/s))%2===0?c1:c2;ctx.globalAlpha=.5;ctx.fillRect(0,y,W,s);}ctx.globalAlpha=1;}
function drawDiagStripe(ctx,W,H,c1,c2,s){ctx.save();for(let x=-H;x<W+H;x+=s*2){ctx.fillStyle=c1;ctx.globalAlpha=.45;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+s,0);ctx.lineTo(x+s+H,H);ctx.lineTo(x+H,H);ctx.closePath();ctx.fill();}ctx.globalAlpha=1;ctx.restore();}
function drawGrid(ctx,W,H,col,alpha,s){ctx.strokeStyle=col;ctx.lineWidth=1;ctx.globalAlpha=alpha;for(let x=0;x<=W;x+=s){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}for(let y=0;y<=H;y+=s){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}ctx.globalAlpha=1;}
function drawFloral(ctx,W,H,col,acc){const s=30;for(let x=s/2;x<W;x+=s)for(let y=s/2;y<H;y+=s){ctx.save();ctx.translate(x,y);ctx.fillStyle=col;ctx.globalAlpha=.28;for(let p=0;p<5;p++){ctx.save();ctx.rotate(p*Math.PI*2/5);ctx.beginPath();ctx.ellipse(0,-s*.28,s*.1,s*.22,0,0,Math.PI*2);ctx.fill();ctx.restore();}ctx.fillStyle=acc;ctx.globalAlpha=.5;ctx.beginPath();ctx.arc(0,0,s*.08,0,Math.PI*2);ctx.fill();ctx.restore();}}
function drawWave(ctx,W,H,col){const amp=14,freq=30;ctx.strokeStyle=col;ctx.lineWidth=2.5;for(let y=20;y<H;y+=25){ctx.globalAlpha=.3;ctx.beginPath();for(let x=0;x<=W;x+=2){x===0?ctx.moveTo(x,y+Math.sin((x/freq)*Math.PI*2)*amp):ctx.lineTo(x,y+Math.sin((x/freq)*Math.PI*2)*amp);}ctx.stroke();}ctx.globalAlpha=1;}
function drawZigZag(ctx,W,H,c1,c2){const hh=20,seg=20;ctx.strokeStyle=c1;ctx.lineWidth=2;for(let y=0;y<H;y+=hh*2){ctx.globalAlpha=.4;ctx.beginPath();for(let x=0;x<W;x+=seg){const flip=(Math.floor(x/seg))%2;if(x===0)ctx.moveTo(x,y+(flip?0:hh));ctx.lineTo(x+seg,y+(flip?hh:0));}ctx.stroke();}ctx.globalAlpha=1;}
function drawHeartsBg(ctx,W,H,col){const s=26;for(let x=s/2;x<W;x+=s)for(let y=s/2;y<H;y+=s){ctx.save();ctx.translate(x,y);ctx.globalAlpha=.2;stkHeart(ctx,0,0,s*.28,col);ctx.restore();}ctx.globalAlpha=1;}
function drawConfettiPat(ctx,W,H){const rng=srng(99),cols=['rgba(249,168,212,.28)','rgba(147,197,253,.28)','rgba(196,181,253,.28)','rgba(134,239,172,.28)','rgba(253,230,138,.28)'];for(let i=0;i<60;i++){ctx.save();ctx.fillStyle=cols[i%cols.length];ctx.translate(rng()*W,rng()*H);ctx.rotate(rng()*Math.PI);ctx.fillRect(-4,-6,8,12);ctx.restore();}}
function drawStarField(ctx,W,H){const rng=srng(3);for(let i=0;i<70;i++){const x=rng()*W,y=rng()*H,s=rng()*2+.5;ctx.fillStyle=`rgba(255,255,255,${.1+rng()*.3})`;ctx.beginPath();ctx.arc(x,y,s,0,Math.PI*2);ctx.fill();}}
function drawDiamond(ctx,W,H,col){const s=22;ctx.strokeStyle=col;ctx.lineWidth=1;for(let x=0;x<W+s;x+=s)for(let y=0;y<H+s;y+=s){ctx.globalAlpha=.25;ctx.save();ctx.translate(x-(y%s===0?s/2:0),y);ctx.beginPath();ctx.moveTo(0,-s/2);ctx.lineTo(s/2,0);ctx.lineTo(0,s/2);ctx.lineTo(-s/2,0);ctx.closePath();ctx.stroke();ctx.restore();}ctx.globalAlpha=1;}
function drawRetroPop(ctx,W,H){const cols=['rgba(253,230,138,.3)','rgba(249,168,212,.3)','rgba(147,197,253,.3)','rgba(196,181,253,.3)'];const s=18;for(let x=0;x<W;x+=s)for(let y=0;y<H;y+=s){const i=(Math.floor(x/s)+Math.floor(y/s))%cols.length;ctx.fillStyle=cols[i];ctx.fillRect(x,y,s,s);}}

/* ── STICKER DRAW FUNCTIONS ──────────────── */
function stkStar4(ctx,cx,cy,sz,col){ctx.save();ctx.fillStyle=col;ctx.globalAlpha=.9;ctx.beginPath();for(let i=0;i<4;i++){const a=(i/4)*Math.PI*2,ox=cx+Math.cos(a)*sz,oy=cy+Math.sin(a)*sz,ia=a+Math.PI/4,ix=cx+Math.cos(ia)*sz*.35,iy=cy+Math.sin(ia)*sz*.35;if(i===0)ctx.moveTo(ox,oy);else ctx.lineTo(ox,oy);ctx.lineTo(ix,iy);}ctx.closePath();ctx.fill();ctx.restore();}
function stkStar6(ctx,cx,cy,sz,col){ctx.save();ctx.fillStyle=col;ctx.globalAlpha=.9;ctx.beginPath();for(let i=0;i<6;i++){const a=(i/6)*Math.PI*2-Math.PI/2,ox=cx+Math.cos(a)*sz,oy=cy+Math.sin(a)*sz,ia=a+Math.PI/6,ix=cx+Math.cos(ia)*sz*.45,iy=cy+Math.sin(ia)*sz*.45;if(i===0)ctx.moveTo(ox,oy);else ctx.lineTo(ox,oy);ctx.lineTo(ix,iy);}ctx.closePath();ctx.fill();ctx.restore();}
function stkHeart(ctx,cx,cy,sz,col){ctx.save();ctx.fillStyle=col;ctx.globalAlpha=.85;ctx.beginPath();ctx.moveTo(cx,cy+sz*.4);ctx.bezierCurveTo(cx,cy,cx-sz,cy,cx-sz,cy+sz*.4);ctx.bezierCurveTo(cx-sz,cy+sz,cx,cy+sz*1.4,cx,cy+sz*1.4);ctx.bezierCurveTo(cx,cy+sz*1.4,cx+sz,cy+sz,cx+sz,cy+sz*.4);ctx.bezierCurveTo(cx+sz,cy,cx,cy,cx,cy+sz*.4);ctx.fill();ctx.restore();}
function stkCircle(ctx,cx,cy,sz,col){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=sz*.25;ctx.globalAlpha=.85;ctx.beginPath();ctx.arc(cx,cy,sz*.75,0,Math.PI*2);ctx.stroke();ctx.restore();}
function stkBow(ctx,cx,cy,sz,col){ctx.save();ctx.fillStyle=col;ctx.globalAlpha=.85;ctx.beginPath();ctx.moveTo(cx,cy);ctx.bezierCurveTo(cx-sz*.9,cy-sz*.7,cx-sz,cy+sz*.7,cx,cy);ctx.fill();ctx.beginPath();ctx.moveTo(cx,cy);ctx.bezierCurveTo(cx+sz*.9,cy-sz*.7,cx+sz,cy+sz*.7,cx,cy);ctx.fill();ctx.fillStyle='rgba(255,255,255,.6)';ctx.beginPath();ctx.arc(cx,cy,sz*.2,0,Math.PI*2);ctx.fill();ctx.restore();}
function stkCross(ctx,cx,cy,sz,col){ctx.save();ctx.fillStyle=col;ctx.globalAlpha=.85;ctx.fillRect(cx-sz*.15,cy-sz,sz*.3,sz*2);ctx.fillRect(cx-sz,cy-sz*.15,sz*2,sz*.3);ctx.restore();}
function stkMoon(ctx,cx,cy,sz,col){ctx.save();ctx.fillStyle=col;ctx.globalAlpha=.85;ctx.beginPath();ctx.arc(cx,cy,sz,0,Math.PI*2);ctx.fill();ctx.fillStyle='#e8f5ff';ctx.beginPath();ctx.arc(cx+sz*.45,cy-sz*.25,sz*.7,0,Math.PI*2);ctx.fill();ctx.restore();}
function stkCloud(ctx,cx,cy,sz,col){ctx.save();ctx.fillStyle=col;ctx.globalAlpha=.8;[[-sz*.35,-sz*.1,sz*.45],[0,-sz*.25,sz*.5],[sz*.35,-sz*.1,sz*.45],[0,sz*.1,sz*.55]].forEach(([dx,dy,r])=>{ctx.beginPath();ctx.arc(cx+dx,cy+dy,r,0,Math.PI*2);ctx.fill();});ctx.restore();}
function stkBolt(ctx,cx,cy,sz,col){ctx.save();ctx.fillStyle=col;ctx.globalAlpha=.9;ctx.beginPath();ctx.moveTo(cx+sz*.2,-sz+cy);ctx.lineTo(cx-sz*.3,cy+sz*.1);ctx.lineTo(cx+sz*.1,cy+sz*.1);ctx.lineTo(cx-sz*.2,cy+sz);ctx.lineTo(cx+sz*.5,cy-sz*.1);ctx.lineTo(cx+sz*.05,cy-sz*.1);ctx.closePath();ctx.fill();ctx.restore();}
function stkDiamond(ctx,cx,cy,sz,col){ctx.save();ctx.fillStyle=col;ctx.globalAlpha=.85;ctx.beginPath();ctx.moveTo(cx,cy-sz);ctx.lineTo(cx+sz*.65,cy);ctx.lineTo(cx,cy+sz);ctx.lineTo(cx-sz*.65,cy);ctx.closePath();ctx.fill();ctx.restore();}
function stkDaisy(ctx,cx,cy,sz,col){ctx.save();ctx.globalAlpha=.85;for(let i=0;i<8;i++){const a=(i/8)*Math.PI*2;ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(cx+Math.cos(a)*sz*.6,cy+Math.sin(a)*sz*.6,sz*.22,sz*.38,a,0,Math.PI*2);ctx.fill();}ctx.fillStyle='#fde68a';ctx.beginPath();ctx.arc(cx,cy,sz*.28,0,Math.PI*2);ctx.fill();ctx.restore();}
function stkRose(ctx,cx,cy,sz,col){ctx.save();ctx.globalAlpha=.85;for(let i=0;i<5;i++){const a=(i/5)*Math.PI*2;ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(cx+Math.cos(a)*sz*.35,cy+Math.sin(a)*sz*.35,sz*.4,sz*.35,a+.3,0,Math.PI*2);ctx.fill();}ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.arc(cx,cy,sz*.18,0,Math.PI*2);ctx.fill();ctx.restore();}
function stkLeaf(ctx,cx,cy,sz,col){ctx.save();ctx.fillStyle=col;ctx.globalAlpha=.85;ctx.beginPath();ctx.moveTo(cx,cy-sz);ctx.bezierCurveTo(cx+sz*.7,cy-sz*.3,cx+sz*.7,cy+sz*.3,cx,cy+sz);ctx.bezierCurveTo(cx-sz*.7,cy+sz*.3,cx-sz*.7,cy-sz*.3,cx,cy-sz);ctx.fill();ctx.restore();}
function stkCherry(ctx,cx,cy,sz,col){ctx.save();ctx.globalAlpha=.85;ctx.strokeStyle='#86efac';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(cx,cy-sz*.2);ctx.quadraticCurveTo(cx-sz*.4,cy-sz*.8,cx-sz*.5,cy-sz);ctx.stroke();ctx.beginPath();ctx.moveTo(cx,cy-sz*.2);ctx.quadraticCurveTo(cx+sz*.4,cy-sz*.8,cx+sz*.5,cy-sz);ctx.stroke();ctx.fillStyle=col;ctx.beginPath();ctx.arc(cx-sz*.5,cy-sz,sz*.38,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.arc(cx+sz*.5,cy-sz,sz*.38,0,Math.PI*2);ctx.fill();ctx.restore();}
function stkSunf(ctx,cx,cy,sz,col){ctx.save();ctx.globalAlpha=.85;for(let i=0;i<12;i++){const a=(i/12)*Math.PI*2;ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(cx+Math.cos(a)*sz*.7,cy+Math.sin(a)*sz*.7,sz*.15,sz*.32,a,0,Math.PI*2);ctx.fill();}ctx.fillStyle='#92400e';ctx.beginPath();ctx.arc(cx,cy,sz*.32,0,Math.PI*2);ctx.fill();ctx.restore();}
function stkClip(ctx,cx,cy,sz,col){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=sz*.18;ctx.lineCap='round';ctx.globalAlpha=.85;ctx.beginPath();ctx.moveTo(cx,cy-sz*.5);ctx.arcTo(cx+sz*.4,cy-sz*.5,cx+sz*.4,cy+sz*.5,sz*.4);ctx.arcTo(cx+sz*.4,cy+sz*.5,cx,cy+sz*.5,sz*.4);ctx.arcTo(cx,cy+sz*.5,cx,cy-sz*.1,sz*.4);ctx.arcTo(cx,cy-sz*.1,cx+sz*.25,cy-sz*.1,sz*.25);ctx.stroke();ctx.restore();}
function stkFilm(ctx,cx,cy,sz,col){ctx.save();ctx.globalAlpha=.85;ctx.fillStyle=col;ctx.fillRect(cx-sz*.7,cy-sz*.5,sz*1.4,sz);ctx.fillStyle='rgba(255,255,255,.85)';[-sz*.5,-sz*.15,sz*.2,sz*.55].forEach(dx=>{ctx.fillRect(cx+dx-sz*.1,cy-sz*.42,sz*.2,sz*.22);ctx.fillRect(cx+dx-sz*.1,cy+sz*.2,sz*.2,sz*.22);});ctx.restore();}
function stkPin(ctx,cx,cy,sz,col){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=sz*.18;ctx.lineCap='round';ctx.globalAlpha=.85;ctx.beginPath();ctx.moveTo(cx-sz*.5,cy-sz*.3);ctx.lineTo(cx+sz*.5,cy+sz*.3);ctx.stroke();ctx.beginPath();ctx.arc(cx-sz*.3,cy-sz*.5,sz*.22,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.moveTo(cx+sz*.3,cy+sz*.5);ctx.lineTo(cx+sz*.6,cy+sz*.8);ctx.stroke();ctx.restore();}
function stkBadge(ctx,cx,cy,sz,col){ctx.save();ctx.globalAlpha=.85;ctx.fillStyle=col;ctx.beginPath();ctx.arc(cx,cy,sz,0,Math.PI*2);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=sz*.15;ctx.beginPath();ctx.arc(cx,cy,sz*.72,0,Math.PI*2);ctx.stroke();ctx.fillStyle='rgba(255,255,255,.9)';safeFont(ctx,`bold ${sz*.55}px Syne`);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('✦',cx,cy+1);ctx.textBaseline='alphabetic';ctx.restore();}
function stkPill(ctx,cx,cy,sz,col){ctx.save();ctx.globalAlpha=.85;ctx.fillStyle=col;const w=sz*1.4,h=sz*.6;rrect(ctx,cx-w/2,cy-h/2,w,h,h/2);ctx.fill();ctx.fillStyle='rgba(255,255,255,.35)';rrect(ctx,cx-w/2,cy-h/2,w/2,h,h/2);ctx.fill();ctx.restore();}
function stkSmiley(ctx,cx,cy,sz,col){ctx.save();ctx.globalAlpha=.85;ctx.fillStyle=col;ctx.beginPath();ctx.arc(cx,cy,sz,0,Math.PI*2);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(cx-sz*.3,cy-sz*.15,sz*.18,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.arc(cx+sz*.3,cy-sz*.15,sz*.18,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=sz*.15;ctx.lineCap='round';ctx.beginPath();ctx.arc(cx,cy+sz*.1,sz*.4,0,Math.PI);ctx.stroke();ctx.restore();}
function stkCheck(ctx,cx,cy,sz,col){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=sz*.25;ctx.lineCap='round';ctx.lineJoin='round';ctx.globalAlpha=.9;ctx.beginPath();ctx.moveTo(cx-sz*.5,cy);ctx.lineTo(cx-sz*.1,cy+sz*.5);ctx.lineTo(cx+sz*.55,cy-sz*.5);ctx.stroke();ctx.restore();}
function stkWink(ctx,cx,cy,sz,col){ctx.save();ctx.globalAlpha=.85;ctx.fillStyle=col;ctx.beginPath();ctx.arc(cx,cy,sz,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=sz*.15;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(cx-sz*.45,cy-sz*.15);ctx.lineTo(cx-sz*.18,cy-sz*.25);ctx.stroke();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(cx+sz*.28,cy-sz*.18,sz*.18,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.arc(cx,cy+sz*.08,sz*.38,0,Math.PI);ctx.stroke();ctx.restore();}
function stkSpk1(ctx,cx,cy,sz,col){stkStar4(ctx,cx,cy,sz,col);}
function stkSpk2(ctx,cx,cy,sz,col){ctx.save();ctx.fillStyle=col;ctx.globalAlpha=.88;for(let i=0;i<6;i++){const a=(i/6)*Math.PI*2;ctx.beginPath();ctx.arc(cx+Math.cos(a)*sz*.7,cy+Math.sin(a)*sz*.7,sz*.2,0,Math.PI*2);ctx.fill();}ctx.beginPath();ctx.arc(cx,cy,sz*.25,0,Math.PI*2);ctx.fill();ctx.restore();}
function stkSpk3(ctx,cx,cy,sz,col){ctx.save();ctx.fillStyle=col;ctx.globalAlpha=.9;ctx.beginPath();for(let i=0;i<8;i++){const a=(i/8)*Math.PI*2,r=i%2===0?sz:sz*.45,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}ctx.closePath();ctx.fill();ctx.restore();}
function stkSpk4(ctx,cx,cy,sz,col){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=sz*.2;ctx.lineCap='round';ctx.globalAlpha=.85;[[1,0],[.7,.7],[0,1],[-.7,.7],[-1,0]].forEach(([dx,dy])=>{ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+dx*sz,cy+dy*sz);ctx.stroke();});ctx.fillStyle=col;ctx.beginPath();ctx.arc(cx,cy,sz*.2,0,Math.PI*2);ctx.fill();ctx.restore();}
function stkSpk5(ctx,cx,cy,sz,col){const rng=srng(cx+cy);ctx.save();ctx.globalAlpha=.8;for(let i=0;i<5;i++){const x=cx+(rng()-.5)*sz*1.4,y=cy+(rng()-.5)*sz*1.4,s=(rng()*.5+.3)*sz;stkStar4(ctx,x,y,s,col);}ctx.restore();}

/* ── UTILITIES ───────────────────────────── */
function clipShape(ctx,x,y,w,h,r,isOval){ctx.beginPath();if(isOval){ctx.ellipse(x+w/2,y+h/2,w/2,h/2,0,0,Math.PI*2);}else{rrectPath(ctx,x,y,w,h,r);}ctx.clip();}
function rrectPath(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.lineTo(x+w-r,y);ctx.quadraticCurveTo(x+w,y,x+w,y+r);ctx.lineTo(x+w,y+h-r);ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h);ctx.lineTo(x+r,y+h);ctx.quadraticCurveTo(x,y+h,x,y+h-r);ctx.lineTo(x,y+r);ctx.quadraticCurveTo(x,y,x+r,y);ctx.closePath();}
function rrect(ctx,x,y,w,h,r){rrectPath(ctx,x,y,w,h,r);}
function drawCornerBrackets(ctx,x,y,w,h,col){ctx.strokeStyle=col;ctx.lineWidth=3;ctx.lineCap='square';const s=20;ctx.beginPath();ctx.moveTo(x+s,y+6);ctx.lineTo(x+6,y+6);ctx.lineTo(x+6,y+s);ctx.stroke();ctx.beginPath();ctx.moveTo(x+w-s,y+6);ctx.lineTo(x+w-6,y+6);ctx.lineTo(x+w-6,y+s);ctx.stroke();ctx.beginPath();ctx.moveTo(x+6,y+h-s);ctx.lineTo(x+6,y+h-6);ctx.lineTo(x+s,y+h-6);ctx.stroke();ctx.beginPath();ctx.moveTo(x+w-6,y+h-s);ctx.lineTo(x+w-6,y+h-6);ctx.lineTo(x+w-s,y+h-6);ctx.stroke();}
function safeFont(ctx,f){try{ctx.font=f;}catch(_){}}
function todayStr(){return new Date().toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'});}
function rnd(arr){return arr[Math.floor(Math.random()*arr.length)];}
function wait(ms){return new Promise(r=>setTimeout(r,ms));}
function srng(seed){let s=seed;return()=>{s=(s*1664525+1013904223)&0xffffffff;return(s>>>0)/4294967296;};}
function toast(msg,type){const c=document.getElementById('toastWrap');const el=document.createElement('div');el.className='toast-msg'+(type?' '+type:'');el.textContent=msg;c.appendChild(el);setTimeout(()=>el.remove(),3000);}

/* ─── RESULT ────────────────────────────── */
/* ══════════════════════════════════════════
   RENDER FINAL — bebas tainted canvas
   Semua foto di-reload ulang dari dataURL
   shots[] sudah JPEG string, bukan ImageBitmap
   Jadi canvas ini TIDAK tainted → toBlob aman
══════════════════════════════════════════ */
function loadImg(src) {
  // src adalah data:image/jpeg;base64,... — tidak butuh crossOrigin
  // Buat Image baru setiap kali agar tidak ada cache tainted
  return new Promise((resolve) => {
    if (!src) { resolve(null); return; }
    const img = new Image();
    img.onload  = () => resolve(img);
    img.onerror = () => resolve(null);
    // Jangan set crossOrigin untuk data URI — justru bisa menyebabkan error di beberapa browser
    img.src = src;
  });
}

async function buildFinalCanvas() {
  await Promise.all([document.fonts.ready, kidPhotosReady]).catch(()=>{});

  const sh=getShape(), th=getTheme(), bp=getBgPat();
  const SH=getStripH(), PAD_X=(SW-sh.w)/2;

  const cv = document.createElement('canvas');
  cv.width = SW; cv.height = SH;
  const ctx = cv.getContext('2d');

  /* 1. Background */
  const gg = ctx.createLinearGradient(0,0,0,SH);
  gg.addColorStop(0,bp.bg[0]); gg.addColorStop(1,bp.bg[1]);
  ctx.fillStyle=gg; ctx.fillRect(0,0,SW,SH);
  bp.draw(ctx,SW,SH);

  /* 2. Header */
  await drawHeader(ctx,th);

  /* 3. Photos — reload tiap foto dari dataURL bersih */
  for(let i=0;i<layout;i++){
    const py = HEADER+PADV+i*(sh.h+GAP);
    if(!shots[i]){ continue; }
    const img = await loadImg(shots[i]);
    if(!img){ continue; }
    const isOval = sh.type==='oval';
    const brd=9, bot=30;
    ctx.save();
    ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=16;ctx.shadowOffsetX=3;ctx.shadowOffsetY=4;
    ctx.fillStyle='#fff';
    if(isOval){
      ctx.beginPath();
      ctx.ellipse(PAD_X+sh.w/2,py+sh.h/2+bot/2,sh.w/2+brd,(sh.h+bot)/2+brd,0,0,Math.PI*2);
      ctx.fill();
    } else {
      rrect(ctx,PAD_X-brd,py-brd,sh.w+brd*2,sh.h+brd+bot,sh.r+4);
      ctx.fill();
    }
    ctx.shadowColor='transparent';ctx.shadowBlur=0;ctx.shadowOffsetX=0;ctx.shadowOffsetY=0;
    ctx.textAlign='center';
    safeFont(ctx,'bold 11px Nunito'); ctx.fillStyle=th.h1;
    ctx.fillText('✦ bey photobooth ✦', PAD_X+sh.w/2, py+sh.h+22);
    ctx.save();
    clipShape(ctx,PAD_X,py,sh.w,sh.h,sh.r,isOval);
    ctx.drawImage(img,PAD_X,py,sh.w,sh.h);
    const vig=ctx.createRadialGradient(PAD_X+sh.w/2,py+sh.h/2,sh.w*.28,PAD_X+sh.w/2,py+sh.h/2,sh.w*.72);
    vig.addColorStop(0,'transparent');vig.addColorStop(1,'rgba(0,0,0,.12)');
    ctx.fillStyle=vig;ctx.fillRect(PAD_X,py,sh.w,sh.h);
    ctx.restore();
    if(!isOval) drawCornerBrackets(ctx,PAD_X,py,sh.w,sh.h,th.acc);
    ctx.restore();
  }

  /* 4. Footer */
  await drawFooter(ctx,th,SH);

  /* 5. Ornaments */
  const togStars  = document.getElementById('togStars')?.checked  ?? true;
  const togDots   = document.getElementById('togDots')?.checked   ?? true;
  const togCorner = document.getElementById('togCorner')?.checked ?? true;
  const togSide   = document.getElementById('togSide')?.checked   ?? true;
  if(togStars)  drawOrnamentStars(ctx,SW,SH,th);
  if(togDots)   drawDotBorders(ctx,SW,SH,th);
  if(togSide)   drawSideOrn(ctx,SW,SH,th);
  if(togCorner) drawHeaderCornerOrn(ctx,SW,th);

  /* 6. Stickers */
  const cornerMap={tl:{x:32,y:HEADER+36},tr:{x:SW-32,y:HEADER+36},bl:{x:32,y:SH-FOOTER+30},br:{x:SW-32,y:SH-FOOTER+30},ml:{x:22,y:SH/2},mr:{x:SW-22,y:SH/2},tl2:{x:55,y:HEADER+70},tr2:{x:SW-55,y:HEADER+70}};
  placedStickers.forEach(ps=>{const pos=cornerMap[ps.corner]||cornerMap.tl;ps.draw(ctx,pos.x,pos.y,22,ps.color);});

  return cv;
}

/* Ambil blob dari canvas final — dijamin tidak tainted */
function canvasToBlob(cv, mime='image/png', q=0.95) {
  return new Promise((resolve, reject) => {
    try {
      cv.toBlob(blob => blob ? resolve(blob) : reject(new Error('toBlob null')), mime, q);
    } catch(e) { reject(e); }
  });
}

async function toResult(){
  go('pageResult');
  document.getElementById('resultCap').textContent = captionObj.text;
  const imgEl = document.getElementById('resultImg');
  imgEl.src = '';
  imgEl.alt = 'memuat...';
  stripDataUrl = null;
  window._finalBlob = null;

  const loadingEl = document.getElementById('resultLoadingMsg');
  if(loadingEl) loadingEl.style.display = 'block';

  try {
    const cv = await buildFinalCanvas();
    const blob = await canvasToBlob(cv, 'image/png');
    window._finalBlob = blob;
    stripDataUrl = URL.createObjectURL(blob);
    imgEl.src = stripDataUrl;
    imgEl.alt = 'photo strip';
  } catch(e) {
    imgEl.alt = 'gagal render';
    toast('render gagal: ' + e.message, 'err');
    console.error('toResult error:', e);
  } finally {
    if(loadingEl) loadingEl.style.display = 'none';
  }
}

async function dl(){
  // Kalau blob belum ada, render dulu
  if(!window._finalBlob && !stripDataUrl){
    toast('⏳ mohon tunggu, sedang merender...','');
    try {
      const cv = await buildFinalCanvas();
      window._finalBlob = await canvasToBlob(cv, 'image/png');
    } catch(e){
      toast('gagal render: '+e.message,'err'); return;
    }
  }
  try {
    const blob = window._finalBlob || await fetch(stripDataUrl).then(r=>r.blob());
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.download = `photobooth-bey-${Date.now()}.png`;
    a.href     = url;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(()=>URL.revokeObjectURL(url), 10000);
    toast('photo strip downloaded! 💙','ok');
  } catch(e){
    toast('gagal download: '+e.message,'err');
  }
}

let _shareInProgress = false;
async function sharePhoto(){
  // Guard: mencegah error "An earlier share has not yet completed"
  if(_shareInProgress){ toast('share sedang berjalan, tunggu sebentar...',''); return; }

  if(!window._finalBlob){
    toast('⏳ mohon tunggu, sedang merender...','');
    try {
      const cv = await buildFinalCanvas();
      window._finalBlob = await canvasToBlob(cv, 'image/png');
    } catch(e){
      toast('gagal render: '+e.message,'err'); return;
    }
  }

  _shareInProgress = true;
  try {
    const file = new File([window._finalBlob], 'photobooth-bey.png', {type:'image/png'});
    if(navigator.share && navigator.canShare({files:[file]})){
      await navigator.share({title:'Happy Birthday Bey! 💙', files:[file]});
      toast('berhasil share! 💙','ok');
    } else {
      await dl();
      toast('Share tidak didukung, foto didownload! 📥','');
    }
  } catch(e){
    if(e.name !== 'AbortError') toast('gagal share: '+e.message,'err');
  } finally {
    _shareInProgress = false;
  }
}
function resetAll(){
  stripDataUrl=null; window._finalBlob=null;
  resetShots();placedStickers=[];cornerCursor=0;
  captionObj=CAPS.vibe[0];themeId='sky';shapeId='rounded-md';bgPatId='polka-pink';
  facingMode='user';camTimerSecs=0;
  document.querySelectorAll('.t-pill').forEach((p,i)=>p.classList.toggle('active',i===0));
  if(stream){stream.getTracks().forEach(t=>t.stop());stream=null;}
  document.getElementById('permScreen').style.display='block';
  document.getElementById('videoBox').style.display='none';
  buildFrameThemeGrid();buildShapeGrid();buildBgPatternGrid();buildCapPills('vibe');buildStickerPanel();
  document.querySelectorAll('.ctab').forEach((b,i)=>b.classList.toggle('active',i===0));
  go('pageWelcome');
}

/* ─── EXPOSE ────────────────────────────── */
Object.assign(window,{go,pickLayout,startCam,flipCam,shoot,resetShots,clearStickers,capTab,onCustomCap,toResult,dl,sharePhoto,resetAll,schedRender,setTimerSecs});