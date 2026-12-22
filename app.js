const SHP={"circle": "M21.00 12.00L20.96 11.12L20.83 10.24L20.61 9.39L20.31 8.56L19.94 7.76L19.48 7.00L18.96 6.29L18.36 5.64L17.71 5.04L17.00 4.52L16.24 4.06L15.44 3.69L14.61 3.39L13.76 3.17L12.88 3.04L12.00 3.00L11.12 3.04L10.24 3.17L9.39 3.39L8.56 3.69L7.76 4.06L7.00 4.52L6.29 5.04L5.64 5.64L5.04 6.29L4.52 7.00L4.06 7.76L3.69 8.56L3.39 9.39L3.17 10.24L3.04 11.12L3.00 12.00L3.04 12.88L3.17 13.76L3.39 14.61L3.69 15.44L4.06 16.24L4.52 17.00L5.04 17.71L5.64 18.36L6.29 18.96L7.00 19.48L7.76 19.94L8.56 20.31L9.39 20.61L10.24 20.83L11.12 20.96L12.00 21.00L12.88 20.96L13.76 20.83L14.61 20.61L15.44 20.31L16.24 19.94L17.00 19.48L17.71 18.96L18.36 18.36L18.96 17.71L19.48 17.00L19.94 16.24L20.31 15.44L20.61 14.61L20.83 13.76L20.96 12.88Z", "tri": "M12.00 2.80L21.60 20.00L2.40 20.00Z", "sq": "M20.50 3.50L20.50 20.50L3.50 20.50L3.50 3.50Z", "heart": "M12.00 8.30L12.06 7.89L12.20 7.42L12.36 7.04L12.58 6.62L13.04 5.97L13.65 5.36L14.14 4.99L14.40 4.84L14.98 4.57L15.28 4.47L15.92 4.33L16.25 4.29L16.91 4.30L17.59 4.40L17.92 4.49L18.56 4.75L19.17 5.09L19.46 5.30L19.98 5.76L20.43 6.30L20.63 6.59L20.94 7.21L21.16 7.86L21.23 8.19L21.28 8.88L21.23 9.58L21.16 9.92L20.94 10.62L20.63 11.30L19.98 12.30L19.46 12.95L18.56 13.88L17.59 14.79L14.98 17.04L13.65 18.33L13.04 19.04L12.46 19.87L12.14 20.51L12.04 20.84L12.00 21.06L11.96 20.84L11.86 20.51L11.54 19.87L10.96 19.04L10.35 18.33L9.02 17.04L6.41 14.79L5.44 13.88L4.54 12.95L4.02 12.30L3.37 11.30L3.06 10.62L2.84 9.92L2.77 9.58L2.72 8.88L2.77 8.19L2.84 7.86L3.06 7.21L3.37 6.59L3.57 6.30L4.02 5.76L4.54 5.30L4.83 5.09L5.44 4.75L6.08 4.49L6.41 4.40L7.09 4.30L7.75 4.29L8.08 4.33L8.72 4.47L9.02 4.57L9.60 4.84L9.86 4.99L10.35 5.36L10.96 5.97L11.42 6.62L11.64 7.04L11.80 7.42L11.94 7.89Z", "star": "M12.00 2.80L14.41 9.48L21.51 9.71L15.90 14.07L17.88 20.89L12.00 16.90L6.12 20.89L8.10 14.07L2.49 9.71L9.59 9.48Z", "dia": "M12.00 1.80L19.60 12.00L12.00 22.20L4.40 12.00Z", "spade": "M13.26 13.38L13.97 13.95L14.47 14.22L15.02 14.43L15.60 14.56L16.21 14.60L16.83 14.55L17.44 14.41L18.04 14.17L18.60 13.85L19.11 13.46L19.56 13.00L19.94 12.48L20.23 11.91L20.42 11.31L20.52 10.69L20.52 10.05L20.42 9.41L20.34 9.09L20.09 8.46L19.76 7.83L19.11 6.92L18.60 6.34L17.75 5.49L14.74 2.86L13.52 1.67L12.95 1.02L12.43 0.26L12.13 -0.33L12.00 -0.84L11.87 -0.33L11.57 0.26L11.05 1.02L10.48 1.67L9.26 2.86L6.86 4.94L5.96 5.77L5.14 6.63L4.66 7.22L4.06 8.14L3.77 8.77L3.66 9.09L3.51 9.73L3.48 10.05L3.48 10.69L3.51 11.00L3.66 11.61L3.91 12.20L4.24 12.74L4.66 13.24L5.14 13.67L5.68 14.02L6.25 14.30L6.86 14.49L7.48 14.58L8.09 14.59L8.69 14.50L9.26 14.33L9.79 14.09L10.27 13.79L10.74 13.38L8.40 21.50L15.60 21.50Z", "club": "M16.29 6.79L16.25 6.37L16.14 5.85L16.01 5.45L15.79 4.97L15.58 4.61L15.26 4.19L14.89 3.81L14.48 3.48L14.03 3.21L13.65 3.03L13.15 2.86L12.63 2.75L12.11 2.70L11.58 2.72L11.16 2.78L10.65 2.92L10.26 3.07L9.79 3.31L9.35 3.61L9.03 3.89L8.68 4.27L8.42 4.61L8.16 5.07L7.99 5.45L7.83 5.96L7.75 6.37L7.70 6.89L7.71 7.32L7.76 7.74L7.89 8.25L8.03 8.65L8.24 9.08L7.53 8.93L6.79 8.91L6.06 9.00L5.35 9.23L4.70 9.57L4.11 10.01L3.61 10.55L3.21 11.17L2.92 11.85L2.75 12.57L2.70 13.31L2.73 13.73L2.80 14.14L3.03 14.85L3.37 15.50L3.81 16.09L4.35 16.59L4.97 16.99L5.65 17.28L6.37 17.45L7.11 17.50L7.84 17.42L8.55 17.21L9.21 16.89L9.87 16.40L8.40 21.50L15.60 21.50L14.13 16.40L14.52 16.72L14.97 16.99L15.45 17.21L15.85 17.34L16.37 17.45L16.79 17.49L17.21 17.49L17.74 17.44L18.25 17.31L18.65 17.17L19.03 16.99L19.48 16.72L19.89 16.39L20.26 16.01L20.58 15.59L20.79 15.23L21.01 14.75L21.17 14.24L21.27 13.73L21.30 13.20L21.27 12.67L21.17 12.16L21.01 11.65L20.79 11.17L20.39 10.55L19.89 10.01L19.30 9.57L18.65 9.23L17.94 9.00L17.21 8.91L16.47 8.93L15.76 9.08L16.01 8.55L16.20 7.94L16.28 7.42Z", "note": "M11.40 3.00L11.40 15.57L10.83 15.33L10.14 15.21L9.40 15.22L8.73 15.34L7.98 15.61L7.29 15.99L6.67 16.46L6.22 16.95L5.84 17.54L5.62 18.16L5.57 18.50L5.56 18.77L5.65 19.28L5.77 19.58L5.90 19.80L6.25 20.18L6.46 20.35L6.77 20.52L7.39 20.73L8.02 20.80L8.68 20.77L9.44 20.61L10.10 20.36L10.86 19.92L11.20 19.65L11.51 19.36L11.78 19.05L12.01 18.72L12.19 18.39L12.34 18.00L13.20 18.00L13.20 7.00L19.00 11.00L19.00 7.50L13.20 3.00Z", "sun": "M13.00 5.40L13.00 1.20L11.00 1.20L11.00 5.40ZM17.37 8.04L20.34 5.07L18.93 3.66L15.96 6.63ZM8.04 6.63L5.07 3.66L3.66 5.07L6.63 8.04ZM5.40 11.00L1.20 11.00L1.20 13.00L5.40 13.00ZM16.79 11.65L16.73 11.18L16.63 10.72L16.48 10.27L16.29 9.84L16.06 9.43L15.78 9.05L15.48 8.69L15.14 8.37L14.76 8.08L14.37 7.82L13.95 7.61L13.51 7.44L13.05 7.32L12.59 7.24L12.12 7.20L11.65 7.21L11.18 7.27L10.72 7.37L10.27 7.52L9.84 7.71L9.43 7.94L9.05 8.22L8.69 8.52L8.37 8.86L8.08 9.24L7.82 9.63L7.61 10.05L7.44 10.49L7.32 10.95L7.24 11.41L7.20 11.88L7.21 12.35L7.27 12.82L7.37 13.28L7.52 13.73L7.71 14.16L7.94 14.57L8.22 14.95L8.52 15.31L8.86 15.63L9.24 15.92L9.63 16.18L10.05 16.39L10.49 16.56L10.95 16.68L11.41 16.76L11.88 16.80L12.35 16.79L12.82 16.73L13.28 16.63L13.73 16.48L14.16 16.29L14.57 16.06L14.95 15.78L15.31 15.48L15.63 15.14L15.92 14.76L16.18 14.37L16.39 13.95L16.56 13.51L16.68 13.05L16.76 12.59L16.80 12.12ZM18.60 13.00L22.80 13.00L22.80 11.00L18.60 11.00ZM6.63 15.96L3.66 18.93L5.07 20.34L8.04 17.37ZM18.93 20.34L20.34 18.93L17.37 15.96L15.96 17.37ZM11.00 22.80L13.00 22.80L13.00 18.60L11.00 18.60Z", "flower": "M16.33 6.04L16.18 5.42L16.02 5.02L15.83 4.63L15.60 4.27L15.11 3.69L14.79 3.40L14.44 3.14L13.78 2.78L13.38 2.62L12.96 2.51L12.54 2.43L12.11 2.40L11.35 2.45L10.62 2.62L10.02 2.87L9.47 3.20L8.97 3.61L8.53 4.09L8.12 4.73L7.86 5.32L7.67 6.04L7.05 5.99L6.41 6.04L5.78 6.18L5.27 6.37L4.79 6.62L4.26 6.99L3.79 7.44L3.46 7.86L3.17 8.32L2.99 8.71L2.84 9.12L2.72 9.64L2.67 10.07L2.66 10.50L2.70 11.04L2.79 11.46L2.95 11.98L3.12 12.37L3.34 12.75L3.59 13.10L3.94 13.50L4.26 13.79L4.61 14.05L4.99 14.28L4.70 15.03L4.56 15.78L4.56 16.53L4.68 17.28L4.92 17.99L5.12 18.38L5.35 18.74L5.83 19.32L6.41 19.80L7.06 20.18L7.77 20.45L8.51 20.59L9.27 20.59L10.01 20.48L10.73 20.23L11.39 19.87L12.00 19.37L12.35 19.68L12.70 19.92L13.08 20.14L13.57 20.35L13.99 20.48L14.52 20.57L15.06 20.61L15.49 20.59L15.91 20.52L16.33 20.42L16.74 20.27L17.23 20.04L17.59 19.80L18.01 19.47L18.39 19.08L18.65 18.74L18.94 18.28L19.20 17.69L19.35 17.17L19.44 16.53L19.45 15.99L19.37 15.35L19.23 14.83L19.01 14.28L19.57 13.93L20.06 13.50L20.54 12.93L20.88 12.37L21.16 11.67L21.30 11.04L21.35 10.39L21.28 9.64L21.19 9.22L21.05 8.81L20.72 8.13L20.48 7.77L20.21 7.44L19.65 6.92L19.02 6.51L18.33 6.22L17.91 6.10L17.38 6.01L16.84 5.99ZM14.40 12.06L14.34 12.53L14.19 12.97L13.96 13.38L13.65 13.74L13.28 14.03L12.86 14.24L12.41 14.36L11.94 14.40L11.47 14.34L11.03 14.19L10.62 13.96L10.26 13.65L9.97 13.28L9.76 12.86L9.64 12.41L9.60 11.94L9.66 11.47L9.81 11.03L10.04 10.62L10.35 10.26L10.72 9.97L11.14 9.76L11.59 9.64L12.06 9.60L12.53 9.66L12.97 9.81L13.38 10.04L13.74 10.35L14.03 10.72L14.24 11.14L14.36 11.59Z", "cloud": "M18.60 10.33L18.52 9.54L18.40 9.01L18.17 8.36L17.87 7.74L17.50 7.16L17.15 6.74L16.66 6.26L16.11 5.84L15.52 5.50L14.89 5.23L14.36 5.07L13.69 4.94L13.00 4.90L12.45 4.93L11.77 5.04L11.11 5.23L10.48 5.50L9.89 5.84L9.34 6.26L8.76 6.84L8.34 7.39L7.94 8.11L7.68 8.74L7.50 9.43L6.99 9.51L6.56 9.63L6.14 9.79L5.64 10.05L5.26 10.31L4.83 10.67L4.52 11.00L4.24 11.35L3.94 11.83L3.71 12.34L3.54 12.88L3.45 13.33L3.40 13.89L3.42 14.45L3.51 15.01L3.67 15.55L3.94 16.17L4.24 16.65L4.67 17.17L5.08 17.56L5.64 17.95L6.14 18.21L6.66 18.40L7.33 18.55L8.00 18.60L8.67 18.55L9.34 18.40L9.88 18.20L17.70 18.20L18.38 18.12L18.95 17.97L19.49 17.73L20.06 17.35L20.56 16.89L20.93 16.42L21.26 15.82L21.46 15.27L21.58 14.59L21.60 14.00L21.52 13.42L21.37 12.85L21.13 12.31L20.75 11.74L20.36 11.30L19.90 10.93L19.31 10.58Z"};
{
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const REDUCE=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* 경력 기간 자동 계산 */
document.querySelectorAll('[data-since]').forEach(el=>{const [y,m]=el.dataset.since.split('-').map(Number);const d=new Date();let mo=(d.getFullYear()-y)*12+(d.getMonth()+1-m);el.textContent=Math.floor(mo/12)+'년 '+(mo%12)+'개월'});
/* 숫자 올라가기 */
function countUp(el){const n=+el.dataset.n;if(REDUCE||!n)return;const u=el.dataset.u||'';let t0=null;const f=t=>{t0??=t;const k=Math.min(1,(t-t0)/1100);el.textContent=Math.round(n*(1-(1-k)**3))+u;if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
/* 화면에 들어올 때 */
const onShow=(el,fn,th=.35)=>{if(!el)return;if(!('IntersectionObserver' in window)){fn();return}const o=new IntersectionObserver(es=>{if(es[0].isIntersecting){fn();o.disconnect()}},{threshold:th});o.observe(el)};

/* ---------- 대칭 그리기 ---------- */
function mirrorPad(cv,opt){
 const x=cv.getContext('2d'),W=cv.width,H=cv.height;
 const st={color:'#1f5a45',size:10,guide:false,quad:false,drawing:false,lx:0,ly:0};
 function base(){
  x.fillStyle='#fff';x.fillRect(0,0,W,H);
  x.save();x.setLineDash([10,10]);x.strokeStyle='#9fb8a8';x.lineWidth=3;
  x.beginPath();x.moveTo(W/2,0);x.lineTo(W/2,H);x.stroke();
  if(st.quad){x.beginPath();x.moveTo(0,H/2);x.lineTo(W,H/2);x.stroke()}
  x.restore();
  x.fillStyle='rgba(31,90,69,.05)';x.fillRect(W/2,0,W/2,H);
  if(st.guide){x.save();x.setLineDash([6,8]);x.strokeStyle='#b9cbbf';x.lineWidth=4;x.lineJoin='round';
   const c=W/2;x.beginPath();x.moveTo(c,560);x.lineTo(c-40,560);x.quadraticCurveTo(c-22,540,c-22,500);x.lineTo(c-18,360);
   const cr=[[c-18,360],[c-90,372],[c-170,330],[c-215,260],[c-200,180],[c-145,118],[c-70,84],[c,74]];
   for(let i=1;i<cr.length;i++){const a=cr[i-1],b=cr[i],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=mx-c,dy=my-250,l=Math.hypot(dx,dy)||1;x.quadraticCurveTo(mx+dx/l*34,my+dy/l*34,b[0],b[1])}
   x.stroke();x.restore()}
 }
 function seg(a,b,c,d){
  const pts=[[a,b,c,d],[W-a,b,W-c,d]];
  if(st.quad)pts.push([a,H-b,c,H-d],[W-a,H-b,W-c,H-d]);
  x.strokeStyle=st.color;x.lineWidth=st.size;x.lineCap='round';
  for(const p of pts){x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(p[2],p[3]);x.stroke()}
 }
 const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
 function stamp(px,py){
  const [k,o]=st.stamp.split(':');const p=new Path2D(SHP[k]);const sz=st.ssize||60,f=sz/24;
  x.save();x.fillStyle=x.strokeStyle=st.color;x.lineWidth=2/f*f;x.lineJoin='round';
  const at=(qx,qy,fx,fy)=>{x.save();x.translate(qx,qy);x.scale(fx*f,fy*f);x.translate(-12,-12);x.lineWidth=2;if(o)x.stroke(p);else x.fill(p,'evenodd');x.restore()};
  at(px,py,1,1);at(W-px,py,-1,1);
  if(st.quad){at(px,H-py,1,-1);at(W-px,H-py,-1,-1)}
  x.restore();
 }
 cv.addEventListener('pointerdown',e=>{opt&&opt.onStart&&opt.onStart();const[px,py]=pos(e);if(st.stamp){stamp(px,py);return}st.drawing=true;cv.setPointerCapture(e.pointerId);[st.lx,st.ly]=[px,py];seg(st.lx,st.ly,st.lx,st.ly)});
 cv.addEventListener('pointermove',e=>{if(!st.drawing)return;const[a,b]=pos(e);seg(st.lx,st.ly,a,b);st.lx=a;st.ly=b});
 const end=()=>st.drawing=false;cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
 base();
 return{st,base,seg,W,H,x};
}


if($('#gal')){
/* ---------- 개발물 갤러리 ---------- */
const works=[
 ['월간 교육자료','10월 · 거울','거울 동시와 표정 놀이로 일상의 호기심을 탐구로 이은 월안','monthly-10.jpg','10-mosaic.pdf'],
 ['월간 교육자료','9월 · 한가위','추석의 의미와 전통문화를 그림으로 소개한 월안','monthly-09.jpg','09-mosaic.pdf'],
 ['월간 교육자료','8월 · 땅의 자연물','흙과 돌에 대한 관심을 동시와 가정 연계 놀이로 푼 월안','monthly-08.jpg','08-mosaic.pdf'],
 ['월간 교육자료','6–7월 · 여름 자연물','여름 놀이 이야기와 동요로 계절을 가정까지 이은 월안','monthly-06-07.jpg','06-07-mosaic.pdf'],
 ['주간 소식지','바다야, 우리가 지켜줄게','바다 생물에 대한 호기심을 환경 보호로 연결한 소식지','newsletter-6-1-mosaic.jpg',''],
 ['주간 소식지','참반의 수박 감각체험','오감 체험의 순간을 사진과 글로 구성한 소식지','newsletter-7-2-mosaic.jpg',''],
 ['주간 소식지','즐거운 흙 감각체험','흙을 탐색하는 과정을 이야기로 풀어낸 소식지','newsletter-8-4-mosaic.jpg',''],
 ['주간 소식지','풍성한 한가위 보내요','전통문화 활동을 가정에 전한 소식지','newsletter-9-4-mosaic.jpg',''],
 ['프로젝트 보고서','나무 프로젝트','25일간의 주제연구수업을 31쪽으로 엮은 보고서','tree-project-mosaic.jpg','tree-project-mosaic.pdf'],
 ['프로젝트 기록','휴지 프로젝트','탐색 놀이를 환경 실천으로 확장한 16쪽 기록','tissue-project-mosaic.jpg','tissue-project-mosaic.pdf']
];
const gal=$('#gal');
gal.innerHTML=works.map(w=>`<a ${w[4]?`href="${w[4].endsWith('.html')?w[4]:'pdfs/'+w[4]}" target="_blank" rel="noopener"`:'href="#works"'}><img src="assets/${w[3]}" alt="${esc(w[1])}" loading="lazy"><div><b>${w[0]}</b><h3>${esc(w[1])}</h3><p>${esc(w[2])}</p></div></a>`).join('');
const step=d=>{const c=gal.children[0];gal.scrollBy({left:d*(c.offsetWidth+16),behavior:'smooth'})};
$('#gPrev').onclick=()=>step(-1);$('#gNext').onclick=()=>step(1);
gal.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){step(1);e.preventDefault()}if(e.key==='ArrowLeft'){step(-1);e.preventDefault()}});

}
if($('#heroCv')){
/* 히어로: 대칭 나무를 저절로 그려 보여 주기 */
const hero=mirrorPad($('#heroCv'),{onStart:()=>{demo=false;const k=$('#heroSk');if(k){k.classList.add('off');setTimeout(()=>k.remove(),450)}}});
if(REDUCE&&$('#heroSk'))$('#heroSk').remove();
let demo=true;
{
 const c=400,X=hero.x;
 const ops=[
  {t:'poly',col:'#7a4e33',pts:[[c,330],[c-20,330],[c-22,430],[c-26,520],[c-48,566],[c,566]]},
  {t:'line',col:'#7a4e33',w:13,pts:[[c-20,430],[c-60,380],[c-110,345]]},
  {t:'dot',col:'#5aa77a',x:c-150,y:300,r:70},{t:'dot',col:'#5aa77a',x:c-200,y:225,r:62},
  {t:'dot',col:'#4f9a6c',x:c-60,y:290,r:72},{t:'dot',col:'#5aa77a',x:c-140,y:160,r:70},
  {t:'dot',col:'#6ab888',x:c-60,y:120,r:72},{t:'dot',col:'#6ab888',x:c-80,y:210,r:80},
  {t:'dot',col:'#7fc79a',x:c-130,y:235,r:56},{t:'dot',col:'#7fc79a',x:c-30,y:180,r:60},
  {t:'dot',col:'#e8582a',x:c-180,y:260,r:13},{t:'dot',col:'#e8582a',x:c-95,y:150,r:12},
  {t:'dot',col:'#f2b134',x:c-130,y:310,r:12},{t:'dot',col:'#e8582a',x:c-45,y:260,r:13},
  {t:'line',col:'#9fb8a8',w:6,pts:[[c-220,568],[c,568]]}
 ];
 const mir=pts=>pts.map(([px,py])=>[800-px,py]);
 function draw(o,k){
  X.save();X.fillStyle=X.strokeStyle=o.col;X.lineCap=X.lineJoin='round';
  if(o.t==='dot'){X.globalAlpha=k;for(const px of [o.x,800-o.x]){X.beginPath();X.arc(px,o.y,o.r*(.3+.7*k),0,Math.PI*2);X.fill()}}
  else if(o.t==='poly'){X.globalAlpha=k;for(const P of [o.pts,mir(o.pts)]){X.beginPath();P.forEach(([px,py],i)=>i?X.lineTo(px,py):X.moveTo(px,py));X.closePath();X.fill()}}
  else{X.lineWidth=o.w;for(const P of [o.pts,mir(o.pts)]){const n=P.length-1,e=k*n;X.beginPath();X.moveTo(P[0][0],P[0][1]);for(let i=1;i<=n;i++){const f=Math.min(1,Math.max(0,e-(i-1)));if(f<=0)break;X.lineTo(P[i-1][0]+(P[i][0]-P[i-1][0])*f,P[i-1][1]+(P[i][1]-P[i-1][1])*f)}X.stroke()}}
  X.restore();
 }
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let i=0,k=0;
 function tick(){
  if(!demo)return;
  hero.base();for(let j=0;j<i;j++)draw(ops[j],1);
  if(i<ops.length){k=reduce?1:Math.min(1,k+.14);draw(ops[i],k);if(k>=1){i++;k=0}}
  if(i<ops.length)reduce?tick():requestAnimationFrame(tick);else{hero.st.color='#1f5a45';hero.st.size=10}
 }
 setTimeout(tick,400);
}
$('#heroClr').onclick=()=>{demo=false;hero.st.color='#1f5a45';hero.st.size=10;hero.base()};

}
if($('#cv0')){
/* ---------- 디지털 놀이 시안 ---------- */
let age=4,game=0;
const pad=mirrorPad($('#cv0'));
const colors=['#e53935','#ef6fa5','#f57c22','#f5c518','#8bc34a','#2e7d32','#2f80ed','#1f3a8a','#8e44ad','#8a5a3b','#1d1d1f'];
const cname=['빨강','분홍','주황','노랑','연두','초록','파랑','남색','보라','갈색','검정'];const C0=5;pad.st.color=colors[C0];
const STK=['circle','circle:o','tri','tri:o','sq','sq:o','heart','heart:o','star','star:o','dia','dia:o','spade','spade:o','club','club:o','note','sun','flower','cloud'];
const SNAME={circle:'원',tri:'삼각형',sq:'사각형',heart:'하트',star:'별',dia:'다이아',spade:'스페이드',club:'클로버',note:'음표',sun:'해',flower:'꽃',cloud:'구름'};
const sIcon=s=>{const[k,o]=s.split(':');return`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${SHP[k]}" ${o?'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"':'fill="currentColor" fill-rule="evenodd"'}/></svg>`};
$('#pal').innerHTML=colors.map((c,i)=>`<button type="button" class="sw" style="background:${c}" data-c="${c}" aria-label="${cname[i]}" aria-pressed="${i===C0}"></button>`).join('')+`<button type="button" class="addst" id="addSt" aria-expanded="false" aria-label="스티커 붙이기"></button><div class="stk" id="stk" style="--sel:${colors[C0]}" hidden>${STK.map(c=>`<button type="button" data-s="${c}" aria-label="${SNAME[c.split(':')[0]]}${c.includes(':')?' 테두리':''} 스티커">${sIcon(c)}</button>`).join('')}<span>원하는 곳을 눌러 붙여요 · 색을 누르면 다시 그리기</span></div>`;
$('#pal').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;const st=pad.st,stk=$('#stk'),add=$('#addSt');
 if(b.id==='addSt'){const open=stk.hidden;stk.hidden=!open;add.setAttribute('aria-expanded',open);return}
 if(b.dataset.s){st.stamp=b.dataset.s;stk.style.setProperty('--sel',st.color);stk.querySelectorAll('button').forEach(o=>o.setAttribute('aria-pressed',o===b));$('#cv0').style.cursor='copy';return}
 if(b.dataset.c){st.color=b.dataset.c;stk.style.setProperty('--sel',st.color);st.stamp=null;$('#cv0').style.cursor='crosshair';stk.querySelectorAll('button').forEach(o=>o.setAttribute('aria-pressed','false'));$('#pal').querySelectorAll('.sw').forEach(o=>o.setAttribute('aria-pressed',o===b))}
};
$('#g0c').onclick=()=>pad.base();

