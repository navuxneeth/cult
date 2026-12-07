/* Meet Me There: a Culture Circle concept by Navaneeth Sankar K P.
   Vanilla JS, no build step. All market data in this demo is simulated. */
(() => {
'use strict';

const CDN = 'https://culture-circle.gumlet.io/';
const LOGO = CDN + 'media/web-public/assets/navbar/horizontalcclogo.webp';
const CAT = n => CDN + 'media/vm-studio/india/drip-fest-20261015-v1/category' + n + '.webp';

const PRODUCTS = {
  nb9060: { brand:'New Balance', name:'New Balance 9060 ‘Black Castlerock’', cat:'Casual Footwear', img:CDN+'productsimages/product/624462/6250069.webp?w=540&q=75', price:11699, mrp:18999, app:10178, wish:'35.5k', sold:908, sellers:41,
    sizes:[['UK7',null],['UK7.5',12799],['UK8',12799],['UK8.5',null],['UK9',12799],['UK9.5',12799],['UK10',null],['UK10.5',12799],['UK11',18600]] },
  cloud6: { brand:'On Running', name:'On Running Cloud 6 All Black', cat:'Running Shoes', img:CDN+'productsimages/image-hygiene/p484040/md22dce6a84aab0f319bde9c4a4063fcb7e322463c2a260eb5e6f311a03f5c5d3.webp?format=webp&w=540&q=75', price:15499, mrp:24999, app:13484, wish:'8.1k', sold:212, sellers:17,
    sizes:[['UK7',15499],['UK8',15499],['UK9',16200],['UK10',15499],['UK11',null]] },
  adizero: { brand:'Adidas', name:'Adizero Evo SL Black White', cat:'Running Shoes', img:CDN+'productsimages/product/25511/7496326.webp?w=540&q=75', price:9499, mrp:15299, app:8264, wish:'12.4k', sold:340, sellers:23,
    sizes:[['UK7',9499],['UK8',9499],['UK9',9899],['UK10',10299],['UK11',null]] },
  cloudtilt: { brand:'On Running', name:'ON Cloudtilt ‘Black Ivory’', cat:'Casual Footwear', img:CDN+'productsimages/image-hygiene/p292/m592a276c006ede69488f58d2320affe1eac3e2064fbbaea78828a09a92ee146e.webp?format=webp&w=540&q=75', price:16992, mrp:28999, app:14783, wish:'6.7k', sold:96, sellers:12,
    sizes:[['UK7',16992],['UK8',17400],['UK9',16992],['UK10',null]] },
  chanel: { brand:'Chanel', name:'Chanel Bleu De Chanel EDP For Men', cat:'Perfumes', img:CDN+'gcp-compressed-v1/productsimages/product/21483/177729.avif?w=540&q=75', price:9100, mrp:15100, app:7917, wish:'19.2k', sold:611, sellers:29,
    sizes:[['100ml',9100],['150ml',12400]] },
  yzy: { brand:'YZY', name:'YZY YS-01 ‘Fudge’', cat:'Slides', img:CDN+'productsimages/image-hygiene/p402253/m90e6bb14a2d0cfe4140444c423e87c773acee69d00664ad356f706ce403ed5db.webp?format=webp&w=540&q=75', price:2499, mrp:3999, app:2174, wish:'4.4k', sold:503, sellers:9,
    sizes:[['UK7',2499],['UK8',2499],['UK9',2499],['UK10',2699]] },
  myugen: { brand:'Myugen', name:'Myugen Gothic Emblem Applique Hoodie Red', cat:'Hoodies', img:CDN+'productsimages/product/919175/7501354.png?w=540&q=75', price:3499, mrp:5999, app:3044, wish:'2.9k', sold:150, sellers:3,
    sizes:[['S',3499],['M',3499],['L',3499],['XL',null]] },
  stride: { brand:'Gochk', name:'STRIDE OG - Deep Ink Brown/Birch', cat:'Casual Footwear', img:CDN+'productsimages/product/950766/7705243.jpg?w=540&q=75', price:4999, mrp:7999, app:4349, wish:'1.8k', sold:77, sellers:2,
    sizes:[['UK7',4999],['UK8',4999],['UK9',4999],['UK10',4999]] },
};
const GRID = ['nb9060','adizero','cloud6','chanel','cloudtilt','yzy','myugen','stride'];
const SELLERS = ['SoleVault','KickStation','Drip Depot','Hype Lane','The Sole Co.','Crep Club'];
const START_BALANCE = 1169; // gift-card cashback already in the account (CC gives this on orders today)

/* ---------- state ---------- */
const KEY = 'mmt-demo-v1';
const fresh = () => ({ wish:['nb9060','cloud6','chanel','cloudtilt'], balance:START_BALANCE, meet:null, orders:0, won:0, size:{} });
let S = load();
function load(){ try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.wish) return s; } catch(e){} return fresh(); }
function save(){ try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e){} }

