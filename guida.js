/* Mind · linee guida: indice, capitoli interattivi, grana animata, feed */
(function(){
var $=function(q,r){return (r||document).querySelector(q)},$$=function(q,r){return [].slice.call((r||document).querySelectorAll(q))};
var RM=Grani.RM,HOVER=matchMedia('(hover:hover)').matches;
var HEX={prugna:'#3E2A3D',scura:'#2E2026',avorio:'#EEE6DA',carta:'#F6F2EC',oliva:'#7D8466',lavanda:'#B4A9B8'};
var RGB={prugna:[62,42,61],scura:[46,32,38],avorio:[238,230,218],carta:[246,242,236],oliva:[125,132,102],lavanda:[180,169,184]};
var PKV=[0,0,107.65,114.72],LKV=[0,0,354.5,151],SMALL=innerWidth<760;
window.M=window.M||{RM:RM};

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
/* prova un abbinamento: per ogni fondo restano solo i testi che si leggono */
function lum(c){return c.map(function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)}).reduce(function(a,v,i){return a+v*[.2126,.7152,.0722][i]},0)}
function cr(a,b){var x=lum(RGB[a]),y=lum(RGB[b]);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
var TESTI=['prugna','scura','avorio','carta'],cF='carta',cT='prugna';
function giudica(){var a=$('#antep'),r=cr(cF,cT),n=r.toFixed(1).replace('.',',')+':1';a.style.background=HEX[cF];a.style.color=HEX[cT];
 $('#verd').textContent=r>=4.5?'Si legge bene ('+n+').':'Solo per titoli e testi grandi ('+n+').'}
function quadro(el,k,sel,cb){var b=document.createElement('button');b.type='button';b.className='sq';b.style.background=HEX[k];b.setAttribute('aria-label',k);b.setAttribute('aria-pressed',k===sel);
 b.onclick=function(){$$('.sq',el).forEach(function(x){x.setAttribute('aria-pressed',x===b)});cb(k)};el.appendChild(b)}
function testi(){var el=$('#scT');$$('.sq',el).forEach(function(x){x.remove()});
 var ok=TESTI.filter(function(k){return k!==cF&&cr(cF,k)>=3});if(ok.indexOf(cT)<0)cT=ok[0];
 ok.forEach(function(k){quadro(el,k,cT,function(v){cT=v;giudica()})});giudica()}
['carta','avorio','lavanda','oliva','prugna','scura'].forEach(function(k){quadro($('#scF'),k,cF,function(v){cF=v;testi()})});testi();

/* 04 tipografia: il titolo si scrive dai campi; la barra cambia il peso, i bottoni lo stile */
var spec=$('#spec'),t1=$('#t1'),t2=$('#t2'),peso=$('#peso'),W=200,ST='brand';
var NOMI={100:'Thin',200:'ExtraLight',300:'Light',400:'Regular',500:'Medium',600:'SemiBold',700:'Bold',800:'ExtraBold',900:'Black'};
function esc(s){return s.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function tipo(){var i=$('i',spec);spec.style.fontWeight=W;spec.style.fontStyle=ST==='corsivo'?'italic':'normal';
 if(i){i.style.fontWeight=ST==='brand'?400:W;i.style.fontStyle=ST==='tondo'?'normal':'italic'}
 var c=Math.round(W/100)*100;$('#pesoNome').textContent=NOMI[c]+' '+W+(ST==='brand'?' · corsivo 400':ST==='corsivo'?' corsivo':'');
 peso.style.setProperty('--p',((W-100)/8)+'%');
 $$('#stile button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.st===ST)});
 $$('#preset button').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.w===W&&b.dataset.st===ST)})}