/* 거울 두 개 */
const cv1=$('#cv1'),k1=cv1.getContext('2d');let ang=90;
function shape(x,col){
 x.fillStyle=col;x.beginPath();x.ellipse(168,8,28,18,0,0,Math.PI*2);x.fill();
 x.beginPath();x.arc(190,-10,13,0,Math.PI*2);x.fill();
 x.fillStyle='#f2b134';x.beginPath();x.moveTo(202,-13);x.lineTo(216,-8);x.lineTo(202,-4);x.fill();
 x.fillStyle='#14261f';x.beginPath();x.arc(193,-13,2.5,0,Math.PI*2);x.fill();
}
function drawK(){
 const W=cv1.width,H=cv1.height,cx=W/2,cy=H*0.62;
 k1.fillStyle='#fff';k1.fillRect(0,0,W,H);
 const n=Math.round(360/ang),th=ang*Math.PI/180;
 for(let k=0;k<n;k++){
  k1.save();k1.translate(cx,cy);
  const ref=k%2===1;
  k1.rotate(-(ref?(k+1):k)*th);
  if(ref)k1.scale(1,-1);
  k1.rotate(-th/2);k1.globalAlpha=k?0.55:1;shape(k1,k?'#7fb59a':'#1f5a45');
  k1.restore();
 }
 k1.save();k1.translate(cx,cy);k1.lineCap='round';
 k1.strokeStyle='#3a6fd8';k1.lineWidth=9;
 k1.beginPath();k1.moveTo(0,0);k1.lineTo(300,0);k1.stroke();
 k1.beginPath();k1.moveTo(0,0);k1.lineTo(300*Math.cos(-th),300*Math.sin(-th));k1.stroke();
 k1.restore();
 k1.fillStyle='#14261f';k1.font='600 26px Pretendard, sans-serif';k1.fillText(ang+'°',cx+20,cy+44);
 $('#cnt').innerHTML=age===3?`오리가 모두 <b>${n}</b>마리 보여요!`:`진짜 오리 1마리, 거울 속 오리 <b>${n-1}</b>마리 · 모두 <b>${n}</b>마리`;
}
const angSet={3:[180,90],4:[180,120,90,60],5:[180,120,90,72,60,45,40,36,30]};
function renderAng(){
 if(!angSet[age].includes(ang))ang=90;
 $('#ang').innerHTML=angSet[age].map(a=>`<button type="button" data-v="${a}" aria-pressed="${a===ang}">${a}°</button>`).join('');
 drawK();
}
$('#ang').onclick=e=>{const b=e.target.closest('button');if(!b)return;ang=+b.dataset.v;renderAng()};

