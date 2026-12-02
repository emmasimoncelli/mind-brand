/* Mind · linee guida: indice, capitoli interattivi, grana animata, feed */
(function(){
var $=function(q,r){return (r||document).querySelector(q)},$$=function(q,r){return [].slice.call((r||document).querySelectorAll(q))};
var RM=Grani.RM,HOVER=matchMedia('(hover:hover)').matches;
var HEX={prugna:'#3E2A3D',scura:'#2E2026',avorio:'#EEE6DA',carta:'#F6F2EC',oliva:'#7D8466',lavanda:'#B4A9B8'};
var RGB={prugna:[62,42,61],scura:[46,32,38],avorio:[238,230,218],carta:[246,242,236],oliva:[125,132,102],lavanda:[180,169,184]};
var PKV=[0,0,107.65,114.72],LKV=[0,0,354.5,151];

/* tracciati originali nei simboli */
$('#lkp').setAttribute('d',MIND.LK);$('#pkp').setAttribute('d',MIND.PK);
function ico(k){var o=ICONE[k];return '<svg viewBox="'+o.v+'" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="'+o.d+'"/></svg>'}
$$('[data-icon]').forEach(function(e){e.innerHTML=ico(e.dataset.icon)});

/* scelte a risposta multipla: un solo bottone premuto per gruppo */
function scelta(g,cb){$$('button',g).forEach(function(b){b.addEventListener('click',function(){$$('button',g).forEach(function(x){x.setAttribute('aria-pressed',x===b)});cb(b)})})}
/* il fondo cambia per tutto il capitolo */
function fondo(sec,f){sec.className=sec.className.replace(/\bf-\w+/g,'').trim()+' f-'+f}

/* indice */
var side=$('#indice'),ap=$('#apri');
function chiudi(){side.classList.remove('on');ap.setAttribute('aria-expanded','false')}
ap.onclick=function(){var o=side.classList.toggle('on');ap.setAttribute('aria-expanded',o);if(o)$('a',side).focus()};
$$('a',side).forEach(function(a){a.addEventListener('click',chiudi)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&side.classList.contains('on')){chiudi();ap.focus()}});
document.addEventListener('click',function(e){if(side.classList.contains('on')&&!side.contains(e.target)&&e.target!==ap)chiudi()});
var links={};$$('.side li a').forEach(function(a){links[a.hash.slice(1)]=a});
var caps=$$('[data-nav]'),cur=null,tk=false;
function attivo(){tk=false;var best=null;caps.forEach(function(s){if(s.getBoundingClientRect().top<innerHeight*.45)best=s.dataset.nav});
 if(best===cur)return;cur=best;for(var l in links){if(l===best)links[l].setAttribute('aria-current','true');else links[l].removeAttribute('aria-current')}}
addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(attivo)}},{passive:true});attivo();

/* comparsa lenta */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{threshold:.08});
$$('.rv').forEach(function(e){io.observe(e)});

/* copertina: il simbolo in grana respira; tenendo premuto si raccoglie */
var pcB=$('#pcCover');
Grani.campo($('canvas',pcB),{n:innerWidth<760?3600:6500,col:HEX.prugna,col2:HEX.oliva,mix:.2,r:innerWidth<760?.95:1.15,breathe:true,amp:.5,fade:.62,hold:pcB}).forma(MIND.PK,PKV,function(W,H){return{x:0,y:0,s:Math.min(W/PKV[2],H/PKV[3])}});

/* 01 logo */
var logo=$('#logo');
scelta($('#logoFondi'),function(b){fondo(logo,b.dataset.f);var u=$('#logoUso');u.style.opacity=0;setTimeout(function(){u.textContent=b.dataset.uso;u.style.opacity=1},400)});
$('#rispBtn').onclick=function(){var v=$('#risp').classList.toggle('vedi');this.setAttribute('aria-pressed',v)};
/* usi scorretti */
scelta($('#errori'),function(b){var st=$('#errStage'),w=$('#errWhy');st.dataset.e=b.dataset.e;$('#errLab').textContent=b.dataset.e==='ok'?'Sì':'No';w.style.opacity=0;setTimeout(function(){w.textContent=b.dataset.why;w.style.opacity=1},400)});

/* 02 pittogramma: respira e si raccoglie tenendo premuto; il fondo cambia per tutto il capitolo */
var pkSec=$('#pittogramma'),pkB=$('#pkStage');
var PKC={prugna:['avorio','oliva'],avorio:['prugna','oliva'],lavanda:['prugna','oliva'],oliva:['avorio','lavanda']};
var pkCampo=Grani.campo($('canvas',pkB),{n:innerWidth<760?2600:4200,col:HEX.avorio,col2:HEX.oliva,mix:.2,r:1.05,breathe:true,amp:.6,fade:.55,hold:pkB}).forma(MIND.PK,PKV,Grani.centro(.86));
scelta($('#pkFondi'),function(b){var f=b.dataset.f;fondo(pkSec,f);pkCampo.colore(HEX[PKC[f][0]],HEX[PKC[f][1]])});

