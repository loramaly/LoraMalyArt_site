/* Critera sketches 12-14 · shared behaviour */
(function(){
var RB="<svg class=\"rb\" viewBox=\"0 0 638 637\" aria-hidden=\"true\" focusable=\"false\"><defs><linearGradient id=\"crb-g0\" x1=\"0\" y1=\"1\" x2=\"0\" y2=\"0\"><stop offset=\"0\" stop-color=\"#7446DD\"/><stop offset=\"1\" stop-color=\"#A69BF0\"/></linearGradient><linearGradient id=\"crb-g1\" x1=\"0\" y1=\"1\" x2=\"0\" y2=\"0\"><stop offset=\"0\" stop-color=\"#AA3ACE\"/><stop offset=\"1\" stop-color=\"#DF81FE\"/></linearGradient><linearGradient id=\"crb-g2\" x1=\"0\" y1=\"1\" x2=\"0\" y2=\"0\"><stop offset=\"0\" stop-color=\"#FF00C8\"/><stop offset=\"1\" stop-color=\"#FF965D\"/></linearGradient><linearGradient id=\"crb-g3\" x1=\"0\" y1=\"1\" x2=\"0\" y2=\"0\"><stop offset=\"0\" stop-color=\"#FF9D00\"/><stop offset=\"1\" stop-color=\"#FFDA76\"/></linearGradient><linearGradient id=\"crb-g4\" x1=\"0\" y1=\"1\" x2=\"0\" y2=\"0\"><stop offset=\"0\" stop-color=\"#FFEB13\"/><stop offset=\"1\" stop-color=\"#FEF9B2\"/></linearGradient></defs><g class=\"crb-shadows\"><rect class=\"crb-sh\" x=\"0.00\" y=\"462\" width=\"128\" height=\"318\" rx=\"63.5\" fill=\"#6F5EEA\" fill-opacity=\"0.2\"/><rect class=\"crb-sh\" x=\"127.50\" y=\"382\" width=\"128\" height=\"318\" rx=\"63.5\" fill=\"#D554FF\" fill-opacity=\"0.2\"/><rect class=\"crb-sh\" x=\"255.00\" y=\"287\" width=\"128\" height=\"318\" rx=\"63.5\" fill=\"#FF4A39\" fill-opacity=\"0.2\"/><rect class=\"crb-sh\" x=\"382.50\" y=\"191\" width=\"128\" height=\"318\" rx=\"63.5\" fill=\"#FED13C\" fill-opacity=\"0.3\"/><rect class=\"crb-sh\" x=\"510.00\" y=\"96\" width=\"128\" height=\"318\" rx=\"63.5\" fill=\"#FCF266\" fill-opacity=\"0.5\"/></g><g class=\"crb-bars\"><rect class=\"crb-bar\" x=\"0.00\" y=\"367\" width=\"128\" height=\"318\" rx=\"63.5\" fill=\"url(#crb-g0)\"/><rect class=\"crb-bar\" x=\"127.50\" y=\"287\" width=\"128\" height=\"318\" rx=\"63.5\" fill=\"url(#crb-g1)\"/><rect class=\"crb-bar\" x=\"255.00\" y=\"192\" width=\"128\" height=\"318\" rx=\"63.5\" fill=\"url(#crb-g2)\"/><rect class=\"crb-bar\" x=\"382.50\" y=\"96\" width=\"128\" height=\"318\" rx=\"63.5\" fill=\"url(#crb-g3)\"/><rect class=\"crb-bar\" x=\"510.00\" y=\"1\" width=\"128\" height=\"318\" rx=\"63.5\" fill=\"url(#crb-g4)\"/></g></svg>", n=0;
document.querySelectorAll('[data-rb]').forEach(function(h){
  n++; var s=RB.replace(/crb-g(\d)/g,'crb'+n+'g$1'); h.insertAdjacentHTML('beforeend',s);
  var svg=h.lastElementChild; if(h.dataset.rb) svg.setAttribute('style',h.dataset.rb);
});
// stagger index per group
document.querySelectorAll('[data-group]').forEach(function(g){g.querySelectorAll('[data-drop]').forEach(function(e,i){e.style.setProperty('--i',i)})});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.18});
document.querySelectorAll('[data-drop],.rb').forEach(function(e){io.observe(e)});
// videos play only on screen
var vo=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting)v.play().catch(function(){});else v.pause()})},{threshold:.2});
document.querySelectorAll('video[data-auto]').forEach(function(v){v.muted=true;vo.observe(v)});
document.querySelectorAll('.sound').forEach(function(b){var v=document.getElementById(b.dataset.for);
  b.addEventListener('click',function(){v.muted=!v.muted;if(!v.muted)v.play();b.textContent=v.muted?'Sound on':'Sound off'})});
// scale the logo animation to its box
function fit(){document.querySelectorAll('.logo-big').forEach(function(l){var p=l.parentElement,w=p.clientWidth*(+l.dataset.w||.6),h=p.clientHeight*(+l.dataset.h||.6);
  var s=Math.min(w/220,(h||9e9)/72);l.style.transform='scale('+s+')'})}
fit();addEventListener('resize',fit);
})();
