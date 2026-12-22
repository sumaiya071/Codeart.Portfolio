/* Creative workspace (bento) section */
(function(){
var frame=document.querySelector('.ws .ws-frame'),stage=document.getElementById('wsStage');
if(!frame||!stage)return;


(function(){var t=document.getElementById('ws-ticks'),h='';for(var i=0;i<12;i++)h+='<i class="'+(i%3?'n':'')+'" style="transform:rotate('+i*30+'deg)"></i>';t.innerHTML=h;
var M=['January','February','March','April','May','June','July','August','September','October','November','December'],D=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
function tick(){var u=new Date(),n=new Date(u.getTime()+u.getTimezoneOffset()*60000+330*60000),s=n.getSeconds()+n.getMilliseconds()/1000,m=n.getMinutes()+s/60,hr=n.getHours()%12+m/60;
document.getElementById('ws-sh').style.transform='rotate('+s*6+'deg)';document.getElementById('ws-mh').style.transform='rotate('+m*6+'deg)';document.getElementById('ws-hh').style.transform='rotate('+hr*30+'deg)';
document.getElementById('ws-dw').textContent=D[n.getDay()];document.getElementById('ws-dd').textContent=n.getDate();var tz=document.getElementById('ws-tz'),mo=M[n.getMonth()];if(tz.dataset.mo!==mo){tz.dataset.mo=mo;tz.innerHTML='<span class="mo">'+mo+'</span><span class="sep"> · </span><span class="pl">Jaipur</span>';}requestAnimationFrame(tick)}tick()})();
var els=[].slice.call(document.querySelectorAll('.ws .brand,.ws .rail .dot,.ws .t:not(.brand):not(.foot),.ws .foot'));
els.sort(function(a,b){var A=a.getBoundingClientRect(),B=b.getBoundingClientRect();return (A.left+A.top*.6)-(B.left+B.top*.6)});
function play(){els.forEach(function(e,i){e.classList.remove('m');void e.offsetWidth;e.style.setProperty('--d',(0.25+i*0.07).toFixed(2)+'s');
 var big=e.classList.contains('t')&&!e.classList.contains('brand')&&!e.classList.contains('foot');
 e.style.setProperty('--f',(6+(i%5)*0.9)+'s');e.style.setProperty('--a',big?(i%2?'-10px':'-6px'):'0px');e.classList.add('m')})}



function fit(){
  if(window.innerWidth<900){stage.style.transform='';return}
  stage.style.transform='scale('+(frame.clientWidth/1860)+')';
}
addEventListener('resize',fit);fit();
var played=false;
if('IntersectionObserver' in window){
  new IntersectionObserver(function(en,o){en.forEach(function(x){if(x.isIntersecting&&!played){played=true;play();o.disconnect()}})},{threshold:.2}).observe(frame);
}else{play()}
[].forEach.call(document.querySelectorAll('.ws .ws-jump'),function(a){a.addEventListener('click',function(e){
  var t=document.querySelector('#connect');if(!t)return;e.preventDefault();
  if(window.locoScroll&&window.locoScroll.scrollTo){window.locoScroll.scrollTo(t)}else{t.scrollIntoView({behavior:'smooth'})}
})});
setTimeout(function(){if(window.locoScroll&&window.locoScroll.update)window.locoScroll.update()},600);
})();

/* role buttons: filter the tiles (phone) or spotlight them (laptop) */
(function(){
  var stage=document.getElementById('wsStage'); if(!stage) return;
  var groups={design:['ui','ai','typo','scr','dock','memo'],product:['now','ai','scr','memo'],code:['code','ai','dock'],video:['edit','dock']};
  var always=['talk','brand','tagline','foot','rail','fls','grp','yr','cta'];
  var btns=[].slice.call(stage.querySelectorAll('.rail .dot[data-filter]'));
  var skip=['brand','tagline','foot','grp','yr','cta'];
  var row=stage.querySelector('.ws-row');
  if(!row){row=document.createElement('div');row.className='ws-row';
    var rail=stage.querySelector('.rail');
    [].slice.call(stage.children).filter(function(e){return e.classList.contains('t')&&!skip.some(function(c){return e.classList.contains(c)})}).forEach(function(e){row.appendChild(e)});
    rail.parentNode.insertBefore(row,rail.nextSibling);}
  var tiles=[].slice.call(row.children);
  var phone=window.matchMedia('(max-width:899px)');
  function apply(f){
    btns.forEach(function(b){var on=b.dataset.filter===f;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false')});
    stage.dataset.filter=f;
    tiles.forEach(function(t){
      var keep=f==='all'||(!phone.matches&&t.classList.contains('ai'))||always.some(function(c){return t.classList.contains(c)})||(groups[f]||[]).some(function(c){return t.classList.contains(c)});
      t.classList.toggle('ws-out',!keep);
    });
    if(phone.matches){row.scrollLeft=0}
    if(window.locoScroll&&window.locoScroll.update)setTimeout(function(){window.locoScroll.update()},300);
  }
  btns.forEach(function(b){b.addEventListener('click',function(){
    var f=b.dataset.filter;
    if(!phone.matches&&stage.dataset.filter===f&&f!=='all'){f='all'}
    apply(f);
  })});
  apply('all');
  (phone.addEventListener?phone.addEventListener('change',function(){apply('all')}):0);
})();
