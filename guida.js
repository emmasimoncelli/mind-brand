/* Mind · linee guida: indice, prove interattive, icone, grana */
(function(){
var $=function(q,r){return (r||document).querySelector(q)},$$=function(q,r){return [].slice.call((r||document).querySelectorAll(q))};
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var C={prugna:[62,42,61],scura:[46,32,38],avorio:[238,230,218],carta:[246,242,236],oliva:[125,132,102],lavanda:[180,169,184]};

/* tracciati originali nei simboli */
$('#lkp').setAttribute('d',MIND.LK);$('#pkp').setAttribute('d',MIND.PK);

/* icone: tracciati originali, viewBox della griglia 72 × 72 */
var ORD=['abbraccio','massaggio','olistico','viso','mani','piedi','olio','linfo','relax','respiro','equilibrio','memoria','tempo','candela','regalo','prenota'];
var FILE={abbraccio:'pittogramma',mani:'estetica'};
function ico(k){var o=ICONE[k];return '<svg viewBox="'+o.v+'" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="'+o.d+'"/></svg>'}
$$('[data-icon]').forEach(function(e){e.innerHTML=ico(e.dataset.icon)});
var gr=$('#griglia');
ORD.forEach(function(k){var f=FILE[k]||k,a=document.createElement('a');a.href='scarica/icone-prugna/'+f+'.svg';a.setAttribute('download','mind-'+f+'.svg');a.setAttribute('aria-label','Scarica l’icona '+k);a.innerHTML=ico(k)+'<span>'+k+'<small>SVG</small></span>';gr.appendChild(a)});
$$('[data-ico]').forEach(function(b){b.onclick=function(){var s=b.dataset.ico==='scuro';gr.classList.toggle('scuro',s);$$('[data-ico]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});$$('a',gr).forEach(function(a){a.href=a.href.replace(/icone-(prugna|avorio)/,s?'icone-avorio':'icone-prugna')})}});
[96,48,24].forEach(function(px){$('#dim').insertAdjacentHTML('beforeend','<div><span style="width:'+px+'px;height:'+px+'px;display:block">'+ico('respiro')+'</span>'+px+' px</div>')});

/* indice: su telefono si apre dal bottone */
var side=$('#indice'),ap=$('#apri');
function chiudi(){side.classList.remove('on');ap.setAttribute('aria-expanded','false')}
ap.onclick=function(){var o=side.classList.toggle('on');ap.setAttribute('aria-expanded',o);if(o)$('a',side).focus()};
$$('a',side).forEach(function(a){a.addEventListener('click',chiudi)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&side.classList.contains('on')){chiudi();ap.focus()}});
document.addEventListener('click',function(e){if(side.classList.contains('on')&&!side.contains(e.target)&&e.target!==ap)chiudi()});

/* capitolo attivo */
var links={};$$('.side li a').forEach(function(a){links[a.hash.slice(1)]=a});
var caps=$$('.cap'),cur=null,tk=false;
function attivo(){tk=false;var best=null;caps.forEach(function(s){if(s.getBoundingClientRect().top<innerHeight*.4)best=s.id});
 if(best===cur)return;cur=best;for(var l in links){if(l===best)links[l].setAttribute('aria-current','true');else links[l].removeAttribute('aria-current')}}
addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(attivo)}},{passive:true});attivo();

/* comparsa lenta */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{threshold:.08});
$$('.rv').forEach(function(e){io.observe(e)});

/* colori: tocca per copiare */
$$('.sw').forEach(function(b){b.onclick=function(){var h=b.dataset.hex,cp=$('.cp',b);function ok(){cp.textContent='Copiato';b.classList.add('ok');setTimeout(function(){b.classList.remove('ok');setTimeout(function(){cp.textContent='Copia'},800)},1600)}
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(h).then(ok,function(){cp.textContent=h;b.classList.add('ok')});else{cp.textContent=h;b.classList.add('ok')}}});

/* posizione di copertina: cambia il fondo */
var FD={prugna:['var(--prugna)','var(--avorio)'],avorio:['var(--avorio)','var(--prugna)'],lavanda:['var(--lavanda)','var(--prugna)'],oliva:['var(--oliva)','var(--avorio)']};
$$('[data-fondo]').forEach(function(b){b.onclick=function(){var f=FD[b.dataset.fondo],d=$('#pcDemo');d.style.background=f[0];d.style.color=f[1];$$('.g .v,.g .h',d).forEach(function(x){x.style.borderColor=b.dataset.fondo==='prugna'||b.dataset.fondo==='oliva'?'rgba(238,230,218,.6)':'rgba(62,42,61,.45)'});$$('[data-fondo]').forEach(function(x){x.setAttribute('aria-pressed',x===b)})}});

/* prova un titolo */
var t1=$('#t1'),t2=$('#t2'),out=$('#tOut');
function esc(s){return s.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function titolo(){out.innerHTML=esc(t1.value.trim())+(t2.value.trim()?' <i>'+esc(t2.value.trim())+'</i>':'')}
t1.oninput=t2.oninput=titolo;titolo();

/* prima e dopo */
var ba=$('#ba'),rg=$('input',ba);rg.oninput=function(){ba.style.setProperty('--x',rg.value+'%')};

/* grana: i tracciati originali che si dissolvono in pallini */
var PKV=[0,0,107.65,114.72],LKV=[0,0,354.5,151];
function pk(id,c,o){var cv=document.getElementById(id);if(cv)MIND.stipple(cv,Object.assign({d:MIND.PK,vb:PKV,c:C[c],place:function(W,H){return{x:0,y:0,s:Math.min(W/PKV[2],H/PKV[3])}}},o||{}))}
function lk(id,c,o){var cv=document.getElementById(id);if(cv)MIND.stipple(cv,Object.assign({d:MIND.LK,vb:LKV,c:C[c],place:function(W,H){var w=W*.92;return{x:W*.04,y:H*.16,s:w/LKV[2]}}},o||{}))}
pk('cvCover','prugna',{dot:.8,fade:.7,spread:.05});
pk('cvBuono','prugna',{dot:.6,fade:.72});
pk('cvIg','prugna',{dot:.55,fade:.75});
(function(){var cv=$('#cvG1');MIND.stipple(cv,{d:MIND.PK,vb:PKV,c:C.prugna,dot:.75,fade:.78,place:function(W,H){var s=W*1.05/PKV[2];return{x:W*.22,y:H*.08,s:s}}})})();
lk('cvG2','avorio',{dot:.75,fade:.8,place:function(W,H){var s=W*1.5/LKV[2];return{x:W*.08,y:H*.45,s:s}}});
lk('cvFoot','lavanda',{dot:.6,fade:.8,place:function(W,H){var s=W*.62/LKV[2];return{x:W*.5,y:H*.62,s:s}}});
lk('cvLogo','lavanda',{dot:.8,fade:.82});
})();
