/* LoraMaly.Art bar above the Critera demo: says this is a demo, EN / עב,
   back to the case and back to all work. Hidden only where the case embeds
   parts of the demo (#/embed/...). Change the three addresses below once. */
(function(){
  if(/^#\/embed/.test(location.hash))return;
  var CASE=/critera-demo\//.test(location.pathname)?'../index-he.html':'../';            // the Critera case, in the demo's language
  var SITE='../../../';                 // all work / the site
  var DEMO={en:'../critera-demo-en/index.html',he:'../critera-demo/index.html'};
  var he=/critera-demo\//.test(location.pathname);
  var H=52;
  var css=document.createElement('style');
  /* Lora 7.12.2026: logo in black + "lora / maly" in two lines, an arrow button back to the case (no "Back" text),
     the demo line names loramaly.art, and the EN / עב switch sits right after the line, in grey, both the same size */
  css.textContent="/* hebrew */\n@font-face {\n  font-family: 'Noto Sans Hebrew';\n  font-style: normal;\n  font-weight: 600;\n  font-stretch: 100%;\n  font-display: swap;\n  src: url(../demo-bar/fonts/noto-sans-hebrew-hebrew.woff2) format('woff2');\n  unicode-range: U+0307-0308, U+0590-05FF, U+200C-2010, U+20AA, U+25CC, U+FB1D-FB4F;\n}\n/* latin-ext */\n@font-face {\n  font-family: 'Noto Sans Hebrew';\n  font-style: normal;\n  font-weight: 600;\n  font-stretch: 100%;\n  font-display: swap;\n  src: url(../demo-bar/fonts/noto-sans-hebrew-latin-ext.woff2) format('woff2');\n  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;\n}\n/* latin */\n@font-face {\n  font-family: 'Noto Sans Hebrew';\n  font-style: normal;\n  font-weight: 600;\n  font-stretch: 100%;\n  font-display: swap;\n  src: url(../demo-bar/fonts/noto-sans-hebrew-latin.woff2) format('woff2');\n  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;\n}\n/* latin-ext */\n@font-face {\n  font-family: 'Sora';\n  font-style: normal;\n  font-weight: 400;\n  font-display: swap;\n  src: url(../demo-bar/fonts/sora-latin-ext.woff2) format('woff2');\n  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;\n}\n/* latin */\n@font-face {\n  font-family: 'Sora';\n  font-style: normal;\n  font-weight: 400;\n  font-display: swap;\n  src: url(../demo-bar/fonts/sora-latin.woff2) format('woff2');\n  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;\n}\n/* latin-ext */\n@font-face {\n  font-family: 'Sora';\n  font-style: normal;\n  font-weight: 600;\n  font-display: swap;\n  src: url(../demo-bar/fonts/sora-latin-ext.woff2) format('woff2');\n  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;\n}\n/* latin */\n@font-face {\n  font-family: 'Sora';\n  font-style: normal;\n  font-weight: 600;\n  font-display: swap;\n  src: url(../demo-bar/fonts/sora-latin.woff2) format('woff2');\n  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;\n}\n/* latin-ext */\n@font-face {\n  font-family: 'Syncopate';\n  font-style: normal;\n  font-weight: 700;\n  font-display: swap;\n  src: url(../demo-bar/fonts/syncopate-latin-ext.woff2) format('woff2');\n  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;\n}\n/* latin */\n@font-face {\n  font-family: 'Syncopate';\n  font-style: normal;\n  font-weight: 700;\n  font-display: swap;\n  src: url(../demo-bar/fonts/syncopate-latin.woff2) format('woff2');\n  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;\n}"+
  '#lmbar{position:fixed;top:0;left:0;right:0;height:'+H+'px;z-index:2147483000;background:#fff;color:#4A4760;display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:16px;padding:0 20px;direction:ltr;border-bottom:1px solid #E4E0F5;box-shadow:0 6px 18px -12px rgba(18,13,46,.35);font:400 13px/1 Sora,system-ui,sans-serif}'+
  '#lmbar a{color:inherit;text-decoration:none}#lmbar a:focus,#lmbar a:focus-visible{outline:none!important}'+
  '#lmbar .l{display:flex;align-items:center;gap:10px;min-width:0}'+
  /* 12-15 Lora: back to the case looks like the back link of the case itself - arrow, mark and loramaly.art in one line, dark */
  '#lmbar .home{display:inline-flex;align-items:center;gap:10px;padding:8px 0;color:#120D2E}'+
  '#lmbar .ar{width:30px;height:14px;flex:none;stroke:currentColor;fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;transition:transform .3s}#lmbar .home:hover .ar{transform:translateX(-5px)}'+
  '#lmbar .lmw{display:inline-flex;width:44px;height:14px;align-items:center;justify-content:center;flex:none}'+
  '#lmbar .mk{height:44px;width:14px;transform:rotate(90deg);flex:none;display:block}'+
  '#lmbar .nm{font:700 11.5px/1 Syncopate,sans-serif;text-transform:none;letter-spacing:.02em;white-space:nowrap}'+
  '#lmbar .bk{display:inline-grid;place-items:center;width:34px;height:34px;border-radius:50%;border:1px solid #D9D5EA;color:#120D2E!important;transition:background .2s,border-color .2s}#lmbar .bk:hover{background:#F3F1FB;border-color:#B9B2D8}'+
  '#lmbar .bk svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}'+
  '#lmbar .c{justify-self:center;display:flex;align-items:center;gap:14px;min-width:0;white-space:nowrap}'+
  '#lmbar .tx{overflow:hidden;text-overflow:ellipsis}#lmbar .tx b{font-weight:600;color:#120D2E}#lmbar .tx a{font-weight:600;color:#120D2E;border-bottom:1px solid #CFCAE3}#lmbar .tx a:hover{border-color:#120D2E}'+
  '#lmbar .tx i{display:inline-block;width:8px;height:8px;border-radius:50%;background:#36E8B8;margin-right:8px;vertical-align:1px}'+
  '#lmbar .lg{display:inline-flex;align-items:center;gap:8px;flex:none}#lmbar .lg>span:first-child{color:#4A4760}'+
  '#lmbar .sw{display:inline-flex;padding:2px;border-radius:999px;border:1px solid #D9D5EA}'+
  '#lmbar .sw a{display:inline-grid;place-items:center;height:26px;min-width:38px;padding:0 10px;border-radius:999px;font:600 12px/1 Sora,sans-serif;color:#4A4760;box-sizing:border-box}'+
  '#lmbar .sw a:last-child{font:600 13px/1 "Noto Sans Hebrew",Sora,sans-serif}'+
  '#lmbar .sw a.on{background:#ECEAF3;color:#120D2E}#lmbar .sw a:not(.on):hover{background:#F6F5FA}'+
  'html body{padding-top:'+H+'px!important}body header.fixed{top:'+H+'px!important}'+
  '@media (max-width:1100px){#lmbar .tx .by{display:none}}'+
  '@media (max-width:820px){#lmbar .tx,#lmbar .lg>span:first-child{display:none}#lmbar .c{justify-self:end}#lmbar{grid-template-columns:1fr auto}}'+
  '@media (max-width:520px){#lmbar{padding:0 12px;gap:8px}}';
  document.head.appendChild(css);
  var b=document.createElement('div');b.id='lmbar';b.setAttribute('role','banner');
  b.innerHTML='<div class="l"><a class="home" href="'+CASE+'" aria-label="Back to the case on loramaly.art" title="Back to the case"><svg class="ar" viewBox="0 0 18 14" aria-hidden="true"><path d="M17 7H1.5M7 1.5 1.5 7 7 12.5"/></svg><span class="lmw"><img class="mk" src="../demo-bar/lora-mark-dark.svg" alt=""></span><span class="nm">loramaly.art</span></a></div>'+
    '<div class="c"><span class="tx"><i></i>You are in a <b>live demo of Critera.ai</b><span class="by">, designed and built by <a href="'+SITE+'">loramaly.art</a></span>.</span>'+
    '<span class="lg" role="group" aria-label="Demo language"><span>It also comes in '+(he?'English':'Hebrew')+':</span><span class="sw"><a href="'+DEMO.en+location.hash+'" class="'+(he?'':'on')+'" lang="en">EN</a><a href="'+DEMO.he+location.hash+'" class="'+(he?'on':'')+'" lang="he">עב</a></span></span></div>';
  var put=function(){if(!document.getElementById('lmbar'))document.body.insertBefore(b,document.body.firstChild)};
  if(document.body)put();else document.addEventListener('DOMContentLoaded',put);
  /* the demo is a single-page app: keep the bar if it ever re-renders the body */
  new MutationObserver(put).observe(document.documentElement,{childList:true,subtree:false});
  addEventListener('hashchange',function(){var l=b.querySelectorAll('.sw a');l[0].href=DEMO.en+location.hash;l[1].href=DEMO.he+location.hash});
})();
