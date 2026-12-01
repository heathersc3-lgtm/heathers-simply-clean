/* Christmas add-on: active ONLY when the America/Los_Angeles
   calendar date is Dec 1, 2026 through Dec 31, 2026 (off from Jan 1, 2027).
   Outside those dates this script does nothing and the site looks as it otherwise would.
   Preview (testing only): ?preview=christmas  or  ?test_date=YYYY-MM-DD */
(function(){
  'use strict';
  function pacificYMD(d){var p=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(d),o={};for(var i=0;i<p.length;i++)o[p[i].type]=p[i].value;return o.year+'-'+o.month+'-'+o.day;}
  function previewYMD(){
    if(/[?&]preview=christmas(?:&|$)/i.test(location.search))return '2026-12-01';
    var t=/[?&](?:(?:hlk|hsc)_)?test_date=(\d{4})-(\d{1,2})-(\d{1,2})/.exec(location.search);
    if(t)return t[1]+'-'+('0'+t[2]).slice(-2)+'-'+('0'+t[3]).slice(-2);
    return pacificYMD(new Date());
  }
  var ymd=previewYMD();
  if(ymd<'2026-12-01'||ymd>='2027-01-01')return; /* off on Jan 1, 2027 (New Year's theme comes later) */
  var root=document.documentElement;root.classList.add('xmas');
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce)root.classList.add('xmas-static');
  function ornament(){return '<svg class="xm-orn-svg" viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path d="M12 2.2 14 9.8 21.8 12 14 14.2 12 21.8 10 14.2 2.2 12 10 9.8Z" fill="none" stroke="#D4AF6A" stroke-width="1.15" stroke-linejoin="round"/></svg>';}
  function lightsHTML(){
    var colors=['#E2C27A','#F5EEDC','#8C2333','#C9A24A','#F5EEDC','#E2C27A'];
    var n=28,w=1120,h=[],wire='M0 8';
    for(var i=0;i<=n;i++){var x=(i/n)*w,y=8+((i%2)?10:-2);wire+=(i?' Q ':'')+(x-(w/n)/2)+' '+(i%2?20:2)+' '+x+' '+y;}
    for(var i=1;i<n;i++){
      var x=(i/n)*w,y=8+((i%2)?10:-2),c=colors[i%colors.length],dl=(-(i%5)*0.55).toFixed(2);
      h.push('<g class="xm-b" style="animation-delay:'+dl+'s" transform="translate('+x.toFixed(1)+' '+y+')"><path d="M0 0c-3.2 0-5.6 2.6-5.2 5.8L-4 14h8l1.2-8.2C5.6 2.6 3.2 0 0 0Z" fill="'+c+'" stroke="rgba(0,0,0,.15)" stroke-width=".6"/><rect x="-1.1" y="-3.2" width="2.2" height="3.4" rx=".4" fill="#6a5a2a"/></g>');
    }
    return '<svg class="xm-lights-svg" viewBox="0 0 '+w+' 36" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><path d="'+wire+'" fill="none" stroke="#2a2416" stroke-width="1.4" stroke-linecap="round"/>'+h.join('')+'</svg>';
  }
  /* ---- Animation layer (classy, Dec 1 2026 revision) ----
     Pure SVG artwork moved only with CSS transform/opacity (GPU friendly).
     Detailed six-armed snowflakes + fine snow, a few candy canes and wrapped
     presents drifting down, and one snowman gliding down the screen. */
  var NS_ARMS={
    a:'M0 0V-44M0-13l-9-8M0-13l9-8M0-24l-8-7M0-24l8-7M0-34l-5-5M0-34l5-5M0-44l-3 3M0-44l3 3',
    b:'M0-10V-44M0-20l-8-6M0-20l8-6M-7-31h14M0-38l-4-4M0-38l4-4',
    c:'M0 0V-38M0-11l-10-10M0-11l10-10M0-22l-6-8M0-22l6-8M0-30l-3-4M0-30l3-4'
  };
  function arms(d,w,col,op){var s='<g fill="none" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" opacity="'+op+'">';for(var k=0;k<6;k++)s+='<path d="'+d+'" transform="rotate('+(k*60)+')"/>';return s+'</g>';}
  function flakeSym(id,d,center){
    return '<symbol id="'+id+'" viewBox="-50 -50 100 100">'+arms(d,6.4,'#8FA2B6',.5)+(center?center.replace(/@C/g,'#8FA2B6').replace(/@W/g,'6.4').replace(/@O/g,'.5'):'')+arms(d,3.4,'#FFFFFF',1)+(center?center.replace(/@C/g,'#FFFFFF').replace(/@W/g,'3.4').replace(/@O/g,'1'):'')+'</symbol>';
  }
  var HEX='<path d="M0-10 8.7-5V5L0 10-8.7 5V-5Z" fill="none" stroke="@C" stroke-width="@W" stroke-linejoin="round" opacity="@O"/>';
  var TIPS='<g fill="none" stroke="@C" stroke-width="@W" opacity="@O">'+[0,60,120,180,240,300].map(function(a){return '<circle cx="0" cy="-42" r="3.2" transform="rotate('+a+')"/>';}).join('')+'</g>';
  var SPRITE='<svg class="xm-sprite" width="0" height="0" aria-hidden="true" focusable="false"><defs>'+
    '<linearGradient id="xmGiftW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8C2634"/><stop offset="1" stop-color="#5E1622"/></linearGradient>'+
    '<linearGradient id="xmGiftI" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FBF7EE"/><stop offset="1" stop-color="#E9E0CF"/></linearGradient>'+
    '<linearGradient id="xmGiftS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E4E8EC"/><stop offset="1" stop-color="#B9C1CA"/></linearGradient>'+
    '<linearGradient id="xmGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E9CF8A"/><stop offset=".55" stop-color="#C9A24A"/><stop offset="1" stop-color="#A88232"/></linearGradient>'+
    '<radialGradient id="xmSnowB" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".7" stop-color="#F1F3F6"/><stop offset="1" stop-color="#D3DBE3"/></radialGradient>'+
    '</defs>'+
    flakeSym('xmFa',NS_ARMS.a,'')+flakeSym('xmFb',NS_ARMS.b,HEX)+flakeSym('xmFc',NS_ARMS.c,TIPS)+
    /* candy cane: slim ivory cane, deep red bands, thin gold bow */
    '<symbol id="xmCane" viewBox="-2 0 46 92"><defs><clipPath id="xmCaneClip"><path d="M10 88V28C10 12 20 5 27 5S37 11 37 20" fill="none" stroke="#000" stroke-width="7.4" stroke-linecap="round"/></clipPath></defs>'+
      '<path d="M10 88V28C10 12 20 5 27 5S37 11 37 20" fill="none" stroke="#C9B9A6" stroke-width="8.6" stroke-linecap="round" opacity=".55"/>'+
      '<path d="M10 88V28C10 12 20 5 27 5S37 11 37 20" fill="none" stroke="#FBF6EC" stroke-width="7" stroke-linecap="round"/>'+
      '<path d="M10 88V28C10 12 20 5 27 5S37 11 37 20" fill="none" stroke="#8C1F2E" stroke-width="7" stroke-dasharray="3.2 4.6"/>'+
      '<path d="M8.4 86V28C8.4 14 17 6.6 25 6.2" fill="none" stroke="#FFFFFF" stroke-width="1.1" stroke-linecap="round" opacity=".7"/>'+
      '<g transform="translate(10 40)"><path d="M0 0C-9-6-11 3-2 2M0 0C9-6 11 3 2 2" fill="none" stroke="url(#xmGold)" stroke-width="1.6" stroke-linecap="round"/><path d="M-1 2-4 10M1 2 4 9" stroke="url(#xmGold)" stroke-width="1.4" stroke-linecap="round"/><circle r="1.8" fill="#C9A24A"/></g>'+
    '</symbol>'+
    /* presents: wrapped boxes with satin ribbon and a looped bow */
    giftSym('xmGiftA','url(#xmGiftW)','#6E1B28','url(#xmGold)','#A88232')+
    giftSym('xmGiftB','url(#xmGiftI)','#D8CCB6','#8C1F2E','#64141F')+
    giftSym('xmGiftC','url(#xmGiftS)','#9EA8B3','url(#xmGold)','#A88232')+
    /* snowman: soft shaded snow, charcoal top hat with deep red band, wine scarf */
    '<symbol id="xmSnowman" viewBox="0 0 80 120">'+
      '<path d="M18 72 3 60M5 63 1 58M7 64 2 66M62 72 77 58M75 61 79 56M73 62 78 65" fill="none" stroke="#5A4636" stroke-width="1.6" stroke-linecap="round"/>'+
      '<ellipse cx="40" cy="92" rx="25" ry="24" fill="url(#xmSnowB)" stroke="#C3CDD7" stroke-width=".9"/>'+
      '<circle cx="40" cy="52" r="17" fill="url(#xmSnowB)" stroke="#C3CDD7" stroke-width=".9"/>'+
      '<circle cx="40" cy="82" r="1.7" fill="#2B2B2E"/><circle cx="40" cy="92" r="1.7" fill="#2B2B2E"/><circle cx="40" cy="102" r="1.7" fill="#2B2B2E"/>'+
      '<circle cx="34.5" cy="49" r="1.5" fill="#1E1E22"/><circle cx="45.5" cy="49" r="1.5" fill="#1E1E22"/>'+
      '<path d="M40 53 48.5 55.4 40 57Z" fill="#C98547"/>'+
      '<path d="M34 59.5Q40 62.5 46 59.5" fill="none" stroke="#3A3A3E" stroke-width=".9" stroke-linecap="round" stroke-dasharray=".1 2.2"/>'+
      '<path d="M24 67c3-6 29-6 32 0-2 5-30 5-32 0z" fill="#7E1D2B"/>'+
      '<path d="M48 68c9 4 8 17 13 24l-7 1c-2-8-6-15-9-22z" fill="#6E1824"/>'+
      '<path d="M55 89l1.2 4M58 88.6l1 4" stroke="#C9A24A" stroke-width=".8"/>'+
      '<path d="M26 67.6h28" stroke="#C9A24A" stroke-width=".7" opacity=".8"/>'+
      '<ellipse cx="40" cy="37.5" rx="19" ry="2.6" fill="#1D1D20"/>'+
      '<path d="M29 37V16.5c0-1 .8-1.6 1.6-1.6h18.8c.8 0 1.6.6 1.6 1.6V37z" fill="#232327"/>'+
      '<rect x="29" y="31" width="22" height="3.2" fill="#7E1D2B"/>'+
      '<path d="M46 31.2c2-3 5-3 4.6.2-1 1.4-3 1.4-4.6-.2z" fill="#2E5A3E"/><circle cx="47" cy="31.8" r="1.1" fill="#9E1E2E"/><circle cx="48.8" cy="32.4" r="1" fill="#9E1E2E"/>'+
      '<path d="M31 17v19" stroke="#fff" stroke-width=".8" opacity=".12"/>'+
    '</symbol>'+
  '</svg>';
  function giftSym(id,box,edge,rib,ribDark){
    return '<symbol id="'+id+'" viewBox="0 0 60 60">'+
      '<rect x="9" y="25" width="42" height="31" rx="1.6" fill="'+box+'" stroke="'+edge+'" stroke-width=".8"/>'+
      '<rect x="6.5" y="19" width="47" height="9" rx="1.4" fill="'+box+'" stroke="'+edge+'" stroke-width=".8"/>'+
      '<rect x="9" y="28" width="42" height="1.6" fill="#000" opacity=".1"/>'+
      '<rect x="27.3" y="19" width="5.4" height="37" fill="'+rib+'"/>'+
      '<rect x="9" y="38" width="42" height="4.6" fill="'+rib+'"/>'+
      '<path d="M30 19C22 8 13 12 18 17.6 21 20.4 27 20 30 19ZM30 19C38 8 47 12 42 17.6 39 20.4 33 20 30 19Z" fill="'+rib+'" stroke="'+ribDark+'" stroke-width=".7"/>'+
      '<path d="M29 19.6 23.5 27M31 19.6 36.5 26.4" stroke="'+rib+'" stroke-width="2.4" stroke-linecap="round"/>'+
      '<ellipse cx="30" cy="19" rx="3" ry="2.6" fill="'+rib+'" stroke="'+ribDark+'" stroke-width=".7"/>'+
      '<path d="M20 15.5c2-2.4 5-1.4 7 1.6" fill="none" stroke="#fff" stroke-width=".7" opacity=".35"/>'+
    '</symbol>';
  }
  function rnd(a,b){return a+Math.random()*(b-a);}
  function item(o){
    /* o: x (vw %), size px, dur s, delayFrac 0..1, sym id, spin type, amp px, op, cls */
    var d=-(o.frac*o.dur).toFixed(2);
    var swayDur=rnd(4.5,8).toFixed(2),swayDl=-rnd(0,8).toFixed(2);
    var spinDur=(o.spinDur||rnd(18,36)).toFixed(2),dir=Math.random()<.5?'normal':'reverse';
    var vb=o.vb||'0 0 100 100';
    return '<div class="xm-fall '+o.cls+'" style="left:'+o.x.toFixed(2)+'%;--xm-y0:'+(o.y0||-14)+'vh;--xm-ys:'+(6+o.frac*80).toFixed(1)+'vh;animation-duration:'+o.dur.toFixed(2)+'s;animation-delay:'+d+'s;opacity:'+o.op.toFixed(2)+'">'+
      '<div class="xm-sway" style="--xm-amp:'+o.amp.toFixed(1)+'px;animation-duration:'+swayDur+'s;animation-delay:'+swayDl+'s">'+
      '<svg class="xm-spin xm-'+o.spin+'" width="'+o.w.toFixed(0)+'" height="'+o.h.toFixed(0)+'" style="animation-duration:'+spinDur+'s;animation-direction:'+dir+';animation-delay:'+(-rnd(0,20)).toFixed(2)+'s" aria-hidden="true" focusable="false"><use href="#'+o.sym+'" xlink:href="#'+o.sym+'"/></svg>'+
      '</div></div>';
  }
  function fxHTML(){
    var W=window.innerWidth||1024,mobile=W<700,h=[];
    /* lanes keep things evenly spread and away from each other */
    var nf=mobile?8:15,syms=['xmFa','xmFb','xmFc'];
    for(var i=0;i<nf;i++){
      var s=mobile?rnd(16,30):rnd(18,42);
      h.push(item({cls:'xm-flake',x:(i+.15+Math.random()*.7)*100/nf,w:s,h:s,dur:rnd(16,28)*(1.2-s/80),frac:(i*0.618)%1,sym:syms[i%3],spin:'rot',amp:rnd(14,34),op:rnd(.62,.92)}));
    }
    var canes=mobile?[{x:84,f:.62}]:[{x:12,f:.18},{x:71,f:.66}];
    canes.forEach(function(c){var s=mobile?30:rnd(36,42);h.push(item({cls:'xm-cane',x:c.x,w:s*.5,h:s,dur:rnd(30,36),frac:c.f,sym:'xmCane',spin:'rock',spinDur:rnd(5,7),amp:rnd(18,28),op:.86}));});
    var gifts=mobile?[{x:6,f:.34,s:'xmGiftA'}]:[{x:30,f:.42,s:'xmGiftA'},{x:90,f:.08,s:'xmGiftB'},{x:55,f:.86,s:'xmGiftC'}];
    gifts.forEach(function(g){var s=mobile?32:rnd(36,44);h.push(item({cls:'xm-gift',x:g.x,w:s,h:s,dur:rnd(32,40),frac:g.f,sym:g.s,spin:'rock-sm',spinDur:rnd(5.5,8),amp:rnd(14,22),op:.88}));});
    var sm=mobile?54:72;
    h.push(item({cls:'xm-snowman-fall',x:mobile?72:80,w:sm,h:sm*1.5,dur:mobile?40:48,frac:.3,sym:'xmSnowman',spin:'rock-sm',spinDur:6.5,amp:mobile?16:26,op:.94,y0:-22}));
    return '<div class="xm-fine xm-fine-a"></div><div class="xm-fine xm-fine-b"></div>'+h.join('');
  }
  var SNOWCAP='<div class="xm-cap" aria-hidden="true"></div>';
  var DRIFT='<svg class="xm-drift-svg" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true"><path fill="#EEF2F6" fill-opacity=".65" d="M0 60V30C160 16 300 42 450 28C620 12 780 40 940 26C1060 16 1140 26 1200 20V60Z"/><path fill="#F7F9FB" fill-opacity=".8" d="M0 60V40C200 28 360 50 540 38C740 24 940 50 1200 34V60Z"/></svg>';
  var HERO_SNOW='<svg class="xm-hero-snow" viewBox="0 0 1200 70" preserveAspectRatio="none" aria-hidden="true"><path fill="#EEF3F7" fill-opacity=".55" d="M0 70V36C180 18 340 50 520 32C720 12 920 44 1200 26V70Z"/><path fill="#F8FAFC" fill-opacity=".75" d="M0 70V48C200 36 400 60 620 46C860 30 1040 56 1200 44V70Z"/></svg>';
  var HOLLY_L='<svg class="xm-holly l" viewBox="0 0 120 110" aria-hidden="true"><path fill="#1A3D2C" d="M22 48c-8-22 10-40 28-22 2-24 28-28 24 0 18-16 40-2 22 18 22 2 22 28 0 22 14 18-8 36-22 14-6 22-30 18-20-4-18 16-36-2-22-16-22 4-26-18-10-12z"/><circle cx="58" cy="58" r="5.5" fill="#7A1E2B"/><circle cx="70" cy="53" r="4.5" fill="#6B1826"/><circle cx="65" cy="66" r="4.2" fill="#8C2A38"/></svg>';
  var HOLLY_R=HOLLY_L.replace('xm-holly l','xm-holly r');
  function go(){
    var b=document.createElement('div');b.className='xm-banner';b.setAttribute('role','note');
    b.innerHTML='<span class="xm-orn" aria-hidden="true">'+ornament()+'</span><span class="xm-banner-text"><span class="xm-title">Merry Christmas</span><span class="xm-from">from Heather&#39;s Simply Clean Co.</span></span><span class="xm-orn" aria-hidden="true">'+ornament()+'</span>'+SNOWCAP;
    document.body.insertBefore(b,document.body.firstChild);
    var nav=document.querySelector('.nav');
    if(nav){
      var cap=document.createElement('div');cap.className='xm-nav-cap';cap.setAttribute('aria-hidden','true');cap.innerHTML=SNOWCAP;
      nav.insertBefore(cap,nav.firstChild);
      var L=document.createElement('div');L.className='xm-lights';L.setAttribute('aria-hidden','true');L.innerHTML=lightsHTML();
      nav.appendChild(L);
    }
    var hero=document.querySelector('.hero');
    if(hero){
      var d=document.createElement('div');d.className='xm-deco';d.setAttribute('aria-hidden','true');
      d.innerHTML=HOLLY_L+HOLLY_R+HERO_SNOW;
      hero.insertBefore(d,hero.firstChild);
    }
    var foot=document.querySelector('.footer');
    if(foot){
      var fs=document.createElement('div');fs.className='xm-foot-snow';fs.setAttribute('aria-hidden','true');fs.innerHTML=SNOWCAP;
      foot.insertBefore(fs,foot.firstChild);
    }
    var fx=document.createElement('div');fx.className='xm-fx';fx.setAttribute('aria-hidden','true');
    fx.innerHTML='<div class="xm-drift">'+DRIFT+'</div>'+SPRITE+fxHTML();
    document.body.appendChild(fx);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
