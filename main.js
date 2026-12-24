{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
const wa=t=>"https://wa.me/5524998552154?text="+encodeURIComponent(t);
$$("[data-wa]").forEach(a=>{a.href=wa("Olá! Vi o site da Forma & Movimento e quero saber como começar a treinar.");a.target="_blank";a.rel="noopener"});
$("[data-year]").textContent=new Date().getFullYear();
$$("h2").forEach(el=>{const w=el.textContent.trim().split(/\s+/);el.dataset.w="";el.replaceChildren(...w.flatMap((x,i)=>{const o=document.createElement("span"),n=document.createElement("span");o.className="w";o.style.setProperty("--i",i);n.textContent=x;o.append(n);return i?[" ",o]:[o]}))});
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("open",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("open"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));
// dois turnos, no horário de Barra do Piraí
const T=[[5.5,11.5],[14,22]],F=h=>Math.floor(h)+"h"+(h%1?String(Math.round(h%1*60)).padStart(2,"0"):""),util=d=>d>0&&d<6;
const hora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
const d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),h=+p.hour+p.minute/60,k=util(d)?T.findIndex(([a,b])=>h>=a&&h<b):-1;let s;
if(k>=0)s=`até as ${F(T[k][1])}`;else if(util(d)&&h<5.5)s="abre hoje às 5h30";else if(util(d)&&h<14)s="reabre hoje às 14h";else s=`abre ${util((d+1)%7)?"amanhã":"segunda"} às 5h30`;
document.body.classList.toggle("on",k>=0);const e=k>=0?"Aberta agora":"Fechada agora";$("[data-est]").textContent=e;$("[data-status]").textContent=s;$("[data-status2]").textContent=e+", "+s;
$$(".t").forEach((t,i)=>{t.classList.toggle("ja",i==k);t.style.setProperty("--p",util(d)?Math.min(1,Math.max(0,(h-T[i][0])/(T[i][1]-T[i][0]))):0)});$$(".dias li").forEach(l=>l.classList.toggle("hoje",+l.dataset.d==d))};hora();setInterval(hora,6e4);
// playlist
const bs=$$(".lista button"),cs=$$(".capa img"),pede=$("[data-pede]"),toca=i=>{bs.forEach((b,j)=>b.setAttribute("aria-pressed",j==i));cs.forEach((c,j)=>c.classList.toggle("on",j==i));const m=bs[i].dataset.m;pede.textContent="Perguntar sobre "+m.toLowerCase();pede.href=wa(`Olá! Vi o site da Forma & Movimento e quero saber os dias e horários de ${m.toLowerCase()}.`)};bs.forEach((b,i)=>b.onclick=()=>toca(i));toca(0);pede.target="_blank";pede.rel="noopener";
// fita de linhas, como nos posts da academia: ondula sozinha
const fitas=$$(".fita").map(s=>({s,p:[...s.children],v:false})),onda=(f,t)=>f.p.forEach((q,i)=>{const n=f.p.length,k=i/(n-1)-.5;let d="";for(let x=0;x<=1600;x+=40){const a=x/1600*Math.PI*2,y=100+Math.sin(a+t)*28+k*132*Math.cos(a*.75+t*.6+.4);d+=(x?"L":"M")+x+" "+y.toFixed(1)}q.setAttribute("d",d)});
fitas.forEach(f=>onda(f,0));if(!calmo){const o=new IntersectionObserver(es=>es.forEach(e=>{fitas.find(f=>f.s==e.target).v=e.isIntersecting}));fitas.forEach(f=>o.observe(f.s));const q=t=>{fitas.forEach(f=>f.v&&onda(f,t/1700));requestAnimationFrame(q)};requestAnimationFrame(q)}
new IntersectionObserver(([e])=>{nav.classList.toggle("s",!e.isIntersecting);$(".wa").classList.toggle("off",e.isIntersecting)},{rootMargin:"-68px 0px 0px"}).observe($(".marca"));
const conta=b=>{const n=+b.dataset.n,t0=performance.now(),q=t=>{const k=Math.min(1,Math.max(0,(t-t0)/900));b.textContent=(n*(1-(1-k)**3)).toFixed(1).replace(".",",");if(k<1)requestAnimationFrame(q)};requestAnimationFrame(q)};
const olho=new IntersectionObserver(es=>es.forEach(({isIntersecting:v,target:e})=>{if(!v)return;olho.unobserve(e);e.classList.add("v");if(!calmo)e.querySelectorAll("[data-n]").forEach(conta)}),{threshold:.15,rootMargin:"0px 0px -5% 0px"});$$("[data-v],[data-w]").forEach(e=>olho.observe(e));}