/* 비칠까? */
const items=[
 ['숟가락','#c9ccd1',1,'매끈하고 반짝여서 비쳐요. 볼록한 쪽과 오목한 쪽 모습이 달라요.'],
 ['나무 블록','#c9955f',0,'울퉁불퉁하고 빛을 흩어서 비치지 않아요.'],
 ['물웅덩이','#7fa8d6',1,'잔잔한 물은 거울처럼 하늘과 얼굴을 비춰요.'],
 ['털장갑','#e8582a',0,'보들보들한 털은 빛을 흩어서 비치지 않아요.'],
 ['은박지','#dfe3e8',1,'반짝이는 면은 비치지만 구겨지면 흐려져요.'],
 ['도화지','#f4f1ea',0,'겉이 거칠어서 비치지 않아요.'],
 ['꺼진 휴대폰 화면','#2b3138',1,'어둡고 매끈한 유리는 거울처럼 비쳐요.'],
 ['돌멩이','#9a9389',0,'겉이 거칠어서 비치지 않아요.']
];
function renderSort(){
 const list=age===3?items.slice(0,4):age===4?items.slice(0,6):items;
 $('#sort').innerHTML=list.map((it,i)=>`<div class="item" data-i="${i}"><div class="sw" style="background:${it[1]}"></div><b>${it[0]}</b><div class="bt"><button type="button" data-y="1">비쳐요</button><button type="button" data-y="0">안 비쳐요</button></div><div class="fb"></div></div>`).join('');
}
$('#sort').onclick=e=>{const b=e.target.closest('button');if(!b)return;const card=b.closest('.item'),it=items[+card.dataset.i],ok=+b.dataset.y===it[2];card.className='item '+(ok?'ok':'no');card.querySelector('.fb').textContent=(ok?'맞아요! ':'다시 볼까요? ')+(ok||age>3?it[3]:'')};
$('#g2r').onclick=renderSort;