/* 03 colori */
var COL=[['prugna','62 42 61','Testo, fondi scuri'],['avorio','238 230 218','Fondi chiari, testo su scuro'],['oliva','125 132 102','Fondi colore, accenti'],['lavanda','180 169 184','Fondi colore, buono regalo'],['scura','46 32 38','Servizio: testata e footer'],['carta','246 242 236','Servizio: fondi chiari']];
var bands=$('#bands');
COL.forEach(function(c,i){var b=document.createElement('button');b.type='button';b.className='band f-'+c[0]+(c[0]==='carta'?' carta':'')+(i===0?' on':'');b.setAttribute('aria-pressed',i===0);
 b.innerHTML='<span class="cp">Copia</span><span class="nm">'+c[0][0].toUpperCase()+c[0].slice(1)+'</span><span class="cd">'+HEX[c[0]]+'<br>RGB '+c[1]+'<br>'+c[2]+'</span>';
 function apri(){$$('.band',bands).forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)})}
 b.addEventListener('click',function(){apri();var cp=$('.cp',b);if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(HEX[c[0]]).then(function(){cp.textContent='Copiato';setTimeout(function(){cp.textContent='Copia'},1800)},function(){});});
 if(HOVER)b.addEventListener('pointerenter',apri);bands.appendChild(b)});
/* prova un abbinamento: dice se va bene, con il contrasto */
function lum(c){return c.map(function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)}).reduce(function(a,v,i){return a+v*[.2126,.7152,.0722][i]},0)}
function cr(a,b){var x=lum(RGB[a]),y=lum(RGB[b]);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
var cF='carta',cT='prugna';
function giudica(){var a=$('#antep'),r=cr(cF,cT),n=r.toFixed(1).replace('.',',')+':1',v;a.style.background=HEX[cF];a.style.color=HEX[cT];
 if(cT==='oliva'||cT==='lavanda')v='No: oliva e lavanda non si usano per il testo, solo per fondi, grana e accenti.';
 else if(r<3)v='No: poco contrasto ('+n+').';else if(r<4.5)v='Sì, ma solo per titoli e testi grandi ('+n+').';else v='Sì ('+n+').';$('#verd').textContent=v}
function quadri(el,lista,sel,cb){lista.forEach(function(k){var b=document.createElement('button');b.type='button';b.className='sq';b.style.background=HEX[k];b.setAttribute('aria-label',k);b.setAttribute('aria-pressed',k===sel);b.onclick=function(){$$('.sq',el).forEach(function(x){x.setAttribute('aria-pressed',x===b)});cb(k);giudica()};el.appendChild(b)})}
quadri($('#scF'),['carta','avorio','lavanda','oliva','prugna','scura'],cF,function(k){cF=k});
quadri($('#scT'),['prugna','avorio','oliva','lavanda'],cT,function(k){cT=k});giudica();

/* 04 tipografia: il titolo si scrive dai campi; la parola in corsivo respira come nel sito */
var spec=$('#spec'),t1=$('#t1'),t2=$('#t2');
function esc(s){return s.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function titolo(){spec.innerHTML=esc(t1.value.trim())+(t2.value.trim()?' <i>'+esc(t2.value.trim())+'</i>':'')}
t1.oninput=t2.oninput=titolo;titolo();
scelta($('#scala'),function(b){spec.className='spec'+(b.dataset.s?' '+b.dataset.s:'')});
if(!RM){var vis=false,t0=performance.now();new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis)requestAnimationFrame(fr)}).observe(spec);
 function fr(now){if(!vis)return;requestAnimationFrame(fr);var i=$('i',spec);if(!i)return;if(spec.className!=='spec'){i.style.letterSpacing='';return}
  var ph=((now-t0)/1000%10)/10,s=ph<.4?(1-Math.cos(Math.PI*ph/.4))/2:(1+Math.cos(Math.PI*(ph-.4)/.6))/2;i.style.letterSpacing=(-.07*s).toFixed(4)+'em'}}