/* ---------- utils ---------- */
const $ = (s, r=document) => r.querySelector(s);
const app = $('#app');
const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
const num = n => Math.round(n).toLocaleString('en-IN');
const round100 = n => Math.round(n/100)*100;
const clamp = (v,a,b) => Math.max(a, Math.min(b, v));
const buzz = p => { try { navigator.vibrate && navigator.vibrate(p); } catch(e){} };
const go = h => { location.hash = h; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

const ICON = {
  menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg>',
  bag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3.5 5h2l2 10.5h10.5L20.5 8H7"/><circle cx="9" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/></svg>',
  back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 5l-7 7 7 7"/></svg>',
  share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3v12M7 8l5-5 5 5M5 13v6h14v-6"/></svg>',
  heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
  heartF:'<svg viewBox="0 0 24 24" fill="#000" stroke="#000" stroke-width="1.8"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 10.5 12 4l8 6.5V20h-5v-6H9v6H4z"/></svg>',
  grid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/></svg>',
  user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c1.2-3.6 4-5 7-5s5.8 1.4 7 5"/></svg>',
  arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  x:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  ff:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 6v12l8-6zm8 0v12l8-6z"/></svg>',
  down:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 5v14M6 13l6 6 6-6"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 5v14M5 12h14"/></svg>',
  people:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="9" r="3"/><circle cx="17" cy="10" r="2.4"/><path d="M3.5 19c.8-3 3-4.5 5.5-4.5s4.7 1.5 5.5 4.5M15 15.2c2.6-.4 4.6 1 5.4 3.8"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="3"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  shield:'<svg viewBox="0 0 24 24" fill="none" stroke="#2b3fd6" stroke-width="1.8"><path d="M12 3 5 6v5c0 4.5 3 8.2 7 10 4-1.8 7-5.5 7-10V6z"/><path d="m9 12 2 2 4-4"/></svg>',
  gift:'<svg viewBox="0 0 24 24" fill="none" stroke="#2b3fd6" stroke-width="1.8"><rect x="4" y="9" width="16" height="11" rx="1.5"/><path d="M3 9h18M12 9v11M12 9c-2-4-6-4-6-1.5S10 9 12 9zm0 0c2-4 6-4 6-1.5S14 9 12 9z"/></svg>',
  truck:'<svg viewBox="0 0 24 24" fill="none" stroke="#2b3fd6" stroke-width="1.8"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="17" cy="17.5" r="1.6"/></svg>',
};

/* ---------- market model (simulated, deterministic) ---------- */
function sizeFor(id){ const p = PRODUCTS[id]; const saved = S.size[id]; const avail = p.sizes.filter(s => s[1]); return (saved && avail.find(s => s[0]===saved)) || avail[Math.min(2, avail.length-1)]; }
function zone(r){ return r >= 0.9 ? 'likely' : r >= 0.8 ? 'stretch' : 'long'; }
const ZONE_TXT = { likely:'Likely', stretch:'Stretch', long:'Long shot' };
const ZONE_DAYS = { likely:4, stretch:7, long:12 };
function estDays(r){ return r >= 0.9 ? Math.round(2 + (1-r)*30) : r >= 0.8 ? Math.round(5 + (0.9-r)*80) : Math.round(14 + (0.8-r)*120); }
function hitsIn90(r){ return Math.max(0, Math.round(26 * Math.exp(-Math.pow((1-r)/0.11, 2)) )); }
function readyBuyers(r, base){ return Math.round(base * (0.35 + (1-r)*4.2)); }
function histogram(n=26){ // shape of where sellers' lowest prices landed over 90 days, as a share of list price (0.7 .. 1.0)
  const out = []; for (let i=0;i<n;i++){ const x = 0.7 + 0.3*i/(n-1); const v = Math.exp(-Math.pow((x-0.93)/0.06,2)) + 0.35*Math.exp(-Math.pow((x-0.84)/0.05,2)) + 0.05; out.push({x, v}); } return out;
}

/* ---------- shared pieces (matched to the CC Android app, Dec 2026) ---------- */
const NAV_ICON = {
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 10.5 12 4l8 6.5V20h-5.5v-5.5h-5V20H4z"/></svg>',
  homeF:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 10.5 12 4l8 6.5V20h-5.5v-5.5h-5V20H4z"/></svg>',
  cats:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 7h7M3 12h5M3 17h7"/><circle cx="15.5" cy="11.5" r="4"/><path d="m18.5 14.5 3 3"/></svg>',
  curated:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="7" y="3.5" width="13.5" height="13.5" rx="2"/><path d="M4 7v11.5A2.5 2.5 0 0 0 6.5 21H17"/><path d="m13.7 7 .9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3z" fill="currentColor"/></svg>',
  xpress:'<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="#3a3a3a" stroke-width="1.6"/><path d="M13.5 2.5 7 13h4.5L9.5 21.5 17 10.5h-4.6z" fill="#f5b400"/></svg>',
  rewards:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 2.8 20 7.4v9.2L12 21.2 4 16.6V7.4z"/><circle cx="12" cy="12" r="3.2"/></svg>',
};
const ICON2 = {
  user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9.2"/><circle cx="12" cy="10" r="3.2"/><path d="M6.3 18.6c1.3-2.3 3.4-3.4 5.7-3.4s4.4 1.1 5.7 3.4"/></svg>',
  pin:'<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M12 2.5a7 7 0 0 0-7 7c0 5 7 12 7 12s7-7 7-12a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/></svg>',
  chev:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m6 9 6 6 6-6"/></svg>',
  cart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2.5 4h2.6l2.2 10.6h11l2-7.6H6.2"/><circle cx="9" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/></svg>',
  heartPlus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 19.5s-7-4.3-7-9.7A3.9 3.9 0 0 1 12 7.3a3.9 3.9 0 0 1 7 2.5"/><path d="M18 13.5v6M15 16.5h6"/></svg>',
  spark:'<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M13 3c.6 3.6 2.4 5.4 6 6-3.6.6-5.4 2.4-6 6-.6-3.6-2.4-5.4-6-6 3.6-.6 5.4-2.4 6-6z"/><circle cx="6" cy="18" r="1.6"/><path d="M19 2v3M17.5 3.5h3"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>',
  bolt:'<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M13.5 2 6 13.5h5L9.5 22 18 10h-5.2z"/></svg>',
  tick:'<svg viewBox="0 0 24 24" width="18" height="18"><circle cx="12" cy="12" r="10" fill="#3fa43a"/><path d="m7.5 12.3 3 3 6-6" fill="none" stroke="#fff" stroke-width="2.4"/></svg>',
};

function homeHeader(){ return `
  <header class="hhead">
    <div class="hrow">
      <div><img class="hlogo" src="${LOGO}" alt="Culture Circle"><div class="hloc">${ICON2.pin} Pune 411038 ${ICON2.chev}</div></div>
      <div class="grow"></div>
      <button class="icon-btn light" data-go="#/activity/wishlist" aria-label="Activity and wishlist">${ICON.heart}${S.meet && !S.meet.done ? '<span class="badge-dot y">1</span>' : ''}</button>
      <button class="icon-btn light" data-go="#/profile" aria-label="Profile">${ICON2.user}</button>
    </div>
    <div class="hsearch-row"><div class="hsearch">${ICON.search}<span>Search for Jordans</span></div><div class="sameday"><b>SAME DAY</b><small>DELIVERY</small></div></div>
    <div class="htabs"><span class="on">All</span><span>Men</span><span>Women</span><span>Kids</span><span>Luxury</span><span>Hype</span></div>
  </header>`; }
function backbar(title='', right='', lined=false){ return `
  <header class="back-bar ${lined?'lined':''}">
    <button class="icon-btn" data-back aria-label="Back">${ICON.back}</button>
    <h2>${title}</h2>${right}
  </header>`; }
function nav(on){
  const it = (k, ic, label, h) => `<button class="${on===k?'on':''}" data-go="${h}">${ic}<span>${label}</span></button>`;
  return `<nav class="nav">${it('home', on==='home'?NAV_ICON.homeF:NAV_ICON.home,'HOME','#/home')}${it('cats',NAV_ICON.cats,'CATEGORIES','#/explore')}${it('curated',NAV_ICON.curated,'CURATED','#/soon/Curated')}${it('xpress',NAV_ICON.xpress,'XPRESS','#/soon/Xpress')}${it('rewards',NAV_ICON.rewards,'REWARDS','#/soon/Rewards')}<button class="${on==='mag'?'on':''}" data-go="#/soon/News"><b class="mag">MAG</b><span>NEWS</span></button></nav>`;
}
function card(id){
  const p = PRODUCTS[id]; const w = S.wish.includes(id); const m = S.meet && !S.meet.done && S.meet.pid===id;
  return `<a class="card" href="#/pdp/${id}">
    <div class="pimg"><img loading="lazy" src="${p.img}" alt="">
      ${p.mrp - p.price > 2000 ? '<span class="onsale">On Sale</span>' : ''}
      <button class="heart" data-wish="${id}" aria-label="${w?'Remove from':'Add to'} wishlist">${w?ICON.heartF:ICON.heart}</button>
      <span class="qadd" aria-hidden="true">${ICON2.plus}</span></div>
    <div class="brand">${p.brand}</div><div class="name">${esc(p.name)}</div>
    <div class="price">₹ ${num(p.price)} <s>₹ ${num(p.mrp)}</s> <em>₹ ${num(p.price/9)}/m</em></div>
    ${m ? `<div class="meet-tag">Meeting at ${inr(S.meet.price)}</div>` : (p.sellers > 15 ? `<span class="nowb">${ICON2.bolt} NOW</span>` : `<span class="xpb">${ICON2.bolt} XPRESS</span>`)}
  </a>`;
}

/* the gap track: left half = your fund rising toward your price, right half = seller price falling toward it */
function trackHTML(m){
  const fundPct = clamp(m.fund / m.price, 0, 1);
  const gapPct = clamp((m.seller - m.price) / Math.max(1, (m.start - m.price)), 0, 1);
  return `<div class="track ${m.matched?'snap':''}">
    <div class="rail"></div>
    <div class="fund" style="width:${fundPct*50}%"></div>
    <div class="gap" style="width:${gapPct*50}%"></div>
    <div class="flag"><span>${inr(m.price)}</span><i></i></div>
    <div class="you" style="left:${fundPct*50}%">You</div>
    <div class="seller" style="left:${50+gapPct*50}%">${m.matched?'✓':'S'}</div>
  </div>
  <div class="track-legend">
    <div><b>${inr(m.fund)}</b><small>saved of ${inr(m.price)}</small></div>
    <div class="r"><b>${m.matched ? 'Met' : inr(m.seller - m.price)}</b><small>${m.matched ? 'a seller came down' : 'seller gap, lowest ' + inr(m.seller)}</small></div>
  </div>`;
}

/* ---------- screens ---------- */
function Home(){
  const m = S.meet && !S.meet.done ? S.meet : null;
  const p = m && PRODUCTS[m.pid];
  return `<div class="navy">` + homeHeader() + `
  <div class="cats">
    ${[['Surprise Boxes',CDN+'media/New%20Assets/sbx_bb_icon_surprise_v1.webp'],['Apparel',CAT('Shirts')],['Perfumes',CAT('Perfumes')],['Sneakers',CAT('Sneakers')],['Watches',CAT('Watches')],['Bags',CAT('Bags')]].map(([l,f]) => `<div class="cat"><div class="ci"><img src="${f}" alt=""></div>${l}</div>`).join('')}
  </div>
  ${m ? `
  <button class="mh-live fade-in" data-go="#/activity/meets">
    <div class="mh-live-top"><img src="${p.img}" alt=""><div><div class="t1">${m.matched?'It’s a meet. Tap to cop.':'Your meet, day '+m.day}</div><div class="t2">${esc(p.name)}, ${m.size}</div></div><div class="t3">${inr(m.price)}</div></div>
    ${trackHTML(m)}
  </button>` : `
  <button class="mmt-home fade-in" data-go="#/pdp/nb9060">
    <div class="mh-title">Meet <em>me</em><br>there.</div>
    <p>Name your price on the pair you keep wishlisting. Sellers come down. You save up. Meet in the middle.</p>
    <span class="mh-cta">Try it on the 9060 ${ICON.arrow.replace('<svg','<svg width="14" height="14"')}</span>
    <img class="mh-art" src="${PRODUCTS.nb9060.img}" alt="">
  </button>`}
  <div style="height:18px"></div></div>
  <div class="light">
    <div class="sec-h"><h3>Black Friday Early Access</h3><a href="#/explore">View All ›</a></div>
    <div class="ltabs"><span class="on">ALL</span><span>SNEAKERS</span><span>T-SHIRTS</span><span>SHIRTS</span><span>BEAUTY</span></div>
    <div class="grid">${GRID.slice(0,6).map(card).join('')}</div>
    <div style="height:20px"></div>
  </div>
  <div class="passbar"><span class="pass-ic"></span><div><b>Black Friday Pass is ready</b><small>Lowest prices ever. 2 hours only.</small></div><button class="pass-btn">Claim Your Pass ›</button></div>` + nav('home');
}

function Explore(){
  return backbar('Sneakers', `<button class="icon-btn">${ICON.search}</button>`, true) + `
  <div class="light"><div class="ltabs" style="padding-top:8px"><span class="on">ALL</span><span>CASUAL</span><span>RUNNING</span><span>SLIDES</span></div>
  <div class="grid">${GRID.map(card).join('')}</div><div style="height:24px"></div></div>` + nav('cats');
}

function Soon(name){
  return backbar(name, '', true) + `<div class="empty"><div class="t">${esc(name)}</div><p>This tab is part of the real Culture Circle app and is not part of this concept. Meet Me There lives on the product page, your wishlist and Home.</p><button class="btn black" style="margin:0 auto" data-go="#/home">Back to Home</button></div>` + nav(name.toLowerCase()==='news'?'mag':name.toLowerCase());
}

function PDP(id){
  const p = PRODUCTS[id] || PRODUCTS.nb9060; id = PRODUCTS[id] ? id : 'nb9060';
  const [size, sp] = sizeFor(id);
  const w = S.wish.includes(id);
  const m = S.meet && !S.meet.done && S.meet.pid===id ? S.meet : null;
  const pct = Math.round((1 - sp/p.mrp)*100);
  const sellers = [[SELLERS[0], sp, '7-8 DAYS'], [SELLERS[3], sp + round100(sp*0.06), '5-6 DAYS'], [SELLERS[1], sp + round100(sp*0.12), '2-3 DAYS']];
  return `<header class="back-bar"><button class="icon-btn" data-back aria-label="Back">${ICON.back}</button><h2 class="trunc">${esc(p.name)}</h2><button class="icon-btn">${ICON.search}</button><button class="icon-btn">${ICON.share}</button><button class="icon-btn" data-go="#/cart" aria-label="Cart">${ICON2.cart}${S.meet && S.meet.matched && !S.meet.done ? '<span class="badge-dot">1</span>' : ''}</button></header>
  <div class="pdp-auth"><span class="chip">${ICON2.tick} View Authenticity Certificate ›</span><span class="rating">★ <b>4.3</b><i></i>48+</span></div>
  <div class="gallery"><img src="${p.img}" alt="${esc(p.name)}"></div>
  <div class="dots"><i></i><i></i><i></i></div>
  <div class="pdp-meta"><span class="sold">↗ ${p.sold} sold in the last 7 days</span><span class="sim">View Similar</span></div>
  <div class="pdp-title"><div><div class="crumb">${p.cat} · ${p.brand}</div><h1>${esc(p.name)}</h1></div>
    <button class="wish" data-wish="${id}">${w?ICON.heartF:ICON2.heartPlus}<span>${p.wish}</span></button></div>
  <div class="size-h"><span><span class="muted">Selected:</span> ${size}</span><a>Size Guide ›</a></div>
  <div class="sizes">${p.sizes.map(([s,pr]) => `<button class="size ${pr?'':'na'} ${s===size?'on':''}" ${pr?`data-size="${id}|${s}"`:'disabled'}>${s}${pr?`<small>${inr(pr)}</small>`:''}</button>`).join('')}</div>
  <div class="price-block">
    <div class="price-row"><b>${inr(sp)}</b><s>${inr(p.mrp)}</s><span class="off">${pct}% off</span></div>
    <div class="bf-applied">Black Friday Early Access Sale offer applied</div>
  </div>
  ${m ? `
  <button class="mmt-card live" data-go="#/activity/meets">
    <div class="l"><div class="k">You’re meeting at <em>${inr(m.price)}</em></div><div class="s">${m.matched ? 'A seller met you. Tap to cop it.' : `Day ${m.day}. Seller gap ${inr(m.seller-m.price)}. You’ve saved ${inr(m.fund)}.`}</div></div>
    <span class="go">${ICON.arrow}</span>
  </button>` : `
  <button class="mmt-card" data-meet="${id}">
    <div class="l"><div class="k">Too steep? <em>Meet me there.</em></div><div class="s">Name your price for ${size}. ${p.sellers} verified sellers see it. You save up while they come down.</div></div>
    <span class="go">${ICON.arrow}</span>
  </button>`}
  <div class="pdp-sec">SELLERS FOR ${size.toUpperCase()}</div>
  ${sellers.map(([n, pr, d]) => `<div class="seller-row"><div><b>${n}</b><small>FREE DELIVERY | ${d}</small></div><button class="sbtn" data-buy="${id}"><small>INR</small> ${num(pr)} ${ICON.arrow.replace('<svg','<svg width="14" height="14"')}</button></div>`).join('')}
  <div class="list-card">${ICON.gift.replace('<svg','<svg class="ic"')}<div class="grow">Get flat ${inr(sp/10)} cashback as a gift card<small>With Meet Me There it fills your side automatically</small></div>›</div>
  <div class="list-card">${ICON.shield.replace('<svg','<svg class="ic"')}<div class="grow">100% Buyer Protection &amp; Exchanges</div>›</div>
  <div style="height:20px"></div>
  <div class="buybar">${m ? `<button class="btn black wide" data-go="#/activity/meets">Track my meet</button>` : `<button class="btn yellow" data-meet="${id}">Name your price</button><button class="btn black wide" data-buy="${id}">Buy at ${inr(sp)}</button>`}</div>`;
}

/* Activity (the real app's Notifications / Wishlist / Recently Viewed screen) with a new Meets tab */
function Activity(tab){
  tab = tab || 'notifications';
  const m = S.meet && !S.meet.done ? S.meet : null;
  const T = (k, l) => `<button class="${tab===k?'on':''}" data-go="#/activity/${k}">${l}</button>`;
  const head = `<header class="back-bar center"><button class="icon-btn" data-back aria-label="Back">${ICON.back}</button><h2>Activity</h2><button class="icon-btn">${ICON.search}</button></header>
  <div class="atabs">${T('notifications','Notifications')}${T('wishlist','Wishlist')}${T('meets', m ? 'Meets <i class="cnt">1</i>' : 'Meets')}${T('recent','Recently Viewed')}</div>`;
  if (tab === 'notifications'){
    const mine = m ? m.events.slice(-3).reverse().map(e => ({ img:PRODUCTS[m.pid].img, txt:e.txt, sub:'Meet Me There', when:e.when, go:'#/activity/meets' })) : [];
    const social = [
      { img:PRODUCTS.nb9060.img, txt:'Riya K. just met a seller at ₹10,950 for New Balance 9060 ‘Black Castlerock’', sub:'Mumbai, India', when:'12m ago', go:'#/pdp/nb9060' },
      { img:PRODUCTS.chanel.img, txt:'Arjun P. just copped Chanel Bleu De Chanel EDP For Men', sub:'Bengaluru, India', when:'40m ago', go:'#/pdp/chanel' },
      { img:PRODUCTS.cloud6.img, txt:'214 people are meeting at or under ₹13,500 for On Cloud 6 All Black', sub:'Meet Me There', when:'1hr ago', go:'#/pdp/cloud6' },
    ];
    return head + `<div class="feed-wrap"><div class="newh">New</div>${[...mine, ...social].map(n => `<button class="nrow" data-go="${n.go}"><img src="${n.img}" alt=""><div class="grow"><div class="nt">${n.txt}</div><small>${n.sub}</small></div><span class="nw">${n.when}</span></button>`).join('')}</div>`;
  }
  if (tab === 'recent') return head + `<div class="light"><div style="height:12px"></div><div class="grid">${['nb9060','adizero','cloudtilt','yzy'].map(card).join('')}</div></div>`;
  if (tab === 'wishlist'){
    return head + S.wish.map(id => { const p = PRODUCTS[id]; const on = m && m.pid===id; const [sz, sp] = sizeFor(id); return `
      <div class="wrow"><a href="#/pdp/${id}"><img src="${p.img}" alt=""></a><div class="grow">
        <div class="b">${p.brand}</div><div class="n">${esc(p.name)}</div><div class="p">${inr(sp)} <span class="muted" style="font-weight:400;font-size:12px">${sz}</span></div>
        ${on ? `<button class="mini on" data-go="#/activity/meets">Meeting at ${inr(m.price)}</button>` : `<button class="mini" data-meet="${id}">Name your price</button>`}
      </div><button class="icon-btn" data-wish="${id}" aria-label="Remove">${ICON.heartF}</button></div>`; }).join('') +
      (S.wish.length ? '' : `<div class="empty"><div class="t">Nothing saved yet</div><p>Tap the heart on anything you love.</p></div>`);
  }
  if (!m) return head + `
    <div class="empty fade-in"><div class="t">Name your price.<br><em>Meet in the middle.</em></div>
      <p>Pick a pair from your wishlist and tell us what you’d pay. Every verified seller who stocks your size sees it.</p>
      <button class="btn black" style="margin:0 auto" data-meet="${S.wish[0]||'nb9060'}">Start with your first grail</button></div>
    <div class="how">
      <div><i>1</i><div><b>Name your price</b>Pick your size and the price you’d actually pay. We show how often sellers reached it.</div></div>
      <div><i>2</i><div><b>They come down, you save up</b>Sellers see how many ready buyers wait at your price. Your gift-card cashback and top-ups fill your side.</div></div>
      <div><i>3</i><div><b>Meet</b>The moment a seller hits your price, it’s held for you for 30 minutes. Your saved balance pays first.</div></div>
    </div>`;
  const p = PRODUCTS[m.pid];
  return head + `
  <div class="meet fade-in">
    <div class="meet-top"><img src="${p.img}" alt=""><div><div class="n">${esc(p.name)}</div><div class="m">${m.size}, listed at ${inr(m.start)}</div></div>
      <span class="status ${m.matched?'hot':''}">${m.matched ? 'Met' : 'Day '+m.day}</span></div>
    ${trackHTML(m)}
    <div class="meet-stats">
      <div><b>${num(m.buyers)}</b><small>ready buyers at your price</small></div>
      <div><b>${m.sellersSeen}</b><small>sellers saw your price</small></div>
      <div><b>${m.matched ? '0d' : '~'+Math.max(1, m.eta - m.day)+'d'}</b><small>${m.matched?'met':'estimated to meet'}</small></div>
    </div>
    <div class="meet-actions">
      ${m.matched ? `<button class="btn yellow wide" data-match>Cop it at ${inr(m.matchPrice)}</button>` : `<button class="btn yellow wide" data-topup>${ICON.plus.replace('<svg','<svg width="16" height="16"')} Add to my side</button><button class="btn ghost" data-edit>Edit price</button>`}
    </div>
  </div>
  <div class="feed"><h4>What moved</h4>${m.events.slice().reverse().map(ev).join('')}</div>
  ${m.matched ? '' : `<button class="ff" data-ff>${ICON.ff} Skip ${skipSize(m)>1?skipSize(m)+' days':'a day'} <span class="d">Day ${Math.min(m.eta, m.day+skipSize(m))}</span></button>`}
  <div style="height:40px"></div>`;
}

function ev(e){
  const ic = { seller:['s',ICON.down], you:['y',ICON.plus], crowd:['b',ICON.people], start:['y','✓'], match:['y','✓'], info:['b','i'] }[e.t] || ['b','·'];
  return `<div class="ev"><span class="eico ${ic[0]}">${ic[1]}</span><div>${e.txt}<small>${e.when}</small></div></div>`;
}

function Cart(){
  const m = S.meet && S.meet.matched && !S.meet.done ? S.meet : null;
  if (!m) return backbar('Cart', '', true) + `<div class="empty"><div class="t">Your cart is empty</div><p>When a seller meets your price, the pair lands here with your saved balance already applied.</p><button class="btn black" style="margin:0 auto" data-go="#/home">Keep browsing</button></div>`;
  const p = PRODUCTS[m.pid]; const fundUse = Math.min(m.fund, m.matchPrice); const rest = m.matchPrice - fundUse;
  return backbar('Cart · 1 item', '', true) + `
  <div class="cart-item"><img src="${p.img}" alt=""><div><div class="n">${esc(p.name)}</div><div class="m">${m.size} · sold by ${m.matchSeller} · checkcheck authenticated</div>
    <div class="p"><b>${inr(m.matchPrice)}</b><s>${inr(m.start)}</s></div><span class="meet-badge">✓ Met at your price · held <span data-hold>29:59</span></span></div></div>
  <div class="bill"><h4>Bill details</h4>
    <div><span>Item total</span><span>${inr(m.start)}</span></div>
    <div><span>Meet Me There saving</span><span class="g">− ${inr(m.start - m.matchPrice)}</span></div>
    <div><span>Paid from your fund (gift card)</span><span class="g">− ${inr(fundUse)}</span></div>
    <div><span>Delivery</span><span class="g">Free</span></div>
    <div class="tot"><span>To pay now</span><span>${inr(rest)}</span></div>
  </div>
  <div class="pay-opts">
    <label class="on"><span class="radio"></span>UPI · ${inr(rest)}</label>
    <label><span class="radio"></span>EMI from ${inr(rest/9)}/month via snapmint</label>
  </div>
  <div style="height:20px"></div>
  <div class="buybar"><div class="bp"><small>You save ${inr(m.start - m.matchPrice)}</small><b>${inr(rest)}</b></div><button class="btn black wide" data-place>Place order</button></div>`;
}

function Done(){
  const last = S.last || { name:'', cashback:0, saved:0 };
  return `<div class="done fade-in"><div class="tick">${ICON.check}</div><h1>Copped.</h1><p>${esc(last.name)} is on its way, authenticated by checkcheck.<br>You paid ${inr(last.saved)} less than the list price.</p></div>
  <div class="next-fund fade-in"><div class="t">Your next meet<br>already has <em>${inr(last.cashback)}</em>.</div><p>This order’s gift-card cashback went straight into your fund. Pick the next grail and you start ahead.</p></div>
  <div class="sec-h"><h3>From your wishlist</h3></div>
  <div class="rail">${S.wish.filter(i => i !== last.pid).map(card).join('')}</div>
  <div style="padding:16px"><button class="btn black" style="width:100%" data-go="#/activity/wishlist">Pick my next grail</button></div>` + nav('home');
}

function Profile(){
  const m = S.meet && !S.meet.done ? S.meet : null;
  const inFund = m ? m.fund : 0;
  return backbar('Profile', '', true) + `
  <div class="prof-h"><div class="avatar">N</div><div><div class="n">Navaneeth</div><small>Pune · on Culture Circle since 2024</small></div></div>
  <div class="fund-card"><span class="cc">CC</span><div class="l">Gift card balance</div><div class="v">${inr(S.balance + inFund)}</div><div class="s">${m ? `${inr(inFund)} is on your side of a meet. Use it anywhere on CC, anytime.` : 'Ready for your next meet. Use it anywhere on CC, anytime.'}</div></div>
  <div class="menu">
    <button data-go="#/activity/meets"><span class="grow">Meet Me There<br><small>${m ? (m.matched ? 'A seller met you' : 'Day '+m.day+' · '+esc(PRODUCTS[m.pid].name)) : 'No active meet'}</small></span>${m?'<span class="pill">LIVE</span>':''}</button>
    <button><span class="grow">Meets won<br><small>Pairs copped at your price</small></span><b>${S.won}</b></button>
    <button><span class="grow">My orders</span>›</button>
    <button><span class="grow">Black Friday Pass</span>›</button>
    <button><span class="grow">Addresses</span>›</button>
    <button><span class="grow">Help · WhatsApp support</span>›</button>
  </div>
  <button class="reset" data-reset>Reset this demo</button>`;
}

/* ---------- name-your-price sheet ---------- */
function openMeetSheet(id, edit){
  const p = PRODUCTS[id]; const [size, list] = edit && S.meet ? [S.meet.size, S.meet.start] : sizeFor(id);
  const min = round100(list*0.7), max = round100(list*0.98);
  let price = edit && S.meet ? S.meet.price : round100(list*0.86);
  let add = 0, hold = true, route = true;
  const H = histogram();
  const html = () => {
    const r = price/list; const z = zone(r); const d = estDays(r); const hits = hitsIn90(r);
    const buyers = readyBuyers(r, p.sellers*3.4);
    const startFund = (edit ? S.meet.fund : S.balance) + add;
    return `
    <div class="grab"></div>
    <div class="sheet-h"><div><div class="t">${edit?'Move your <em>price</em>':'Meet me <em>there</em>'}</div><p>${edit?'Higher meets faster. Lower saves more.':'Name the price you’d actually pay. Sellers come down, you save up.'}</p></div><button class="x" data-close aria-label="Close">${ICON.x}</button></div>
    <div class="sheet-sec"><div class="prod-mini"><img src="${p.img}" alt=""><div><div class="n">${esc(p.name)}</div><div class="m">${size} · lowest seller now ${inr(list)} · ${p.sellers} sellers</div></div></div></div>
    <div class="sheet-sec">
      <div class="big-price"><span class="cur">₹</span><span class="val" data-val>${num(price)}</span></div>
      <div class="under">${inr(list - price)} under today’s lowest · <b>${Math.round((1-r)*100)}% off</b></div>
      <div class="center"><span class="zone-pill ${z}">${ZONE_TXT[z]} · usually ~${d} days</span></div>
      <div class="heat" aria-hidden="true">${H.map(b => `<i class="${b.x*list <= price + list*0.006 ? 'in':''}" style="height:${8 + b.v*62}px"></i>`).join('')}</div>
      <input class="range" type="range" min="${min}" max="${max}" step="100" value="${price}" style="--p:${(price-min)/(max-min)*100}%" aria-label="Your price">
      <div class="heat-ax"><span>${inr(min)}</span><span>Where sellers’ lowest prices landed, last 90 days</span><span>${inr(max)}</span></div>
      <div class="odds"><div><b>${hits}×</b><small>a seller hit this price in 90 days</small></div><div><b>${num(buyers)}</b><small>others are meeting at or under it</small></div></div>
    </div>
    ${edit ? '' : `
    <div class="sheet-sec">
      <div class="lbl">Your side <span>optional</span></div>
      <div class="fund-line"><span class="gc"></span><div><b>${inr(S.balance)} gift-card cashback moves in</b><small>From your last order. It stays usable anywhere on CC.</small></div></div>
      <div class="lbl" style="margin-bottom:8px">Add a little now? <span>${inr(startFund)} on your side</span></div>
      <div class="chips">${[0,500,1000,2000].map(a => `<button class="chipbtn ${a===add?'on':''}" data-add="${a}">${a?'+ '+inr(a):'Not now'}</button>`).join('')}</div>
    </div>
    <div class="sheet-sec">
      <div class="toggle-row"><div class="grow">Hold it when we meet<small>The first seller to hit your price is locked for you for 30 minutes.</small></div><button class="switch ${hold?'on':''}" data-hold aria-label="Hold when met"></button></div>
      <div class="toggle-row" style="margin-top:14px"><div class="grow">Send future cashback here<small>Every order’s gift-card cashback fills your side automatically.</small></div><button class="switch ${route?'on':''}" data-route aria-label="Route cashback"></button></div>
    </div>`}
    <div class="sheet-foot"><button class="btn black" style="width:100%" data-confirm>${edit ? 'Update to '+inr(price) : 'Meet me at '+inr(price)}</button>
      <div class="fine">Free to start. No charge unless you cop. Cancel anytime, your balance stays yours.</div></div>`;
  };
  const sh = sheet(html());
  const rerender = keepRange => {
    const y = sh.scrollTop; sh.innerHTML = html(); sh.scrollTop = y; bind();
    if (keepRange){ const r = $('.range', sh); r && r.focus({preventScroll:true}); }
  };
  let lastZone = zone(price/list);
  function bind(){
    const r = $('.range', sh);
    r.addEventListener('input', () => {
      price = +r.value;
      // light update without full re-render so the drag stays smooth
      $('[data-val]', sh).textContent = num(price);
      r.style.setProperty('--p', (price-min)/(max-min)*100 + '%');
      const z = zone(price/list); if (z !== lastZone){ lastZone = z; buzz(12); }
      const rr = price/list;
      $('.under', sh).innerHTML = `${inr(list - price)} under today’s lowest · <b>${Math.round((1-rr)*100)}% off</b>`;
      const zp = $('.zone-pill', sh); zp.className = 'zone-pill ' + z; zp.textContent = `${ZONE_TXT[z]} · usually ~${estDays(rr)} days`;
      [...sh.querySelectorAll('.heat i')].forEach((el, i) => el.classList.toggle('in', H[i].x*list <= price + list*0.006));
      const o = sh.querySelectorAll('.odds b'); o[0].textContent = hitsIn90(rr) + '×'; o[1].textContent = num(readyBuyers(rr, p.sellers*3.4));
      $('[data-confirm]', sh).textContent = (edit ? 'Update to ' : 'Meet me at ') + inr(price);
    });
    r.addEventListener('change', () => buzz(8));
    sh.querySelectorAll('[data-add]').forEach(b => b.onclick = () => { add = +b.dataset.add; buzz(8); rerender(); });
    const h = $('[data-hold]', sh); h && (h.onclick = () => { hold = !hold; rerender(); });
    const ro = $('[data-route]', sh); ro && (ro.onclick = () => { route = !route; rerender(); });
    $('[data-close]', sh).onclick = closeSheet;
    $('[data-confirm]', sh).onclick = () => {
      buzz([10,40,20]);
      if (edit){ const m = S.meet; const old = m.price; m.price = price; m.eta = m.day + estDays(price/m.start);
        m.buyers = readyBuyers(price/m.start, p.sellers*3.4); m.events.push({ t:'you', txt:`You moved your price from ${inr(old)} to <b>${inr(price)}</b>.`, when:'Day '+m.day });
        save(); closeSheet(); render(); toast('Price updated', `New estimate: about ${Math.max(1, m.eta - m.day)} days.`); return; }
      startMeet(id, size, list, price, add, hold, route); closeSheet(); go('#/activity/meets');
    };
  }
  bind();
}

function startMeet(id, size, list, price, add, hold, route){
  const p = PRODUCTS[id];
  const fund = S.balance + add; S.balance = 0;
  const r = price/list;
  S.meet = { pid:id, size, start:list, seller:list, price, fund, hold, route, day:0, eta:estDays(r),
    buyers:readyBuyers(r, p.sellers*3.4), sellersSeen:p.sellers, matched:false, done:false, events:[] };
  if (!S.wish.includes(id)) S.wish.unshift(id);
  const m = S.meet;
  m.events.push({ t:'start', txt:`You named <b>${inr(price)}</b> for ${size}. ${inr(START_BALANCE)} cashback moved to your side${add?`, plus ${inr(add)} you added`:''}.`, when:'Day 0 · just now' });
  m.events.push({ t:'crowd', txt:`${p.sellers} verified sellers who stock ${size} can now see <b>${num(m.buyers)} ready buyers</b> waiting at or under ${inr(price)}.`, when:'Day 0' });
  save();
}

const skipSize = m => Math.max(1, Math.ceil(m.eta/5));
/* one simulated day: scripted so every demo reaches a meet, with pacing that depends on how bold the price was */
function nextDay(){
  const m = S.meet; if (!m || m.matched) return;
  m.day = Math.min(m.eta, m.day + skipSize(m));
  m.tick = (m.tick||0) + 1;
  const p = PRODUCTS[m.pid];
  const totalGap = m.start - m.price;
  const progress = Math.min(1, m.day/m.eta);
  const seller = SELLERS[(m.tick + m.pid.length) % SELLERS.length];
  const when = 'Day ' + m.day;
  if (progress >= 1){
    const matchPrice = m.price - (m.price % 100 === 0 ? 50 : 0);
    m.seller = matchPrice; m.matched = true; m.matchSeller = seller; m.matchPrice = matchPrice;
    m.events.push({ t:'match', txt:`<b>${seller} met you at ${inr(matchPrice)}</b>. ${m.hold?'Held for you for 30 minutes.':''}`, when });
    save(); render(); buzz([30,60,30,60,120]);
    toast('It’s a meet', `${seller} will sell ${m.size} at ${inr(matchPrice)}. Held for 30 min.`, () => openMatch());
    setTimeout(openMatch, 1600);
    return;
  }
  // seller side falls (ease-out so the first days move most)
  const eased = 1 - Math.pow(1 - progress, 1.6);
  const target = Math.ceil((m.start - totalGap*eased*0.96)/100)*100 - 1;
  const drop = m.seller - target;
  if (drop > 0){ m.seller = target; m.events.push({ t:'seller', txt:`${seller} cut ${m.size} to <b>${inr(target)}</b>, down ${inr(drop)}.`, when }); }
  // demand signal grows
  const more = 8 + ((m.day*17) % 23);
  m.buyers += more; m.sellersSeen = Math.min(p.sellers + 12, m.sellersSeen + 2);
  if (m.tick % 2 === 1) m.events.push({ t:'crowd', txt:`${more} more people joined at or under your price. Sellers were nudged with the new count.`, when });
  // your side: cashback from the routing toggle on alternate days
  if (m.route && !m.cb && m.tick === 2){ m.cb = true; const cb = 420; m.fund += cb; m.events.push({ t:'you', txt:`Cashback from your perfume order landed on your side: <b>+${inr(cb)}</b>.`, when }); }
  save(); render();
  if (drop > 0) toast(`${m.size} just got cheaper`, `${seller} dropped to ${inr(target)}. Gap to you: ${inr(target - m.price)}.`);
}

/* ---------- top-up ---------- */
function openTopup(){
  const m = S.meet; let a = 1000;
  const html = () => `<div class="grab"></div>
    <div class="sheet-h"><div><div class="t">Add to <em>your side</em></div><p>It loads as Culture Circle gift-card balance. Spend it on this meet or anything else, anytime.</p></div><button class="x" data-close>${ICON.x}</button></div>
    <div class="sheet-sec"><div class="amount">${inr(a)}</div>
      <div class="chips" style="justify-content:center">${[200,500,1000,2000].map(v => `<button class="chipbtn ${v===a?'on':''}" data-a="${v}">${inr(v)}</button>`).join('')}</div>
      <div class="upi"><span class="u">UPI</span><div style="flex:1">Pay with UPI<br><small style="color:#666">Any UPI app</small></div>›</div>
      <div class="fine">After this: ${inr(m.fund + a)} of ${inr(m.price)} saved, ${Math.round(Math.min(1,(m.fund+a)/m.price)*100)}% of your side.</div></div>
    <div class="sheet-foot"><button class="btn black" style="width:100%" data-pay>Add ${inr(a)}</button></div>`;
  const sh = sheet(html());
  const bind = () => {
    sh.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { a = +b.dataset.a; buzz(8); sh.innerHTML = html(); bind(); });
    $('[data-close]', sh).onclick = closeSheet;
    $('[data-pay]', sh).onclick = () => { m.fund += a; m.events.push({ t:'you', txt:`You added <b>${inr(a)}</b> to your side.`, when:'Day '+m.day }); save(); buzz([10,30,10]); closeSheet(); render(); toast('Added to your side', `${inr(m.fund)} saved toward ${inr(m.price)}.`); };
  };
  bind();
}

