/* GRUPOS POR INICIAR (31-dic-2026): la misma tabla en Coordinación Escolar, Coordinación de Ventas, asesores y asistentes,
   y el botón para contactar por WhatsApp al alumno (o a su tutor) desde la lista del grupo.
   GI.conf({area, salir, tk}) · GI.html(grupos, abrir) · GI.trae(fn) · GI.abre(id) · GI.boton(alumno) · GI.llena(caja, id) */
(function(){
var st=document.createElement('style');st.textContent=
'.gix .clh{cursor:default}.gix .giG{grid-template-columns:repeat(auto-fill,minmax(178px,1fr))}@media(max-width:900px){.gix .giG{grid-template-columns:1fr 1fr}}.gix .clc{padding:0 18px 16px}.gix .tb-card.cls{margin:0 0 12px}'+
'.giW{display:inline-flex;gap:6px;flex-wrap:wrap}.giW a{display:inline-flex;align-items:center;justify-content:center;min-height:38px;padding:0 14px;border-radius:11px;background:#16a34a;color:#fff!important;font:600 13px Fredoka,sans-serif;text-decoration:none!important;white-space:nowrap}.giW a:hover{filter:brightness(1.1)}.giW a.t{background:#0369a1}.giW em{font:400 12px Sora,sans-serif;color:#94a3b8;align-self:center}'+
'#giModal{position:fixed;inset:0;z-index:950;background:rgba(5,9,26,.75);display:none;align-items:center;justify-content:center;padding:16px}#giModal.open{display:flex}#giModal>div{background:#13204a;color:#e8ecf8;border:1px solid rgba(255,255,255,.14);border-radius:24px;width:100%;max-width:600px;max-height:90vh;overflow-y:auto;padding:18px;overscroll-behavior:contain;font:400 14px/1.5 Sora,sans-serif}'+
'.giMh{display:flex;gap:12px;align-items:flex-start;margin-bottom:12px}.giMh>div{flex:1;min-width:0}.giMh h3{font:700 21px/1.2 Fredoka,sans-serif;color:#fff;margin:0}.giMh p{margin:3px 0 0;font-size:13px;color:#9fb0d8}.giMh button{width:42px;height:42px;border:0;border-radius:13px;background:rgba(255,255,255,.11);color:#fff;font-size:18px;cursor:pointer;flex:none}'+
'.giA{display:flex;align-items:center;justify-content:space-between;gap:10px 14px;flex-wrap:wrap;padding:11px 0;border-top:1px solid rgba(255,255,255,.08)}.giA b{display:block;font:600 16px/1.25 Fredoka,sans-serif;color:#fff;overflow-wrap:anywhere}.giA small{font-size:12px;color:#9fb0d8}.giA>div{flex:1 1 170px;min-width:0}.giN{color:#9fb0d8;font-size:13.5px;padding:14px 0 4px;border-top:1px solid rgba(255,255,255,.08)}.giN button{display:block;margin-top:12px;border:0;border-radius:12px;padding:12px 16px;background:#f97316;color:#1c1206;font:600 14px Fredoka,sans-serif;cursor:pointer}'+
'@media(max-width:639px){#giModal{align-items:flex-end;padding:0}#giModal>div{border-radius:26px 26px 0 0;max-height:92vh;padding-bottom:calc(20px + env(safe-area-inset-bottom))}}';
document.head.appendChild(st);
var DI=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'],ME=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
var CO={'PRE-A1':'#fdd835',A1:'#1e3a6e',A2:'#1a6b8a',B1:'#2e7d52',B2:'#e8520a',C1:'#6b3fa0',KIDS:'#1aab52'},ET={'PRE-A1':'Starter',KIDS:'Kids'};
var C={area:'Organic English',salir:null,tk:function(){return''}},G=null,turno=0,URL_=typeof APPS_SCRIPT!=='undefined'?APPS_SCRIPT:typeof APPS!=='undefined'?APPS:APPS_SCRIPT_URL;
function e(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function pl(n,a,b){return n===1?a:b}function may(s){return s.charAt(0).toUpperCase()+s.slice(1)}
function dia(v){var d=/^\d{4}-\d\d-\d\d$/.test(v)?new Date(v+'T12:00:00'):new Date(v);d.setHours(0,0,0,0);return isNaN(d)?null:d}
function niv(g){var n=String(g.nivel||'').toUpperCase(),m=n.match(/\b([ABC]\d)\b/),b=(n.match(/BLOQUE\s*(\d)/)||[])[1],k=/KIDS/i.test(g.nombre||'')?'KIDS':/PRE|STARTER/.test(n)?'PRE-A1':m?m[1]:'';return{k:k,t:m&&!/PRE/.test(n)?m[1]+(b?'.'+b:''):/PRE|STARTER/.test(n)?'Starter':'',c:CO[k]||'#475569',o:k==='KIDS'||k==='PRE-A1'}}
function hm(x){return String(x||'').match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i)}
function mi(x){var m=hm(x);return m?(+m[1]%12+(/pm/i.test(m[3])?12:0))*60+ +m[2]:9999}
function ho(x){var m=hm(x);return m?[m[1]+(m[2]!=='00'?':'+m[2]:''),m[3].toUpperCase()]:['—','']}
function est(n,c){return n>=c?['l','Lleno']:n<5?['f','Faltan '+(5-n)]:['k','Listo'+(innerWidth<901?'':' para iniciar')]}
function tipo(n){n=String(n||'').toUpperCase();return/TEEN|ADOLESC/.test(n)?'t':/KIDS\s*JR/.test(n)?'j':/KIDS/.test(n)?'k':'a'}
function html(L,abre){
 var hoy=new Date(),F={},vis={},llen=0;hoy.setHours(0,0,0,0);L=L.filter(function(g){g._d=g.fechaInicio&&dia(g.fechaInicio);return g._d&&g._d>hoy});
 L.forEach(function(g){(F[+g._d]=F[+g._d]||[]).push(g);vis[niv(g).k]=1;if(+g.inscritos>=(+g.cupoMax||10))llen++});
 var K=Object.keys(F).map(Number).sort(function(a,b){return a-b});
 return'<div class="gix"><div class="tb-card cls ab"><div class="clh"><h3>'+L.length+' '+pl(L.length,'grupo','grupos')+'</h3><span class="chs">'+K.slice(0,6).map(function(k){var d=new Date(k);return'<span class="ch">'+DI[d.getDay()].slice(0,3)+' '+d.getDate()+' '+ME[d.getMonth()].slice(0,3)+' <b>'+F[k].length+'</b></span>'}).join('')+(llen?'<span class="ch">'+llen+' '+pl(llen,'lleno','llenos')+'</span>':'')+'</span></div><div class="clc">'+
 (K.length?K.map(function(k){var d=new Date(k),q=Math.round((d-hoy)/864e5),A=F[k].sort(function(a,b){return mi(a.horario)-mi(b.horario)}),i=0,c=0;A.forEach(function(g){i+=+g.inscritos||0;c+=+g.cupoMax||10});
  return'<div class="giS"><div class="giH"><span><b>'+may(DI[d.getDay()])+' '+d.getDate()+' de '+ME[d.getMonth()]+'</b><em>'+(q===1?'mañana':'en '+q+' días')+'</em></span><i></i><small>'+A.length+' '+pl(A.length,'grupo','grupos')+' · '+i+' de '+c+' lugares</small></div><div class="giG">'+A.map(function(g){var N=niv(g),n=+g.inscritos||0,m=+g.cupoMax||10,h=ho(g.horario),x=est(n,m),s='';for(var j=0;j<Math.min(m,30);j++)s+='<i'+(j<n?' style="background:'+N.c+'"':'')+'></i>';
   return'<button class="giC" data-g="'+e(g.id)+'" onclick="'+abre+'(this.dataset.g)"><span class="giT'+(N.o?' o':'')+'" style="background:'+N.c+'"><b>'+h[0]+'<small>'+h[1]+'</small></b><em>'+N.t+'</em></span><span class="giB"><span class="giI"><b>'+e(g.id)+'</b><s class="'+tipo(g.nombre)+'">'+e(g.nombre)+'</s></span><span class="giL">'+s+'</span><span class="giP"><b>'+n+'<small>/'+m+'</small></b><u class="'+x[0]+'">'+x[1]+'</u></span></span></button>'}).join('')+'</div></div>'}).join('')+
  '<div class="ley"><b>Nivel:</b>'+Object.keys(CO).filter(function(k){return vis[k]}).map(function(k){return'<span><i style="background:'+CO[k]+'"></i>'+(ET[k]||k)+'</span>'}).join('')+'<span>Toca un grupo para ver y contactar a sus alumnos</span></div>':'<div class="vac0">No hay grupos con fecha de inicio próxima.</div>')+'</div></div></div>'}
function num(p){var n=String(p||'').replace(/\D/g,'');return n.length===10?'521'+n:n.length===12&&n.slice(0,2)==='52'?'521'+n.slice(2):n.length>10?n:''}
function pila(n){return may(String(n||'').trim().split(/\s+/)[0].toLowerCase())}
function liga(n,t){return'https://wa.me/'+n+'?text='+encodeURIComponent(t)}
function boton(a){var w=num(a.whatsapp),t=num(a.tutorWhatsapp),x=pila(a.nombre),s='';
 if(w)s+='<a target="_blank" rel="noopener" onclick="event.stopPropagation()" href="'+liga(w,'Hola '+x+', te contacta '+C.area+' de Organic English.')+'">'+(t&&t!==w?'Contactar alumno':'Contactar')+'</a>';
 if(t&&t!==w)s+='<a class="t" target="_blank" rel="noopener" onclick="event.stopPropagation()" href="'+liga(t,'Hola'+(a.tutorNombre?' '+pila(a.tutorNombre):'')+', te contacta '+C.area+' de Organic English, sobre '+x+'.')+'">Contactar tutor</a>';
 return'<span class="giW">'+(s||'<em>Sin WhatsApp registrado</em>')+'</span>'}
function pide(id){return fetch(URL_+'?action=getContactosGrupo&idGrupo='+encodeURIComponent(id)+'&tk='+encodeURIComponent(C.tk()||''),{redirect:'follow'}).then(function(r){return r.json()}).then(function(d){if(!d.success)throw new Error(d.error||'Error');return d})}
function vencida(){return'<div class="giN">Por seguridad, para ver los datos de contacto hay que entrar otra vez con tu clave. Solo es necesario de vez en cuando.<button onclick="GI.cierra();GI.sal()">Volver a entrar</button></div>'}
function caja(){var m=document.getElementById('giModal');if(!m){m=document.createElement('div');m.id='giModal';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.innerHTML='<div></div>';m.onclick=function(x){if(x.target===m)cierra()};document.body.appendChild(m)}return m}
function cierra(){turno++;var m=document.getElementById('giModal');if(m)m.classList.remove('open')}
document.addEventListener('keydown',function(x){if(x.key==='Escape')cierra()});
function abre(id){var g=(G||[]).filter(function(x){return x.id===id})[0]||{id:id},m=caja(),t=++turno,d=g.fechaInicio&&dia(g.fechaInicio),
 cab='<div class="giMh"><div><h3>'+e(g.id)+(g.nombre?' · '+e(g.nombre):'')+'</h3><p>'+e([niv(g).t,g.horario,d?'inicia el '+DI[d.getDay()]+' '+d.getDate()+' de '+ME[d.getMonth()]:'',g.cupoMax?g.inscritos+' de '+g.cupoMax+' lugares':''].filter(Boolean).join(' · '))+'</p></div><button onclick="GI.cierra()" aria-label="Cerrar">✕</button></div>';
 m.firstChild.innerHTML=cab+'<div class="giN">Cargando alumnos…</div>';m.classList.add('open');
 pide(id).then(function(r){if(t!==turno)return;m.firstChild.innerHTML=cab+r.alumnos.map(function(a){return'<div class="giA"><div><b>'+e(a.nombre||a.id)+'</b><small>'+e(a.id)+(a.estatus&&a.estatus!=='Validado'?' · '+e(a.estatus):'')+'</small></div>'+boton(a)+'</div>'}).join('')+
  (r.otros?'<div class="giN">'+(r.alumnos.length?'Y ':'')+r.otros+' '+pl(r.otros,'alumno inscrito','alumnos inscritos')+' por otros asesores.</div>':!r.alumnos.length?'<div class="giN">Este grupo todavía no tiene alumnos.</div>':'')})
 .catch(function(x){if(t===turno)m.firstChild.innerHTML=cab+(x.message==='SESION_VENCIDA'?vencida():'<div class="giN">No se pudieron cargar los alumnos.<button data-g="'+e(id)+'" onclick="GI.abre(this.dataset.g)">Intentar de nuevo</button></div>')})}
/* Pone los botones en una lista que el panel ya pintó: <span data-ct="ID del alumno"></span> */
function llena(c,id){var H=c.querySelectorAll('[data-ct]');if(!H.length)return;var t=c._gi=(c._gi||0)+1;H.forEach(function(x){x.innerHTML='<span class="giW"><em>Buscando WhatsApp…</em></span>'});
 pide(id).then(function(r){if(c._gi!==t)return;var M={};r.alumnos.forEach(function(a){M[a.id]=a});H.forEach(function(x){x.innerHTML=boton(M[x.dataset.ct]||{})})})
 .catch(function(x){if(c._gi!==t)return;H.forEach(function(y,i){y.innerHTML=i?'':x.message==='SESION_VENCIDA'?vencida():'<span class="giW"><em>No se pudo cargar el contacto. Cierra y vuelve a abrir el grupo.</em></span>'})})}
function pinta(c){c.innerHTML=G?html(G,'GI.abre'):'<div class="tb-cargando">Cargando grupos…</div>'}
function trae(c,fin){pinta(c);fetch(URL_+'?action=getGruposPorIniciar&_='+Date.now(),{redirect:'follow'}).then(function(r){return r.json()}).then(function(d){if(!d.success)throw 0;G=d.grupos;pinta(c);if(fin)fin(G.length)})
 .catch(function(){if(!G)c.innerHTML='<div class="tb-cargando">No se pudieron cargar los grupos. Toca Actualizar.</div>'})}
window.GI={conf:function(o){for(var k in o)C[k]=o[k]},html:html,trae:trae,abre:abre,cierra:cierra,boton:boton,llena:llena,sal:function(){if(C.salir)C.salir()}};
})();