function titolo(){spec.innerHTML=esc(t1.value.trim())+(t2.value.trim()?' <i>'+esc(t2.value.trim())+'</i>':'');tipo()}
t1.oninput=t2.oninput=titolo;titolo();
peso.oninput=function(){W=+peso.value;tipo()};
$$('#stile button').forEach(function(b){b.addEventListener('click',function(){ST=b.dataset.st;tipo()})});
$$('#preset button').forEach(function(b){b.addEventListener('click',function(){W=+b.dataset.w;ST=b.dataset.st;peso.value=W;tipo()})});
/* nello stile del brand la parola in corsivo respira come nel sito */
if(!RM){var vis=false,t0=performance.now();new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis)requestAnimationFrame(fr)}).observe(spec);
 function fr(now){if(!vis)return;requestAnimationFrame(fr);var i=$('i',spec);if(!i)return;if(ST!=='brand'){i.style.letterSpacing='';return}
  var ph=((now-t0)/1000%10)/10,s=ph<.4?(1-Math.cos(Math.PI*ph/.4))/2:(1+Math.cos(Math.PI*(ph-.4)/.6))/2;i.style.letterSpacing=(-.07*s).toFixed(4)+'em'}}

/* 05 grana: le forme intere, in pallini che si muovono piano; si regolano dissolvenza e grandezza dei grani */
var GO={n:SMALL?2600:4400,col:HEX.prugna,r:1.05,rt:1.05,apri:true,ap:.25,amp:.75,fade:.5,mossa:1};
var grC=Grani.campo($('#cvGr'),GO),GF={
 pk:function(){grC.forma(MIND.PK,PKV,Grani.centro(.74,-.04,-.05))},
 lk:function(){grC.forma(MIND.LK,LKV,Grani.centro(.8,-.03,-.05))},
 regalo:function(){grC.icona('regalo',Grani.centro(.74,-.04,-.05))}};GF.pk();
scelta($('#grSogg'),function(b){GF[b.dataset.g]()});
scelta($('#grCol'),function(b){grC.colore(HEX[b.dataset.c])});
$('#grFade').oninput=function(){GO.ap=+this.value};
$('#grDot').oninput=function(){GO.rt=+this.value;if(RM){GO.r=GO.rt;grC.colore(GO.col)}};

/* 06 icone: la grana disegna l’icona scelta */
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

/* 07 prima e dopo */
var ba=$('#ba'),rg=$('input',ba);rg.oninput=function(){ba.style.setProperty('--x',rg.value+'%')};

/* 09 il buono regalo: com’è nel sito */
MIND.stipple($('#cb'),{d:MIND.PK,vb:PKV,c:RGB.prugna,dot:.5,start:.02,fade:.9,spread:.11,place:function(W,H){return{x:W*.4525,y:H*.067,s:W*.65/107.65}}});
$('#cb').insertAdjacentHTML('afterend','<canvas class="st" id="cb2" aria-hidden="true"></canvas>');MIND.stipple($('#cb2'),{d:MIND.PK,vb:PKV,c:RGB.oliva,dot:.5,dens:.22,start:.02,fade:.9,spread:.13,place:function(W,H){return{x:W*.4525,y:H*.067,s:W*.65/107.65}}});
/* la grande icona del regalo dietro il buono: pallini che si muovono piano; al passaggio sul buono si allarga */
(function(){var tw=$('#tw'),su=false,g=1,tel=innerWidth<861,anim=false,O={n:tel?2000:3800,col:'rgba(62,42,61,.42)',r:tel?1.3:1.5,mossa:3.5,fade:.6};
 var C=Grani.campo($('.gi>canvas.dono'),O).icona('regalo',function(w,h,v){var l=(tel?Math.max(w*1.6,h*.95):Math.max(w*.8,h*1.55))*g,cx=tel?w*.6:w*.7,cy=tel?h*.68:h*.58,s=l/v[2];return{x:cx-l/2-v[0]*s,y:cy-l/2-v[1]*s,s:s}});
 function passo(){var t=su?1.13:1;g+=(t-g)*.04;C.ricalcola();if(Math.abs(t-g)>.001)requestAnimationFrame(passo);else{g=t;C.ricalcola();anim=false}}
 function va(v){su=v;O.mossa=v?7:3.5;if(!anim&&!RM){anim=true;requestAnimationFrame(passo)}}
 tw.addEventListener('pointerenter',function(){va(true)});tw.addEventListener('pointerleave',function(){va(false)})})();