/* ---------- match moment ---------- */
let holdTimer = null;
function openMatch(){
  const m = S.meet; if (!m || !m.matched || $('.match')) return;
  const p = PRODUCTS[m.pid]; const fundUse = Math.min(m.fund, m.matchPrice);
  const el = document.createElement('div'); el.className = 'match';
  el.innerHTML = `<div class="flash"></div>
    <div class="mt">It’s a<br><em>meet.</em></div>
    <div class="ms"><b>${m.matchSeller}</b> came down to <b>${inr(m.matchPrice)}</b> for your ${m.size}. That’s ${inr(m.start - m.matchPrice)} under where it was ${m.day} days ago.</div>
    <img class="mimg" src="${p.img}" alt="">
    <div class="collide"><i class="l"></i><i class="r"></i><b>✓</b></div>
    <div class="breakdown">
      <div><span>Met price</span><span>${inr(m.matchPrice)}</span></div>
      <div class="y"><span>From your side (gift card)</span><span>− ${inr(fundUse)}</span></div>
      <div class="tot"><span>Pay now</span><span>${inr(m.matchPrice - fundUse)}</span></div>
    </div>
    <div class="hold">Held for you <b data-hold>30:00</b></div>
    <button class="btn yellow" data-cop>Cop it</button>
    <button class="later" data-later>Look at it later</button>`;
  $('.device').appendChild(el);
  let t = 1800; const hl = $('[data-hold]', el);
  clearInterval(holdTimer); holdTimer = setInterval(() => { t--; const s = `${String(Math.floor(t/60)).padStart(2,'0')}:${String(t%60).padStart(2,'0')}`; document.querySelectorAll('[data-hold]').forEach(x => x.textContent = s); if (t<=0) clearInterval(holdTimer); }, 1000);
  $('[data-cop]', el).onclick = () => { buzz(15); el.remove(); go('#/cart'); };
  $('[data-later]', el).onclick = () => { el.remove(); };
}