/* 05 icone: la grana disegna l’icona scelta */
var ORD=['abbraccio','massaggio','olistico','viso','mani','piedi','olio','linfo','relax','respiro','equilibrio','memoria','tempo','candela','regalo','prenota'];
var FILE={abbraccio:'pittogramma',mani:'estetica'};
var USO={abbraccio:'Il simbolo; I.A.M.',massaggio:'Thai stretching',olistico:'Magia del ventre',viso:'Massaggio liftante e linfodrenaggio viso',mani:'Manicure',piedi:'Pedicure, Neurale riflesso',olio:'Abhyanga',linfo:'Linfodrenaggio',relax:'Massaggio relax',respiro:'Il respiro, la calma',equilibrio:'Massaggio Balance',memoria:'Hatma',tempo:'Durate e orari',candela:'Epilazione',regalo:'Buono regalo',prenota:'Prenotazione'};
var icoSec=$('#icone'),gr=$('#griglia'),scelto='abbraccio';
var icoCampo=Grani.campo($('#icoStage canvas'),{n:innerWidth<760?1800:2800,col:HEX.prugna,col2:HEX.oliva,mix:.18,r:1.05,fade:.45,mossa:1.4}).icona(scelto,Grani.centro(.98));
function mostra(k){icoCampo.icona(k,Grani.centro(.98))}
function scegli(k){scelto=k;mostra(k);var f=FILE[k]||k;$('#icoNome').textContent=k;$('#icoUso').textContent=USO[k];$('#icoP').href='scarica/icone-prugna/'+f+'.svg';$('#icoA').href='scarica/icone-avorio/'+f+'.svg';$('#icoP').setAttribute('download','mind-'+f+'-prugna.svg');$('#icoA').setAttribute('download','mind-'+f+'-avorio.svg')}
ORD.forEach(function(k){var b=document.createElement('button');b.type='button';b.setAttribute('aria-pressed',k===scelto);b.innerHTML=ico(k)+'<span>'+k+'</span>';gr.appendChild(b);
 if(HOVER){b.addEventListener('pointerenter',function(){mostra(k)});b.addEventListener('pointerleave',function(){mostra(scelto)})}});
scelta(gr,function(b){scegli(ORD[$$('button',gr).indexOf(b)])});scegli(scelto);
scelta($('#icoFondi'),function(b){var f=b.dataset.f;fondo(icoSec,f);icoCampo.colore(f==='prugna'?HEX.avorio:HEX.prugna,HEX.oliva)});

/* 06 grana: la funzione del sito, regolabile */
var G={d:MIND.PK,vb:PKV,c:RGB.prugna,fade:.72,dot:.75,spread:.06,place:null},GS={
 pk:function(){G.d=MIND.PK;G.vb=PKV;G.dir=[.4,.9];G.place=function(W,H){var s=W*.95/PKV[2];return{x:W*.2,y:H*.06,s:s}}},
 lk:function(){G.d=MIND.LK;G.vb=LKV;G.dir=[.4,.9];G.place=function(W,H){var s=W*1.3/LKV[2];return{x:W*.06,y:H*.3,s:s}}},
 regalo:function(){var j=ICONE.regalo,v=j.v.split(' ').map(Number);G.d=j.d;G.vb=v;G.dir=[.4,.9];G.place=function(W,H){var s=Math.min(W,H)*1.05/72;return{x:(W-72*s)/2-v[0]*s,y:(H-72*s)/2-v[1]*s,s:s}}}};
GS.pk();var grDraw=MIND.stipple($('#cvGr'),G),gto;function gri(){clearTimeout(gto);gto=setTimeout(grDraw,40)}
scelta($('#grSogg'),function(b){GS[b.dataset.g]();gri()});
scelta($('#grCol'),function(b){G.c=RGB[b.dataset.c];gri()});
$('#grFade').oninput=function(){G.fade=+this.value;gri()};$('#grDot').oninput=function(){G.dot=+this.value;gri()};

/* 07 prima e dopo */
var ba=$('#ba'),rg=$('input',ba);rg.oninput=function(){ba.style.setProperty('--x',rg.value+'%')};

/* 08 tono di voce */
$$('#riscrivi button').forEach(function(b){b.onclick=function(){var o=b.classList.toggle('on');b.setAttribute('aria-pressed',o);$('small',b).textContent=o?'Sì':'No'}});
scelta($('#domanda'),function(b){var r=$('#ris');r.style.opacity=0;setTimeout(function(){r.textContent=b.dataset.r;r.style.opacity=1},400)});

/* 09 stampa: buono e biglietto si girano */
$$('.flip').forEach(function(f){f.onclick=function(){var o=f.classList.toggle('on');f.setAttribute('aria-pressed',o)}});
MIND.stipple($('#cvBuono'),{d:MIND.PK,vb:PKV,c:RGB.prugna,dot:.6,fade:.72,place:function(W,H){return{x:0,y:0,s:Math.min(W/PKV[2],H/PKV[3])}}});
MIND.stipple($('#cvBuonoR'),{d:MIND.LK,vb:LKV,c:RGB.lavanda,dot:.5,dir:[.1,1],start:.15,fade:.55,spread:.03,place:function(W,H){var s=W/LKV[2];return{x:0,y:H-151*s*.92,s:s}}});