/* 교사용 가이드 */
const G=[
 {name:'반쪽 그림 완성하기',goal:'거울 대칭을 그리며 경험한다.',
  lv:{3:'점선 나무를 따라 그리며 반쪽이 저절로 완성되는 재미를 느낀다.',4:'빈 판에 자유롭게 그리고, 거울 쪽에 무엇이 생기는지 말로 설명한다.',5:'위아래로도 비치는 네 방향 대칭에 도전하고, 대칭인 물건을 교실에서 찾는다.'},
  ask:['왼쪽에 그린 선이 오른쪽에서는 어디로 갔을까?','거울 쪽 그림은 내 그림과 무엇이 같고 무엇이 다를까?'],
  fb:'정답·오답 없이, 그리는 즉시 반대편에 같은 선이 나타납니다. 글 설명보다 눈으로 바로 확인하는 것이 어린이에게 더 쉽기 때문입니다.',real:'반쪽 그림 카드와 안전 거울: 카드 가운데에 거울을 세워 그림을 완성한다.',
  home:'거울 앞에서 한쪽 손만 흔들어 보고, 거울 속 나는 어느 손을 흔드는지 이야기해요.',time:'10–15분 · 개별 또는 2인'},
 {name:'거울 두 개, 몇 개로 보일까?',goal:'거울 사이 각도가 좁아질수록 비친 모습이 많아짐을 발견한다.',
  lv:{3:'두 각도만 비교하며 “많아졌다, 적어졌다”를 말한다.',4:'네 각도를 차례로 바꾸며 수를 세고, 각도와 개수의 관계를 짐작한다.',5:'각도를 예상하고 개수를 먼저 말해 본 뒤 확인한다.'},
  ask:['거울을 더 좁히면 오리는 어떻게 될까?','진짜 오리는 몇 마리일까?'],
  fb:'각도를 고르면 비친 모습과 개수가 바로 바뀝니다. 개수를 비교하며 규칙을 스스로 찾도록 했습니다.',real:'경첩으로 이은 안전 거울 두 장과 작은 인형: 각도를 직접 바꾸며 수를 센다.',
  home:'집에 있는 거울 두 개 사이에 작은 장난감을 두고 몇 개가 보이는지 세어 봐요.',time:'10분 · 소그룹'},
 {name:'비칠까, 안 비칠까?',goal:'매끈하고 반짝이는 물체가 거울처럼 비친다는 것을 안다.',
  lv:{3:'4가지 물건으로 예/아니요를 고르고 실제 물건으로 확인한다.',4:'6가지 물건을 분류하고 비치는 물건의 공통점을 말한다.',5:'8가지 물건을 분류하고 “조금 비치는” 경우가 왜 생기는지 이야기한다.'},
  ask:['비치는 물건들은 만져 보면 어떤 느낌일까?','숟가락 앞과 뒤에 비친 얼굴은 왜 다를까?'],
  fb:'고르면 “맞아요!” 또는 “다시 볼까요?”로 답하고 이유를 보여 줍니다. 만 3세에게는 틀렸을 때 이유 대신 다시 해 보도록만 안내합니다.',real:'물건 바구니(숟가락, 은박지, 블록, 털장갑 등): 화면에서 고른 답을 손으로 확인한다.',
  home:'집에서 내 얼굴이 비치는 물건을 세 가지 찾아 사진이나 그림으로 남겨요.',time:'15분 · 대그룹 후 영역 놀이'}
];
function renderGuide(){
 const g=G[game];
 $('#guide').innerHTML=`<h3>교사용 가이드 · ${g.name}</h3><dl>
 <div class="why"><div><dt>목표</dt><dd>${g.goal}</dd></div>
 <div><dt>피드백 방식</dt><dd>${g.fb}</dd></div>
 <div><dt>실물 확장 놀이</dt><dd>${g.real}</dd></div></div>
 <div><dt>만 ${age}세 난이도</dt><dd>${g.lv[age]}</dd></div>
 <div><dt>발문 예시</dt><dd><ul>${g.ask.map(a=>`<li>${a}</li>`).join('')}</ul></dd></div>
 <div><dt>가정 연계</dt><dd>${g.home}</dd></div>
 <div><dt>운영</dt><dd>${g.time}</dd></div></dl>`;
}
function applyAge(){
 pad.st.guide=age===3;pad.st.quad=age===5;pad.st.size=age===3?16:10;pad.base();
 $('#g0t').textContent=age===5?'한 곳에 그리면 네 곳에 거울처럼 나타나요':age===3?'점선을 따라 왼쪽에 그려 보세요':'왼쪽에 그리면 오른쪽에 거울처럼 나타나요';
 renderAng();renderSort();renderGuide();
}
document.querySelectorAll('.seg [data-a]').forEach(b=>b.onclick=()=>{age=+b.dataset.a;document.querySelectorAll('.seg [data-a]').forEach(o=>o.setAttribute('aria-pressed',o===b));applyAge()});
document.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{game=+b.dataset.g;document.querySelectorAll('[data-g]').forEach(o=>o.setAttribute('aria-pressed',o===b));[0,1,2].forEach(i=>$('#g'+i).hidden=i!==game);renderGuide()});
applyAge();


}
if($('#tl')){
/* ---------- 거울 프로젝트 ---------- */
const ACT={
 '1':['거울 만나기','거울을 자유롭게 들여다보고 만져 보며 탐색을 시작했습니다. 익숙하던 거울을 자기 방법으로 살펴보며 비치는 모습에 관심을 가졌습니다.','거울을 돌리니까 천장이 보여요.'],
 '1-1':['유치원 거울 찾기','교실 곳곳에 있는 거울을 찾아 나섰습니다. 평소 지나치던 공간을 다시 살펴보며 거울을 찾아내는 기쁨을 나눴습니다.','선생님, 이것 보세요. 내가 보여요!','a08'],
 '2':['거울은 어떻게 생겼을까?','거울의 앞뒤를 살피고 손끝으로 표면을 만져 생김새와 촉감을 탐색했습니다. 앞면과 뒷면의 차이를 발견하며 거울 자체에도 주의를 기울였습니다.','뒤에는 내 얼굴이 안 보여요.'],
 '2-1':['모양과 크기가 다른 거울','가정에서 가져온 거울들의 닮은 점과 다른 점을 찾았습니다. 어린이들이 스스로 정한 기준으로 거울을 모으고 분류했습니다.','동그란 거울끼리 여기 놓자.'],
 '3':['거울 속에 내가 있어요','거울에 비친 얼굴과 몸을 자세히 관찰했습니다. 평소 눈여겨보지 않던 자신의 모습을 새롭게 발견했습니다.','내 눈 속에 까만 동그라미가 있어요.','a11'],
 '3-1':['표정 따라 하기','감정 카드 속 표정을 거울을 보며 따라 했습니다. 눈썹과 입의 움직임에 따라 표정이 달라지는 것을 확인하고 표정에 담긴 기분도 이야기했습니다.','놀란 얼굴은 입이 동그라미예요.'],
 '4':['친구의 거울이 되어주기','투명한 벽을 사이에 두고 친구와 마주 서서 서로의 거울이 되었습니다. 움직임을 만드는 역할과 따라 하는 역할을 번갈아 맡았습니다.','우리 손이 만났어요!','a13'],
 '4-1':['거울 춤을 추어요','따라 하기 놀이가 음악에 맞춘 거울 춤으로 확장되었습니다. 자신의 움직임이 그대로 비치는 모습을 몸으로 즐겼습니다.','우리 같이 춤추는 것 같아요.','a14'],
 '5':['거울에는 무엇이 비칠까?','손거울로 교실의 놀잇감과 천장, 하늘을 비추어 보았습니다. 방향에 따라 얼굴뿐 아니라 먼 하늘과 주변 공간도 비친다는 것을 경험했습니다.','거울 속에 하늘이 있어요!','a15'],
 '5-1':['만약 내가 하늘을 난다면?','거울 속 하늘을 바라보던 감상이 상상 놀이로 이어졌습니다. 하늘을 나는 자신의 모습을 그림으로 표현하고 이야기를 들려주었습니다.','내가 하늘을 나는 것 같아요.','a16'],
 '5-2':['가까이, 멀리 비추어 보아요','거울과의 거리를 바꾸며 얼굴과 놀잇감을 관찰했습니다. 같은 대상도 거리에 따라 비치는 모습이 달라진다는 것을 알았습니다.','뒤로 가니까 내 몸도 보여요.','a17'],
 '6':['거울 속 모습이 이상해요','한쪽 손을 들며 거울 속 움직임을 비교했습니다. 거울 속 모습이 서로 마주 보는 대칭으로 나타난다는 것을 몸으로 탐색했습니다.','나는 이 손을 들었는데 거울 친구는 반대 손 같아요.','a18'],
 '6-1':['거울을 가리면 어떻게 될까?','종이로 거울 일부를 가리며 보이는 부분과 가려진 부분을 살폈습니다. 가려지지 않은 부분을 통해 모습이 비친다는 것을 탐색했습니다.','종이를 떼니까 다시 보여요!'],
 '7':['거울을 움직이면 무엇이 보일까?','거울을 세우고 눕히고 기울이며 방향을 바꾸어 보았습니다. 방향과 위치에 따라 비치는 대상과 보이는 범위가 달라짐을 경험했습니다.','거울을 내리니까 바닥이 나와요.','a20'],
 '7-1':['거울 길 찾기','블록 길 모퉁이 너머에 숨긴 놀잇감을 거울로 찾았습니다. 직접 보기 어려운 곳을 거울로 살피는 방법을 친구와 나눴습니다.','찾았다! 자동차가 여기 있어요.','a21'],
 '8':['어두운 곳에서도 보일까?','밝은 곳과 어두운 곳에서 같은 대상을 비추어 비교했습니다. 거울 속 모습을 보려면 빛이 필요하다는 사실을 스스로 깨달았습니다.','아까는 눈이 잘 보였는데 지금은 잘 안 보여요.'],
 '9':['빛을 비춰요','손전등 빛을 거울에 비추자 다른 쪽 벽에 빛이 나타났습니다. 거울이 닿은 빛의 방향을 바꾼다는 것을 알아 갔습니다.','손전등은 여기 있는데 빛은 저기에 있어요!'],
 '9-1':['움직이는 빛을 따라가요','거울을 기울여 반사된 빛을 원하는 표시까지 보내는 놀이를 했습니다. 자신의 움직임으로 빛을 조절하는 즐거움을 경험했습니다.','빛이 도망가요!','a24'],
 '10':['색 거울 놀이','손전등 앞에 색 셀로판지를 대고 거울로 색 빛을 보냈습니다. 재료를 바꾸면 빛의 색이, 거울을 움직이면 빛의 위치가 달라졌습니다.','하얀 빛이 빨간색처럼 보여요.'],
 '10-1':['미러볼 댄스파티','미러볼에 반사된 빛 속에서 댄스파티를 열었습니다. 반사된 빛이 공간을 채우는 모습을 몸으로 즐겼습니다.','빛이 빙글빙글 돌아요.','a26'],
 '11':['거울처럼 반짝여요','숟가락, 쟁반, 은박지처럼 반짝이는 물건에 얼굴을 비추어 비교했습니다. 표면의 매끄러움과 굽은 모양에 따라 비치는 모습이 다름을 경험했습니다.','숟가락에도 내가 보여요.'],
 '11-1':['반짝이는 길','은박지와 안전거울을 이어 반짝이는 놀이길을 만들었습니다. 원하는 장면을 위해 재료와 거울 기울기를 바꾸며 길을 고쳐 나갔습니다.','길 밑에도 자동차가 있어요.','a28'],
 '11-2':['물에도 모습이 비쳐요','물을 담은 그릇에 얼굴과 주변을 비추어 보았습니다. 수면 상태에 따라 비친 모습이 달라지는 것을 보며 탐구를 자연물로 넓혔습니다.','내 얼굴이 흔들려요!'],
 '12':['거울마다 모습이 달라요','평평한 거울과 굽은 거울을 나란히 놓고 비교했습니다. 비추는 면의 형태에 따라 모습이 달라질 수 있음을 알아 갔습니다.','여기서는 얼굴이 길쭉해요.'],
 '12-1':['볼록거울과 오목거울','볼록거울과 오목거울의 생김새와 이름을 알아보았습니다. 거리와 위치에 따라 상이 커지거나 거꾸로 보이는 것을 탐색했습니다.','뒤로 가니까 거꾸로 보여요!','a31'],
 '13':['거울 두 개가 만났어요','거울 두 개 사이에 놀잇감을 두고 몇 개로 보이는지 세었습니다. 거울을 벌리고 오므리며 하나가 여러 개로 보이는 현상을 경험했습니다.','거울을 접으니까 더 많이 보여요.','a32'],
 '13-1':['거울 속으로 계속 이어져요','거울을 마주 보게 놓고 끝없이 이어지는 모습을 들여다보았습니다. 놀잇감 하나를 움직이면 거울 속 모습이 모두 움직인다는 것을 발견했습니다.','하나만 움직였는데 다 움직여요.','a33'],
 '13-2':['알록달록 만화경 만들기','안전거울 세 장을 삼각기둥으로 세워 나만의 만화경을 만들었습니다. 돌릴 때마다 달라지는 대칭 무늬의 아름다움을 경험했습니다.','조금 넣었는데 안에는 많이 보여요.','a34'],
 '14':['얼굴 반쪽 완성하기','얼굴 반쪽 그림에 거울을 대어 하나의 얼굴을 완성했습니다. 거울로 본 모습을 참고해 나머지 반쪽을 직접 그렸습니다.','눈이 두 개가 됐어요!','a35'],
 '14-1':['거울 그림 이어 그리기','선과 무늬에 거울을 대어 새 모양을 찾고 이어 그렸습니다. 짧은 선이 날개와 꽃 같은 저마다의 작품으로 확장되었습니다.','이건 나비 날개 같아요.'],
 '15':['거울 작품 만들기','지금까지의 발견을 담아 거울 작품을 만들었습니다. 거울 놀이에서 알아낸 특성을 자신의 표현에 활용하고 친구에게 소개했습니다.','내가 하나인데 두 개가 됐어요.','a37'],
 '15-1':['우리들의 거울 공간','각자의 작품을 모아 함께 어울리는 거울 공간을 꾸몄습니다. 비친 모습까지 고려하며 공동의 놀이 공간을 구성했습니다.','이쪽에서 보면 길이 계속 이어져요.'],
 '16':['생활 속 거울은 무슨 일을 할까?','집, 미용실, 자동차 사진에서 거울을 찾고 쓰임을 이야기했습니다. 교실 놀이에서 알게 된 거울을 생활 속 필요와 역할로 넓혔습니다.','미용실에서는 머리 자르는 걸 봐요.'],
 '16-1':['직접 볼 수 없는 곳도 보여요','앞뒤 거울로 뒷머리를 보고, 가림판 뒤의 물건을 거울로 찾았습니다. 거울이 시선이 닿지 않는 곳을 보게 돕는 도구임을 경험했습니다.','뒤에도 내 머리가 보여요!','a40'],
 '16-2':['쓰임에 따라 다른 거울','손거울, 전신거울, 길모퉁이 거울을 비교했습니다. 거울의 크기와 형태가 쓰임에 맞춰 달라진다는 것을 알아 갔습니다.','옷을 다 보려면 긴 거울이 필요해요.','a41'],
 '17':['거울 가게 놀이','거울을 진열한 가게를 꾸미고 주인과 손님 역할을 나눠 놀이했습니다. 탐구하며 알게 된 거울의 특징을 생활 장면에 적용했습니다.','여기에 서면 다 보여요.','a42'],
 '18':['안전하게 거울 사용하기 약속','놀이를 돌아보며 거울을 안전하게 쓰는 약속을 함께 정했습니다. 어린이들이 제안한 약속을 그림으로 만들어 거울 공간에 붙였습니다.','거울을 들고 뛰면 떨어뜨릴 수 있어요.','a43'],
 '18-1':['깨끗한 거울로 보아요','손자국이 남은 거울을 부드러운 천으로 닦고 전후를 비교했습니다. 거울을 깨끗하게 관리하고 정리하는 일까지 경험했습니다.','이제 눈이 잘 보여요.','a44']
};
const chaps=[
 ['거울과 만나다','앞뒤를 만지고 교실 곳곳의 거울을 찾으며 탐구를 엽니다.',['1','1-1','2','2-1'],'만지니까 매끈매끈해요.'],
 ['나를 비추다','거울 속 얼굴과 표정을 관찰하고, 친구의 거울이 되어 함께 움직입니다.',['3','3-1','4','4-1'],'우리 손이 만났어요!'],
 ['세상을 비추다','거울을 하늘과 교실로 돌리고, 거리와 방향을 바꾸며 보이는 범위를 넓힙니다.',['5','5-1','5-2','6','6-1','7','7-1'],'거울 속에 하늘이 있어요!'],
 ['빛을 다루다','어두운 곳에서 거울을 보고, 손전등 빛을 반사해 원하는 곳으로 보냅니다.',['8','9','9-1','10','10-1'],'빛이 도망가요!'],
 ['비침을 견주다','숟가락, 은박지, 물, 굽은 거울에 비친 모습을 서로 비교합니다.',['11','11-1','11-2','12','12-1'],'뒤로 가니까 거꾸로 보여요!'],
 ['거울을 겹치다','거울 두 장 사이를 벌렸다 오므리고, 만화경과 반쪽 그림으로 대칭을 만듭니다.',['13','13-1','13-2','14','14-1'],'하나만 움직였는데 다 움직여요.'],
 ['삶으로 잇다','작품과 공동 공간을 만들고, 생활 속 쓰임과 안전 약속으로 탐구를 마무리합니다.',['15','15-1','16','16-1','16-2','17','18','18-1'],'우리도 거울로 뒤에 있는 장난감을 찾았어요.']
];
$('#tl').innerHTML=chaps.map((c,i)=>`<article class="ch rv"><div><b class="no">${i+1}장 · 활동 ${c[2].length}개</b><h4>${c[0]}</h4><div class="th">${c[2].filter(id=>ACT[id][3]).slice(0,3).map(id=>`<img src="assets/mirror/${ACT[id][3]}.jpg" alt="${ACT[id][0]} 활동 사진, 어린이 얼굴은 모자이크" loading="lazy">`).join('')}</div></div><div><ul>${c[2].map(id=>`<li><button type="button" class="${ACT[id][3]?'ph':''}" data-a="${id}" aria-expanded="false"><i>${id}</i>${ACT[id][0]}</button></li>`).join('')}</ul></div></article>`).join('');


/* 누리과정 영역 */
const NA={s:['신체운동·건강','#7fd1a8'],u:['의사소통','#5b8def'],r:['사회관계','#e86fa8'],a:['예술경험','#f2c04e'],n:['자연탐구','#4fc3d9']};
const NU={'1':'nu','1-1':'nu','2':'nu','2-1':'nu','3':'nr','3-1':'ra','4':'rs','4-1':'sa','5':'n','5-1':'au','5-2':'n','6':'ns','6-1':'n','7':'n','7-1':'nr','8':'n','9':'n','9-1':'sn','10':'na','10-1':'sa','11':'n','11-1':'na','11-2':'n','12':'nu','12-1':'n','13':'n','13-1':'n','13-2':'an','14':'an','14-1':'a','15':'au','15-1':'ra','16':'ru','16-1':'ns','16-2':'nr','17':'ru','18':'sr','18-1':'sr'};
let nuSel=null;
function renderNuri(){
 const cnt={};for(const k in NA)cnt[k]=0;for(const id in NU)for(const c of NU[id])cnt[c]++;
 $('#nuri').innerHTML=Object.entries(NA).map(([k,[n,c]])=>`<button type="button" data-n="${k}" style="--c:${c}" aria-pressed="${nuSel===k}"><b>${n}</b><i style="width:${Math.round(cnt[k]/38*100)}%"></i><small>활동 ${cnt[k]}개</small></button>`).join('');
 document.querySelectorAll('#tl button[data-a]').forEach(b=>{const on=nuSel&&NU[b.dataset.a].includes(nuSel);b.classList.toggle('dim',!!nuSel&&!on);b.classList.toggle('hl',!!on);b.style.setProperty('--c',nuSel?NA[nuSel][1]:'transparent')});
}
$('#nuri').onclick=e=>{const b=e.target.closest('button');if(!b)return;nuSel=nuSel===b.dataset.n?null:b.dataset.n;renderNuri()};
renderNuri();

/* 활동 미리보기 카드 */
const pop=$('#pop');let popBtn=null,hideT=0;
function showPop(b){
 clearTimeout(hideT);const a=ACT[b.dataset.a];
 pop.innerHTML=`${a[3]?`<img src="assets/mirror/${a[3]}.jpg" alt="${a[0]} 활동 사진, 어린이 얼굴은 모자이크">`:''}<div class="pb"><div class="pn">활동 ${b.dataset.a}</div><h5>${a[0]}</h5><div class="nu">${(NU[b.dataset.a]||'').split('').map(c=>`<span style="background:${NA[c][1]}">${NA[c][0]}</span>`).join('')}</div><p>${a[1].replace(/다\. /g,'다.<br>')}</p><q>${a[2]}</q></div>`;
 if(popBtn)popBtn.setAttribute('aria-expanded','false');popBtn=b;b.setAttribute('aria-expanded','true');
 pop.classList.add('on');placePop();
 const im=pop.querySelector('img');if(im)im.onload=placePop;
}
function placePop(){
 if(!popBtn)return;const r=popBtn.getBoundingClientRect(),pw=pop.offsetWidth,ph=pop.offsetHeight;
 let x=Math.min(Math.max(12,r.left+r.width/2-pw/2),innerWidth-pw-12);
 let y=r.bottom+10;if(y+ph>innerHeight-12)y=Math.max(12,r.top-ph-10);
 pop.style.left=x+'px';pop.style.top=y+'px';
}
function hidePop(){hideT=setTimeout(()=>{pop.classList.remove('on');if(popBtn)popBtn.setAttribute('aria-expanded','false');popBtn=null},120)}
const tlEl=$('#tl');
tlEl.addEventListener('pointerover',e=>{const b=e.target.closest('button[data-a]');if(b&&e.pointerType==='mouse')showPop(b)});
tlEl.addEventListener('pointerout',e=>{const b=e.target.closest('button[data-a]');if(b&&e.pointerType==='mouse'&&!b.contains(e.relatedTarget))hidePop()});
tlEl.addEventListener('click',e=>{const b=e.target.closest('button[data-a]');if(!b)return;if(popBtn===b&&pop.classList.contains('on')){hidePop()}else showPop(b)});
tlEl.addEventListener('focusin',e=>{const b=e.target.closest('button[data-a]');if(b&&b.matches(':focus-visible'))showPop(b)});
tlEl.addEventListener('focusout',hidePop);
pop.addEventListener('pointerenter',()=>clearTimeout(hideT));pop.addEventListener('pointerleave',hidePop);
document.addEventListener('click',e=>{if(!e.target.closest('#tl')&&!e.target.closest('#pop'))hidePop()});
addEventListener('scroll',()=>{if(pop.classList.contains('on'))placePop()},{passive:true});
addEventListener('keydown',e=>{if(e.key==='Escape')hidePop()});

/* 질문 목록 */
const qd=[
 [1,'거울을 마주 보면 왜 내가 보이나요?',['8 어두운 곳에서도 보일까?','9 빛을 비춰요'],'밝은 곳과 어두운 곳을 비교하고 빛을 비춰 본 경험을 이어, 모습이 보이려면 빛이 필요하다는 것을 어린이들이 스스로 확인했습니다.'],
 [2,'거울은 어떤 모양인가요?',['2 거울은 어떻게 생겼을까?','2-1 모양과 크기가 다른 거울'],'가정에서 가져온 거울들을 어린이들이 직접 정한 기준으로 모으고 비교했습니다.'],
 [3,'거울은 왜 반짝이나요?',['11 거울처럼 반짝여요','11-1 반짝이는 길'],'평평한 은박지와 구겨진 은박지를 비교하며 표면에 따라 비침이 달라지는 것을 발견했습니다.'],
 [4,'거울은 어디에서 볼 수 있나요?',['1-1 유치원 거울 찾기','16 생활 속 거울은 무슨 일을 할까?'],'교실에서 시작해 미용실, 자동차, 길모퉁이의 거울까지 시선을 넓혔습니다.'],
 [5,'거울은 언제 사용하나요?',['16-1 직접 볼 수 없는 곳도 보여요','17 거울 가게 놀이'],'뒷머리와 가림판 뒤의 물건을 거울로 찾고, 가게 놀이에서 쓰임에 맞는 거울을 골랐습니다.'],
 [7,'거울은 왜 반대로 움직이나요?',['4 친구의 거울이 되어주기','6 거울 속 모습이 이상해요'],'투명한 벽을 사이에 두고 친구와 손을 맞대 본 경험이 거울 속 좌우를 몸으로 이해하는 발판이 되었습니다.'],
 [8,'거울에는 어떤 종류가 있나요?',['12-1 볼록거울과 오목거울','16-2 쓰임에 따라 다른 거울'],'굽은 면에 따라 달라지는 모습과, 쓰임에 따라 달라지는 크기와 모양을 비교했습니다.'],
 [9,'거울로 어떤 놀이를 할 수 있나요?',['10-1 미러볼 댄스파티','13-2 알록달록 만화경 만들기','14 얼굴 반쪽 완성하기'],'춤과 만화경, 그림까지 거울의 특성을 놀이와 작품으로 바꾸었습니다.'],
 [11,'거울은 어떻게 사용해야 하나요?',['18 안전하게 거울 사용하기 약속','18-1 깨끗한 거울로 보아요'],'어린이들이 직접 제안한 다섯 가지 약속을 그림으로 만들어 거울 곁에 붙였습니다.']
];
$('#ql').innerHTML=qd.map(q=>`<li><button type="button"><span>Q${q[0]}</span>${q[1]}</button><div class="qx"><div><div class="in"><div class="lab">이 질문에 답한 활동</div><ol>${q[2].map(a=>{const i=a.indexOf(' ');return `<li>${a.slice(i+1)}<small>활동 ${a.slice(0,i)}</small></li>`}).join('')}</ol><p>${q[3]}</p></div></div></div></li>`).join('');
$('#ql').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&document.activeElement===b&&b.dataset.open){b.blur();delete b.dataset.open}else if(b){b.focus();b.dataset.open=1}});