function placeOrder(){
  const m = S.meet; const p = PRODUCTS[m.pid];
  const fundUse = Math.min(m.fund, m.matchPrice);
  const leftover = m.fund - fundUse;
  const cashback = Math.round(m.matchPrice/10);
  S.last = { pid:m.pid, name:p.name, saved:m.start - m.matchPrice, cashback };
  S.balance = leftover + cashback; S.won++; S.orders++;
  m.done = true; S.meet = null;
  S.wish = S.wish.filter(i => i !== S.last.pid);
  clearInterval(holdTimer);
  save(); buzz([20,40,20]); go('#/done');
}

/* ---------- sheet + toast plumbing ---------- */
function sheet(inner){
  closeSheet(true);
  const root = $('#sheet-root');
  root.innerHTML = `<div class="scrim"></div><div class="sheet" role="dialog" aria-modal="true">${inner}</div>`;
  const sc = $('.scrim', root), sh = $('.sheet', root);
  requestAnimationFrame(() => { sc.classList.add('in'); sh.classList.add('in'); });
  sc.onclick = () => closeSheet();
  return sh;
}
function closeSheet(instant){
  const root = $('#sheet-root'); if (!root.firstChild) return;
  if (instant){ root.innerHTML = ''; return; }
  $('.scrim', root) && $('.scrim', root).classList.remove('in'); $('.sheet', root) && $('.sheet', root).classList.remove('in');
  setTimeout(() => { root.innerHTML = ''; }, 320);
}
let toastT;
function toast(title, body, onTap){
  const root = $('#toast-root');
  root.innerHTML = `<button class="toast"><span class="ti">CC</span><span><span class="tt">${title}</span><br><span class="tb">${body}</span></span></button>`;
  const t = $('.toast', root);
  requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add('in')));
  t.onclick = () => { t.classList.remove('in'); onTap && onTap(); };
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('in'), 3600);
}