/* 09 social: la grana disegna ciò che il post racconta; il tema scelto si accende e i grani si raccolgono */
var POST=[
 {t:'respiro',f:'avorio',k:'pk',c:'prugna',c2:'oliva',tag:'Il respiro',h:'Prima di tutto,<i>respira</i>'},
 {t:'trattamenti',foto:'img/olio.jpg',k:'olio',c:'avorio',tag:'Abhyanga',h:'Olio caldo,<i>mani lente</i>'},
 {t:'regali',f:'lavanda',k:'regalo',c:'prugna',c2:'oliva',tag:'Buono regalo',h:'Regala<i>un respiro</i>'},
 {t:'centro',f:'scura',k:'lk',c:'lavanda',tag:'Mind',h:'Sei qui,<i>oggi?</i>',x:'<span class="scelta" role="group" aria-label="Risposta"><button type="button" aria-pressed="false">sì</button><button type="button" aria-pressed="false">non ancora</button></span>'},
 {t:'trattamenti',f:'prugna',k:'massaggio',c:'avorio',c2:'oliva',tag:'Thai stretching',h:'Ritrova<i>spazio</i>',x:'<p class="mini">75 minuti, per chi sta molte ore seduto</p>'},
 {t:'respiro',f:'oliva',k:'respiro',c:'avorio',tag:'Il respiro',h:'',x:'<span class="lista" role="group" aria-label="Respira con noi"><button type="button" aria-pressed="false">inspira</button><button type="button" aria-pressed="false">espira</button><button type="button" aria-pressed="false">ripeti</button></span>'},
 {t:'regali',foto:'img/mani-calde.jpg',k:'abbraccio',c:'avorio',tag:'Buono regalo',h:'un momento<i>solo per te</i>'},
 {t:'centro',f:'carta',k:'prenota',c:'prugna',c2:'oliva',tag:'Prenota',h:'Quando<i>ci vediamo?</i>',x:'<p class="mini">333 444 5566</p>'}];
function dove(k){if(k==='pk')return function(W,H){var s=W*.78/PKV[2];return{x:W*.34,y:H*.02,s:s}};
 if(k==='lk')return function(W,H){var s=W*.96/LKV[2];return{x:W*.02,y:H*.16,s:s}};
 return function(W,H,v){var s=Math.min(W*.58/v[2],H*.46/v[3]);return{x:W*.94-(v[0]+v[2])*s,y:H*.07-v[1]*s,s:s}}}
var feed=$('#feed'),CAMPI=[];
POST.forEach(function(p){var el=document.createElement('article');el.className='post'+(p.foto?' foto f-scura':' f-'+p.f);el.dataset.t=p.t;
 el.innerHTML=(p.foto?'<img src="'+p.foto+'" alt="" loading="lazy">':'')+'<canvas class="st"></canvas><span class="tp"><span>mind.centro</span><span>'+p.tag+'</span></span><div>'+(p.h?'<p class="tt">'+p.h+'</p>':'')+(p.x||'')+'</div>';
 feed.appendChild(el);var small=innerWidth<760;
 var c=Grani.campo($('canvas',el),{n:p.k==='pk'?(small?700:1100):p.k==='lk'?(small?700:1000):(small?420:640),col:HEX[p.c],col2:p.c2?HEX[p.c2]:null,mix:p.c2?.2:0,r:small?.85:1,fade:.5,breathe:p.k==='pk'||p.k==='respiro',amp:.4,mossa:.8,vel:9});
 if(p.k==='pk')c.forma(MIND.PK,PKV,dove('pk'));else if(p.k==='lk')c.forma(MIND.LK,LKV,dove('lk'));else c.icona(p.k,dove(p.k));
 CAMPI.push({el:el,c:c,t:p.t});
 $$('.scelta,.lista',el).forEach(function(g){$$('button',g).forEach(function(b){b.onclick=function(){if(g.classList.contains('lista')){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')}else{$$('button',g).forEach(function(x){x.setAttribute('aria-pressed',x===b)})}}})});
 if(HOVER){el.addEventListener('pointerenter',function(){c.libero(false)});el.addEventListener('pointerleave',function(){filtra(tema)})}});
var tema='';
function filtra(t){tema=t;CAMPI.forEach(function(o){var on=!t||o.t===t;o.el.classList.toggle('spento',!on);o.c.libero(!on)})}
scelta($('#filtri'),function(b){filtra(b.dataset.t)});

/* footer: il logo in polvere, intero e appena tagliato dal bordo, come nel sito */
MIND.stipple($('#cvLogo'),{d:MIND.LK,vb:LKV,c:RGB.lavanda,dir:[.1,1],start:.15,fade:.55,spread:.03,place:function(W,H){return{x:0,y:0,s:W/LKV[2]}}});
})();