/* pallini sparsi sul fronte: fermi, come stampati, nel punto a metà del respiro */
(function(){var cv=$('#resp'),P=[],d=Math.min(2,devicePixelRatio||1),sd=5,to;function rnd(){sd=(sd*16807)%2147483647;return sd/2147483647}
 for(var i=0;i<70;i++){var a=rnd()*6.283,k=rnd();P.push({k:k,ox:.72+Math.cos(a)*(.06+k*.22),oy:.42+Math.sin(a)*(.1+k*.3),r:.6+rnd()*1.1,c:rnd()<.25})}
 function draw(){var W=cv.clientWidth,H=cv.clientHeight;if(!W)return;cv.width=W*d;cv.height=H*d;var x=cv.getContext('2d'),s=.5;x.setTransform(d,0,0,d,0,0);
  P.forEach(function(p){var e=.85+.35*(1-s)*(.5+p.k),px=(.72+(p.ox-.72)*e)*W,py=(.42+(p.oy-.42)*e)*H;x.globalAlpha=.35+.45*(1-p.k);x.fillStyle='#7D8466';if(!p.c)x.fillStyle='#3E2A3D';x.beginPath();x.arc(px,py,p.r*W/500,0,6.283);x.fill()})}
 new ResizeObserver(function(){clearTimeout(to);to=setTimeout(draw,120)}).observe(cv)})();
/* il nome si scrive a mano, come con la stilografica, quando smetti di digitare */
var gN=$('#gN'),gO=$('#gO'),gt,scrivi=scritturaAMano(gO,'"La Belle Aurore", cursive');
function nome(){var v=gN.value.trim();gO.setAttribute('aria-label',v?'per '+v:'');scrivi(v);if(v&&innerWidth<861){var b=$('#bu').getBoundingClientRect();if(b.bottom>innerHeight-20||b.top<70)$('#bu').scrollIntoView({behavior:RM?'auto':'smooth',block:'center'})}}
gN.addEventListener('input',function(){clearTimeout(gt);gt=setTimeout(nome,RM?0:600)});
/* la riga finisce dove finisce "momento" */
function riga(){var um=$('#bu .um'),t=$('#bu .t'),rg=$('#riga');rg.style.setProperty('--rw',(t.offsetLeft+um.offsetLeft+um.offsetWidth-rg.offsetLeft)+'px')}riga();new ResizeObserver(function(){riga();if(gN.value.trim())nome()}).observe($('#bu'));document.fonts.ready.then(riga);document.fonts.load('40px "La Belle Aurore"');
var gi=$('#giro');function gira(){var t=$('#tw');t.classList.remove('volta');void t.offsetWidth;t.classList.add('volta');gi.classList.toggle('on');gi.setAttribute('aria-pressed',gi.classList.contains('on'));gi.style.transform=''}gi.addEventListener('click',gira);gi.addEventListener('keydown',function(e){if(e.key===' '||e.key==='Enter'){e.preventDefault();gira()}});
if(!RM&&HOVER){var tw=$('#tw');tw.addEventListener('pointermove',function(e){var r=tw.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;gi.style.transform=(gi.classList.contains('on')?'rotateY(180deg) ':'')+'translateY(-2%) rotateY('+(x*14-6).toFixed(2)+'deg) rotateX('+(-y*9).toFixed(2)+'deg) scale(1.02)'});tw.addEventListener('pointerleave',function(){gi.style.transform=''})}
/* retro del buono: il logo in pallini che si disperdono, con qualche pallino oliva */
MIND.stipple($('#rl'),{d:MIND.LK,vb:LKV,c:RGB.lavanda,dot:.5,dir:[.1,1],start:.15,fade:.55,spread:.03,place:function(W,H){var s=W*.92/354.5;return{x:W*.04,y:H-151*s*1.02,s:s}}});
MIND.stipple($('#rl2'),{d:MIND.LK,vb:LKV,c:RGB.oliva,dot:.5,dens:.22,dir:[.1,1],start:.15,fade:.55,spread:.05,place:function(W,H){var s=W*.92/354.5;return{x:W*.04,y:H-151*s*1.02,s:s}}});