/* 1·2차 표상 비교 */
const cmp=$('#cmp'),cmpR=$('#cmpR'),knob=$('#knob'),p2=$('#p2');
cmpR.addEventListener('input',()=>{const v=+cmpR.value;cmp.style.setProperty('--x',v+'%');p2.setAttribute('aria-hidden',v>95);knob.textContent=v>60?'⇆ 2차 표상 보기':v<40?'⇆ 1차 표상 보기':'⇆'});
/* 화면에 들어오면 저절로 넘겨 보여 주기 */
let cmpTouched=false;cmpR.addEventListener('pointerdown',()=>cmpTouched=true);cmpR.addEventListener('keydown',()=>cmpTouched=true);
function cmpAnim(from,to,dur,next){let t0=null;const f=t=>{if(cmpTouched)return;t0??=t;const k=Math.min(1,(t-t0)/dur),e=k<.5?2*k*k:1-(-2*k+2)**2/2;cmpR.value=from+(to-from)*e;cmpR.dispatchEvent(new Event('input'));if(k<1)requestAnimationFrame(f);else if(next)setTimeout(next,700)};requestAnimationFrame(f)}
onShow(cmp,()=>{if(REDUCE)return;setTimeout(()=>cmpAnim(100,0,1800,()=>cmpAnim(0,50,900)),400)},.55);