/* ---------- router ---------- */
function render(){
  const h = location.hash.replace(/^#\/?/, '') || 'home';
  const [r, a] = h.split('/');
  const keepScroll = render.last === h ? app.scrollTop : 0;
  let html;
  switch (r){
    case 'pdp': html = PDP(a); break;
    case 'explore': html = Explore(); break;
    case 'activity': html = Activity(a); break;
    case 'wishlist': html = Activity(a==='meets'?'meets':'wishlist'); break;
    case 'soon': html = Soon(decodeURIComponent(a||'')); break;
    case 'cart': html = Cart(); break;
    case 'done': html = Done(); break;
    case 'profile': html = Profile(); break;
    default: html = Home();
  }
  app.innerHTML = html;
  // pin bars outside the scroll area so they stay put while the page scrolls
  const pin = document.getElementById('pin-root'); pin.innerHTML = '';
  app.querySelectorAll('.nav,.buybar,.passbar,.ff').forEach(el => pin.appendChild(el));
  app.classList.toggle('no-nav', r==='pdp' || r==='cart' || r==='activity' || r==='profile' || r==='wishlist');
  app.scrollTop = keepScroll;
  const so = app.querySelector('.size.on'); if (so) so.parentElement.scrollLeft = so.offsetLeft - 16;
  render.last = h;
}
window.addEventListener('hashchange', () => { closeSheet(true); render(); });

document.addEventListener('click', e => {
  const t = e.target.closest('[data-go],[data-back],[data-wish],[data-meet],[data-size],[data-ff],[data-topup],[data-edit],[data-match],[data-place],[data-buy],[data-reset]');
  if (!t) return;
  if (t.dataset.wish !== undefined || t.dataset.size !== undefined) e.preventDefault();
  if (t.hasAttribute('data-go')) go(t.dataset.go);
  else if (t.hasAttribute('data-back')) { history.length > 1 ? history.back() : go('#/home'); }
  else if (t.dataset.wish){ e.stopPropagation(); const id = t.dataset.wish; S.wish = S.wish.includes(id) ? S.wish.filter(x => x!==id) : [id, ...S.wish]; buzz(10); save(); render(); }
  else if (t.dataset.meet){ buzz(10); if (S.meet && !S.meet.done && S.meet.pid !== t.dataset.meet){ toast('One meet at a time', 'Finish or cancel your current meet to start another.'); go('#/activity/meets'); return; } openMeetSheet(t.dataset.meet); }
  else if (t.dataset.size){ const [id, s] = t.dataset.size.split('|'); S.size[id] = s; buzz(6); save(); render(); }
  else if (t.hasAttribute('data-ff')) { buzz(10); nextDay(); }
  else if (t.hasAttribute('data-topup')) openTopup();
  else if (t.hasAttribute('data-edit')) openMeetSheet(S.meet.pid, true);
  else if (t.hasAttribute('data-match')) openMatch();
  else if (t.hasAttribute('data-place')) placeOrder();
  else if (t.dataset.buy) toast('Added to cart', 'Or name your price and wait for a seller to meet you.');
  else if (t.hasAttribute('data-reset')) { S = fresh(); save(); go('#/home'); render(); toast('Demo reset', 'Fresh start with ₹1,169 cashback in your account.'); }
});

render();

// desktop QR to open on phone
window.addEventListener('load', () => { try { if (window.QRious) new QRious({ element: $('#qr'), value: location.origin + location.pathname, size: 160 }); } catch(e){} });
})();