/* 09 biglietto: si gira */
$$('.flip').forEach(function(f){f.onclick=function(){var o=f.classList.toggle('on');f.setAttribute('aria-pressed',o)}});

/* 09 social: feed fermo, tre per tre, a scacchiera: grafica e foto si alternano.
   In ogni post l'icona di ciò che racconta, in grana, molto grande e tagliata a destra e in basso, come il simbolo in copertina */
var POST=[
 {f:'avorio',k:'pk',c:'prugna',tag:'Il respiro',h:'Prima di tutto,<i>respira</i>'},
 {foto:'img/olio.jpg',k:'olio',c:'avorio',tag:'Abhyanga',h:'Olio caldo,<i>mani lente</i>'},
 {f:'prugna',k:'massaggio',c:'avorio',tag:'Thai stretching',h:'Ritrova<i>spazio</i>',x:'<p class="mini">75 minuti, per chi sta molte ore seduto</p>'},
 {foto:'img/mani-calde.jpg',k:'abbraccio',c:'avorio',tag:'Mind',h:'Abbraccia<i>il tuo equilibrio</i>'},
 {f:'lavanda',k:'regalo',c:'prugna',tag:'Buono regalo',h:'Regala<i>un respiro</i>'},
 {foto:'img/viso.jpg',k:'viso',c:'avorio',tag:'Viso',h:'Distendi<i>lo sguardo</i>'},
 {f:'prugna',k:'respiro',c:'avorio',tag:'Respira con noi',h:'',x:'<p class="lista"><span class="ok">inspira</span><span>espira</span><span>ripeti</span></p>'},
 {foto:'img/spalla.jpg',k:'relax',c:'avorio',tag:'Massaggio relax',h:'Lascia andare<i>le spalle</i>'},
 {f:'carta',k:'prenota',c:'prugna',tag:'Prenota',h:'Quando<i>ci vediamo?</i>',x:'<p class="mini">333 444 5566</p>'}];
/* il disegno vero dentro il quadrato dell'icona, per tagliarle tutte allo stesso modo */
function bordi(d){var n='http://www.w3.org/2000/svg',sv=document.createElementNS(n,'svg'),pa=document.createElementNS(n,'path');sv.style.cssText='position:absolute;width:0;height:0;overflow:hidden';pa.setAttribute('d',d);sv.appendChild(pa);document.body.appendChild(sv);var b=pa.getBBox();sv.remove();return b}
function angolo(b,v){return function(W,H){var s=W*1.12/Math.max(b.width,b.height);return{x:W*.4-(b.x-v[0])*s,y:H*.24-(b.y-v[1])*s,s:s}}}
var feed=$('#feed');
POST.forEach(function(p){var el=document.createElement('article');el.className='post'+(p.foto?' foto f-scura':' f-'+p.f);
 el.innerHTML=(p.foto?'<img src="'+p.foto+'" alt="" loading="lazy">':'')+'<canvas class="st" aria-hidden="true"></canvas><span class="tp"><span>mind.centro</span><span>'+p.tag+'</span></span><div>'+(p.h?'<p class="tt">'+p.h+'</p>':'')+(p.x||'')+'</div>';
 feed.appendChild(el);var d,v;
 if(p.k==='pk'){d=MIND.PK;v=PKV}else{d=ICONE[p.k].d;v=ICONE[p.k].v.split(' ').map(Number)}
 MIND.stipple($('canvas',el),{d:d,vb:v,c:RGB[p.c],dot:.6,fade:.5,spread:.05,place:angolo(bordi(d),v)})});

/* footer: il logo in polvere, intero e appena tagliato dal bordo, come nel sito */
MIND.stipple($('#cvLogo'),{d:MIND.LK,vb:LKV,c:RGB.lavanda,dir:[.1,1],start:.15,fade:.55,spread:.03,place:function(W,H){return{x:0,y:0,s:W/LKV[2]}}});
})();