const reduce2=matchMedia('(prefers-reduced-motion: reduce)').matches;
const tl=$('#tl');
function tlp(){const r=tl.getBoundingClientRect();const p=Math.max(0,Math.min(1,(innerHeight*.6-r.top)/r.height));tl.style.setProperty('--p',p.toFixed(3))}
addEventListener('scroll',tlp,{passive:true});addEventListener('resize',tlp);tlp();

/* 직접 돌리는 만화경 */
const kc=$('#kal'),kx=kc.getContext('2d'),KS=kc.width,KR=KS/2,KN=12,KT=Math.PI*2/KN;
const kcols=['#bfe6ee','#ff8a5c','#f2c04e','#7fd1a8','#5b8def','#ffffff','#e86fa8'];
let seed=7;const rnd=()=>(seed=(seed*9301+49297)%233280)/233280;
const mk=()=>({r:30+rnd()*300,a:rnd()*KT,s:12+rnd()*34,c:kcols[Math.floor(rnd()*kcols.length)],sh:Math.floor(rnd()*3),sp:rnd()*Math.PI});
let bits=[],rot=0,vel=0;
function resetK(){seed=7;bits=Array.from({length:14},mk);rot=0;vel=0;kdraw()}
function kdraw(){
 kx.clearRect(0,0,KS,KS);
 const g=kx.createRadialGradient(KR,KR,0,KR,KR,KR);g.addColorStop(0,'#1d5a4a');g.addColorStop(1,'#071510');
 kx.fillStyle=g;kx.beginPath();kx.arc(KR,KR,KR,0,Math.PI*2);kx.fill();
 for(let k=0;k<KN;k++){
  kx.save();kx.translate(KR,KR);kx.rotate(k*KT);if(k%2){kx.rotate(KT);kx.scale(1,-1)}
  kx.beginPath();kx.moveTo(0,0);kx.arc(0,0,KR,0,KT);kx.closePath();kx.clip();
  kx.globalCompositeOperation='lighter';
  for(const b of bits){
   const tw=((b.a+rot)%(2*KT)+2*KT)%(2*KT),aa=tw<KT?tw:2*KT-tw,rr=b.r+Math.sin(rot*1.7+b.sp)*24;
   const x=Math.cos(aa)*rr,y=Math.sin(aa)*rr;
   kx.globalAlpha=.55;kx.fillStyle=b.c;kx.beginPath();
   if(b.sh===0)kx.arc(x,y,b.s,0,Math.PI*2);
   else if(b.sh===1){kx.moveTo(x,y-b.s);kx.lineTo(x+b.s,y+b.s);kx.lineTo(x-b.s,y+b.s);kx.closePath()}
   else kx.ellipse(x,y,b.s*1.4,b.s*.5,rot+b.sp,0,Math.PI*2);
   kx.fill();
  }
  kx.restore();
 }
}
let drag=null,spin=0;
const kAng=e=>{const r=kc.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)};
function coast(){vel*=.94;rot+=vel;kdraw();if(Math.abs(vel)>.0005&&!drag)spin=requestAnimationFrame(coast)}
kc.addEventListener('pointerdown',e=>{kc.setPointerCapture(e.pointerId);cancelAnimationFrame(spin);drag={a:kAng(e)};vel=0;$('#kalTip').style.opacity=0});
kc.addEventListener('pointermove',e=>{if(!drag)return;const a=kAng(e);let d=a-drag.a;if(d>Math.PI)d-=Math.PI*2;if(d<-Math.PI)d+=Math.PI*2;rot+=d*.6;vel=d*.6;drag.a=a;kdraw()});
const endK=()=>{if(!drag)return;drag=null;if(!reduce2)spin=requestAnimationFrame(coast)};
kc.addEventListener('pointerup',endK);kc.addEventListener('pointercancel',endK);
kc.tabIndex=0;kc.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){rot+=(e.key==='ArrowRight'?.12:-.12);kdraw();e.preventDefault()}});
/* 아크 손잡이: 시계 방향으로 밀면 시계 방향으로 돈다 */
{
 const sv=$('#karc'),kn=$('#kknob');
 if(sv&&kn){
  const D=Math.PI/180,R=46,MIN=-150*D,MAX=-30*D,MID=-90*D;let ka=null,cur=MID,back=0;
  const place=a=>{cur=a;kn.setAttribute('transform',`translate(${(50+R*Math.cos(a)).toFixed(2)} ${(50+R*Math.sin(a)).toFixed(2)})`)};
  const pa=e=>{const r=sv.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)};
  const clamp=a=>{if(a>Math.PI/2)a-=2*Math.PI;return Math.max(MIN,Math.min(MAX,a))};
  const down=e=>{e.preventDefault();sv.setPointerCapture?.(e.pointerId);cancelAnimationFrame(spin);cancelAnimationFrame(back);ka=clamp(pa(e));place(ka);vel=0;sv.classList.add('on');$('#kalTip').style.opacity=0;drag={arc:1}};
  const move=e=>{if(ka===null)return;const a=clamp(pa(e));const d=a-ka;rot+=d*2.4;vel=d*2.4;ka=a;place(a);kdraw()};
  const up=()=>{if(ka===null)return;ka=null;drag=null;sv.classList.remove('on');if(!reduce2)spin=requestAnimationFrame(coast);
   const f=()=>{const d=MID-cur;if(Math.abs(d)<.002){place(MID);return}place(cur+d*.18);back=requestAnimationFrame(f)};back=requestAnimationFrame(f)};
  sv.querySelector('.hit').addEventListener('pointerdown',down);kn.addEventListener('pointerdown',down);
  sv.addEventListener('pointermove',move);sv.addEventListener('pointerup',up);sv.addEventListener('pointercancel',up);
  window.addEventListener('pointerup',up);
  window.addEventListener('pointermove',e=>{if(ka!==null&&!sv.hasPointerCapture?.(e.pointerId))move(e)});
 }
}
$('#kAdd').onclick=()=>{bits.push(mk());if(bits.length>40)bits.shift();kdraw()};
$('#kShake').onclick=()=>{bits.forEach(b=>{b.r=30+Math.random()*300;b.a=Math.random()*KT;b.sp=Math.random()*Math.PI});kdraw()};
$('#kReset').onclick=resetK;
resetK();
/* 화면에 들어오면 1~2초 저절로 돌기 */
onShow(kc,()=>{if(REDUCE)return;let t0=null;const f=t=>{if(drag)return;t0??=t;if(t-t0<1500){rot+=.03;kdraw();spin=requestAnimationFrame(f)}else{vel=.03;spin=requestAnimationFrame(coast)}};spin=requestAnimationFrame(f)},.5);


document.querySelectorAll('#ql > li').forEach(li=>li.addEventListener('mouseleave',()=>{const b=li.querySelector('button');if(document.activeElement===b){b.blur();delete b.dataset.open}}));
}
/* 등장 효과: 모든 요소를 만든 뒤에 시작 */
const rvs=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(es=>{for(const e of es){if(e.isIntersecting){e.target.classList.add('in');e.target.querySelectorAll('[data-n]').forEach(countUp);io.unobserve(e.target)}}},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
 rvs.forEach(r=>io.observe(r));
}else rvs.forEach(r=>r.classList.add('in'));
}
