// Hormiguero: datos, vistas y rutas
var P=[
{id:1,n:"Galletas con chispas",a:"cocina",p:85,img:"galleta",g:["galleta","reposteria"],s:24,d:"Galletas grandes horneadas por el taller de cocina, con chispas de chocolate.",m:"Harina, avena, mantequilla, piloncillo, chispas de chocolate.",pr:"Se mide, se mezcla, se forma cada galleta a mano y se hornea en el taller de cocina."},
{id:6,n:"Galletas red velvet",a:"cocina",p:85,img:"velvet",g:["velvet","reposteria"],s:18,d:"Galletas red velvet con chocolate blanco, suaves por dentro.",m:"Harina, cacao, mantequilla, azúcar, chocolate blanco.",pr:"Se prepara la masa, se porciona, se decora con chocolate blanco y se hornea."},
{id:2,n:"Huevo",a:"huerto",p:30,img:"huevo",g:["huevo","suelo"],s:40,d:"Huevos de las gallinas del huerto, en base de madera para seis piezas.",m:"Huevo fresco, madera de encino.",pr:"Las gallinas se cuidan a diario y los huevos se recolectan y se limpian a mano."},
{id:3,n:"Charola de servicio",a:"carpinteria",p:95,img:"charola",g:["charola","estantes"],s:8,d:"Charola de madera con listones, lijada y lista para la mesa.",m:"Madera de pino, tornillos, aceite natural.",pr:"Se diseña, se corta, se arma, se lija y se termina con aceite."},
{id:5,n:"Repisa",a:"carpinteria",p:95,img:"estantes",g:["estantes","exhibicion"],s:12,d:"Repisas y estantes de madera con soportes en A, listos para usar.",m:"Madera de pino, tornillos, aceite natural.",pr:"Se mide, se corta, se arma con soportes y se lija a mano."},
{id:7,n:"Perchero",a:"carpinteria",p:350,img:"perchero2",g:["perchero2","perchero1"],s:6,d:"Perchero de pie con ramas y base de media luna. Precio de ejemplo.",m:"Madera de pino y encino, aceite natural.",pr:"Se diseña la forma, se cortan las ramas, se arma la base y se lija a mano."},
{id:4,n:"Stickers",a:"serigrafia",p:20,img:"stickers",g:["stickers"],s:60,d:"Stickers con el diseño de Hormiguero, impresos en serigrafía.",m:"Vinil adhesivo, tinta para serigrafía.",pr:"Se prepara la pantalla, se imprime cada color y se corta a mano."}];
var A=[
{id:"carpinteria",n:"Carpintería",t:"Diseñar y construir.",v:"wood",c:"#2270DD",img:"nino",d:"Aquí se diseñan y construyen muebles y objetos de madera, desde la medida hasta el acabado."},
{id:"serigrafia",n:"Serigrafía",t:"Explorar tintas e impresión.",v:"screen",c:"#CC2360",img:"stickers",d:"Se experimenta con tintas, pantallas e impresión sobre papel y tela."},
{id:"huerto",n:"Huerto",t:"Cuidar y cultivar.",v:"can",c:"#8E8B17",img:"suelo",d:"Se cuida la tierra, se cultivan hortalizas y se atiende a las gallinas."},
{id:"cocina",n:"Cocina",t:"Experimentar y compartir.",v:"chef",c:"#FFB60F",img:"reposteria",d:"Se prueban recetas, se hornea y se comparte lo que se prepara."}];
function im(k,c){return '<img src="'+IMG[k]+'" alt=""'+(c?' class="'+c+'"':"")+' loading="lazy">'}
function ph(k,s){return '<div class="photo" style="'+(s||"")+'">'+im(k)+"</div>"}
function ant(v,w){
 var pr={wood:'<g transform="rotate(-8 30 14)"><rect x="4" y="4" width="52" height="9" rx="2" fill="#B8733A"/><rect x="8" y="13" width="46" height="8" rx="2" fill="#D79A5B"/></g>',chef:'<circle cx="46" cy="22" r="8" fill="#FFFAF3" stroke="#D9C3B8"/><circle cx="58" cy="18" r="9" fill="#FFFAF3" stroke="#D9C3B8"/><rect x="48" y="26" width="18" height="8" fill="#FFFAF3" stroke="#D9C3B8"/>',can:'<path d="M2 88h22v14H2z" fill="#CC2360"/><path d="M24 92l10-6" stroke="#CC2360" stroke-width="4"/>',screen:'<rect x="4" y="4" width="36" height="36" rx="3" fill="#2270DD" stroke="#C9783C" stroke-width="4"/>'}[v]||"";
 return '<svg class="ant" viewBox="0 0 120 110" width="'+w+'" role="img" aria-label="Hormiga de Hormiguero">'+pr+'<g stroke="#FFB60F" stroke-width="5" stroke-linecap="round"><path d="M92 32l5-8M100 38l8-4M84 29l1-10"/><path d="M58 80l-10 24M66 82v24M74 80l12 22"/></g><path class="m" d="M8 78A34 34 0 0 1 48 46L54 78Z"/><circle class="m" cx="66" cy="68" r="13"/><circle class="m" cx="90" cy="54" r="12"/><circle cx="87" cy="52" r="2.2" fill="#FFEFDD"/></svg>'}
function logo(w){return LOGO.replace('<svg ','<svg style="width:'+w+'px" ')}
function deco(){return '<svg class="deco" viewBox="0 0 600 70" aria-hidden="true"><circle cx="40" cy="35" r="22" fill="#FFB60F"/><path class="m" d="M90 62a30 30 0 0 1 60 0z"/><ellipse cx="225" cy="35" rx="14" ry="27" transform="rotate(30 225 35)" fill="#8E8B17"/><g stroke="#FFB60F" stroke-width="8" stroke-linecap="round"><path d="M300 54l8-26M322 58l14-22M346 54l18-16"/></g><path d="M410 62a30 30 0 0 1 60 0z" fill="#CC2360"/><circle cx="540" cy="35" r="22" fill="#2270DD"/></svg>'}
var CAT={cocina:"Cocina",carpinteria:"Carpintería",huerto:"Huerto",serigrafia:"Serigrafía"};
var ST=["Solicitado","Confirmado","Listo para recoger"];
var S={user:null,favs:[],res:[]},F={q:"",c:"todos"};
try{var raw=localStorage.getItem("hormiguero");if(raw)S=JSON.parse(raw)}catch(e){}
function save(){try{localStorage.setItem("hormiguero",JSON.stringify(S))}catch(e){}}
var NAV=[["inicio","Inicio","🏠"],["productos","Productos","🛍️"],["apartado","Apartado","🔖"],["proceso","Conoce el proceso",""],["areas","Nuestras áreas",""],["sobre","Sobre Hormiguero",""],["contacto","Contacto",""],["perfil","Perfil","👤"]];
function chrome(cur){
 var g=cur.indexOf("p-")==0?"productos":cur.indexOf("a-")==0?"areas":cur;
 document.getElementById("nav").innerHTML=NAV.map(function(n){return '<a href="#'+n[0]+'" class="'+(g==n[0]?"on":"")+'" onclick="document.getElementById(\'nav\').classList.remove(\'open\')">'+n[1]+"</a>"}).join("");
 document.getElementById("tabbar").innerHTML=[NAV[0],NAV[1],NAV[2],NAV[7]].map(function(n){return '<a href="#'+n[0]+'" class="'+(g==n[0]?"on":"")+'"><span>'+n[2]+"</span>"+n[1]+"</a>"}).join("");
}
function cardP(p){
 var f=S.favs.indexOf(p.id)>-1;
 return '<a class="prod" href="#p-'+p.id+'"><div class="ph">'+im(p.img)+'</div><div class="in"><span class="tag">'+CAT[p.a]+'</span><h3 style="margin-top:8px">'+p.n+'</h3><p class="price">$'+p.p.toFixed(2)+'</p></div><button class="fav" aria-label="Favorito" onclick="event.preventDefault();event.stopPropagation();fav('+p.id+')">'+(f?"♥":"♡")+"</button></a>"
}
function fav(id){var i=S.favs.indexOf(id);if(i>-1)S.favs.splice(i,1);else S.favs.push(id);save();toast(i>-1?"Quitado de favoritos":"Agregado a favoritos");route()}
var V={};
V.inicio=function(){
 var sg=[["productos","Productos","exhibicion","#FFB60F","#83162B"],["areas","Talleres","reposteria","#2270DD","#fff"],["proceso","El proceso","carton","#CC2360","#fff"],["sobre","MSI","comunidad","#8E8B17","#fff"]];
 var f=P.filter(function(p){return [1,5,7,4].indexOf(p.id)>-1});
 return '<div class="hero"><div class="card"><div class="brand">'+LOGO+'</div><h1>Hecho aquí,<br>para aquí.</h1><p style="font-size:18px">Hormiguero es la tienda de la Comunidad de Adolescentes, un espacio donde las ideas se transforman en productos únicos, elaborados por los propios estudiantes.</p><p class="row"><a class="btn" href="#sobre">Conoce Hormiguero</a><a class="btn mus" href="#productos">Ver productos</a></p></div><div class="photo tall">'+im("exhibicion")+'</div></div>'+'<h2>Explora</h2><div class="grid g4">'+sg.map(function(s){return '<a class="sign" href="#'+s[0]+'" style="--c:'+s[3]+";--t:"+s[4]+'"><div class="pic">'+im(s[2])+"</div><b>"+s[1]+"</b></a>"}).join("")+'</div><h2>Productos destacados</h2><div class="grid g4">'+f.map(cardP).join("")+'</div><div class="card pink row" style="margin-top:34px;justify-content:space-between"><div style="flex:1;min-width:240px"><h3>Aparta y recoge en la tienda</h3><p>Elige un producto, envía tu solicitud y recógelo en el Colegio cuando recibas el código de confirmación.</p><a class="btn mus" href="#apartado">¿Cómo funciona?</a></div><img class="banner-ant" src="images/hormiga-carpinteria.svg" alt="Hormiga carpintera de Hormiguero"></div>'
};
V.productos=function(){
 var l=P.filter(function(p){return (F.c=="todos"||p.a==F.c)&&p.n.toLowerCase().indexOf(F.q.toLowerCase())>-1});
 var ch=[["todos","Todos"],["cocina","Cocina"],["carpinteria","Carpintería"],["huerto","Huerto"],["serigrafia","Serigrafía"]];
 return '<p class="eyebrow">HECHO EN COMUNIDAD</p><h1>Nuestros productos</h1><p>Creaciones de los talleres de la Comunidad.</p><input type="search" id="q" placeholder="Buscar productos" value="'+esc(F.q)+'" oninput="F.q=this.value;list()" style="max-width:520px"><div class="chips">'+ch.map(function(c){return '<button class="chip '+(F.c==c[0]?"on":"")+'" onclick="F.c=\''+c[0]+'\';route()">'+c[1]+"</button>"}).join("")+'</div><div class="grid g4" id="lst">'+lst(l)+"</div>"
};
function lst(l){return l.length?l.map(cardP).join(""):'<p class="mut">No hay productos con esa búsqueda. Prueba con otra palabra o elige otra categoría.</p>'}
function list(){var l=P.filter(function(p){return (F.c=="todos"||p.a==F.c)&&p.n.toLowerCase().indexOf(F.q.toLowerCase())>-1});document.getElementById("lst").innerHTML=lst(l)}
function pic(el,k){document.getElementById("mph").innerHTML=im(k);[].forEach.call(el.parentNode.children,function(x){x.classList.remove("on")});el.classList.add("on")}
function prod(id){
 var p=P.filter(function(x){return x.id==id})[0];if(!p)return V.productos();
 var f=S.favs.indexOf(p.id)>-1,ya=S.res.some(function(r){return r.pid==p.id&&r.s<3});
 var th=p.g.length>1?'<div class="thumbs">'+p.g.map(function(k,i){return '<img src="'+IMG[k]+'" alt="Foto '+(i+1)+'" class="'+(i?"":"on")+'" onclick="pic(this,\''+k+'\')">'}).join("")+"</div>":"";
 return '<a class="back" href="#productos">← Volver al catálogo</a><div class="ficha"><div><div class="ph" id="mph">'+im(p.g[0])+"</div>"+th+'</div><div><span class="tag">'+CAT[p.a]+"</span><h1 style=\"margin-top:10px\">"+p.n+'</h1><p class="price" style="font-size:28px">'+money(p.p)+'</p><p>'+p.d+'</p><div class="card pink" style="padding:16px 20px"><b style="color:var(--brand)">Disponibilidad</b><br>'+p.s+' piezas disponibles en tienda · dato de ejemplo</div><div class="sec"><div><b style="color:var(--brand)">Materiales</b><p class="mut">'+p.m+'</p></div><div><b style="color:var(--brand)">Proceso de elaboración</b><p class="mut">'+p.pr+'</p></div></div><h3 style="margin-top:22px">¿Te gustaría apartarlo?</h3><p>Envía tu solicitud y recógelo en la tienda cuando recibas la confirmación.</p><div class="row"><button class="btn" onclick="apartar('+p.id+')">'+(ya?"Ya lo apartaste":"Apartar producto")+'</button><button class="btn ghost" onclick="fav('+p.id+')">'+(f?"♥ En favoritos":"♡ Guardar en favoritos")+"</button></div></div></div>"
};
function apartar(id){
 if(!S.user){toast("Inicia sesión para apartar");go("perfil");return}
 if(S.res.some(function(r){return r.pid==id&&r.s<3})){toast("Ya tienes este producto apartado");go("apartado");return}
 S.res.push({pid:id,s:0,code:"HOR-"+Math.random().toString(36).slice(2,6).toUpperCase(),t:Date.now()});save();toast("Solicitud enviada");go("apartado")
}
function adv(i){var r=S.res[i];if(r&&r.s<2){r.s++;save();route()}}
function cancel(i){S.res.splice(i,1);save();toast("Apartado cancelado");route()}
function mis(){
 if(!S.user)return '<div class="card pink"><p>Inicia sesión para ver tus apartados.</p><a class="btn" href="#perfil">Iniciar sesión / Registrarse</a></div>';
 if(!S.res.length)return '<div class="card"><p>Aún no tienes apartados. Elige un producto del catálogo y pulsa “Apartar producto”.</p><a class="btn mus" href="#productos">Ver productos</a></div>';
 return '<div class="grid g2">'+S.res.map(function(r,i){var p=P.filter(function(x){return x.id==r.pid})[0];
  return '<div class="card"><div class="row"><span style="font-size:44px">'+p.e+'</span><div><h3>'+p.n+'</h3><span class="mut">'+money(p.p)+"</span></div></div><b style=\"color:var(--brand)\">Estado: "+ST[r.s]+'</b><div class="status">'+[0,1,2].map(function(k){return '<i class="'+(k<=r.s?"on":"")+'"></i>'}).join("")+"</div>"+(r.s>=1?'<p>Código de recogida<br><span class="code">'+r.code+"</span></p><p class=\"mut\">Recógelo dentro de 3 días hábiles tras la confirmación.</p>":'<p class="mut">Esperando confirmación de la tienda.</p>')+'<div class="row">'+(r.s<2?'<button class="btn sm mus" onclick="adv('+i+')">Simular avance (demo)</button>':"")+'<button class="btn sm ghost" onclick="cancel('+i+')">Cancelar</button></div></div>'}).join("")+"</div>"
}
V.apartado=function(){
 var st=[["Elige y aparta","Abre la ficha de un producto y pulsa “Apartar producto”. Necesitas tu cuenta."],["Espera la confirmación","La tienda revisa la disponibilidad y te confirma tu solicitud."],["Recibe tu código","Al confirmarse, verás un código de recogida en Mis apartados."],["Recoge en la tienda","Presenta tu código en la tienda del Colegio dentro del tiempo establecido."]];
 return '<p class="eyebrow">APARTADO</p><h1>Apartados</h1><h2>¿Cómo funciona?</h2><div class="grid g2">'+st.map(function(s,i){return '<div class="card step"><span>'+(i+1)+"</span><div><h3>"+s[0]+'</h3><p class="mut">'+s[1]+"</p></div></div>"}).join("")+'</div><h2>Mis apartados</h2>'+mis()+'<h2>Reglas y tiempos de recogida</h2><div class="card pink"><p>• Tienes 3 días hábiles para recoger tu producto desde la confirmación.</p><p>• Si pasa ese tiempo, el apartado se libera para otra persona.</p><p>• Puedes cancelar tu apartado en cualquier momento desde esta página.</p><p class="mut">Los tiempos son de ejemplo y se ajustan con la tienda.</p></div>'
};
V.proceso=function(){
 var et=[["Idea","Los estudiantes proponen y diseñan el producto.","tecno"],["Materiales","Se eligen y preparan los materiales.","carton"],["Elaboración","Se produce en el taller, con acompañamiento.","nino"],["Revisión","Se revisa la calidad pieza por pieza.","comunidad"],["Tienda","El producto llega a Hormiguero, listo para apartar.","exhibicion"]];
 return '<p class="eyebrow">HECHO EN COMUNIDAD</p><h1>Conoce el proceso</h1><h2>Del taller al producto</h2><p style="max-width:62ch">Cada producto nace de una idea y pasa por las manos de varios estudiantes antes de llegar a la tienda.</p><h2>Etapas del proceso</h2><div class="grid g2">'+et.map(function(s,i){return '<div class="card" style="padding:0;overflow:hidden">'+ph(s[2],"border-radius:0;aspect-ratio:16/9")+'<div class="step" style="padding:18px 22px"><span>'+(i+1)+"</span><div><h3>"+s[0]+'</h3><p class="mut">'+s[1]+"</p></div></div></div>"}).join("")+'</div><h2>Materiales utilizados</h2><div class="card"><p>Madera de pino, ingredientes frescos y locales, tintas para serigrafía y materiales reciclados cuando es posible.</p></div><h2>Galería</h2><div class="gal">'+["carton","tecno","nino","reposteria","suelo","comunidad"].map(function(k){return ph(k)}).join("")+"</div>"
};
V.areas=function(){
 return '<p class="eyebrow">APRENDER HACIENDO</p><h1>Nuestras áreas</h1><div class="grid g2" style="margin-top:20px">'+A.map(function(a){return '<a class="card area" href="#a-'+a.id+'" style="display:block;padding:0;overflow:hidden">'+ph(a.img,"border-radius:0;aspect-ratio:16/9")+'<div class="row" style="padding:16px 22px;flex-wrap:nowrap"><div><h3>'+a.n+'</h3><p class="mut" style="font-weight:700;margin:2px 0">'+a.t+'</p><span class="lnk">Conocer más →</span></div></div></a>'}).join("")+"</div>"
};
function area(id){
 var a=A.filter(function(x){return x.id==id})[0];if(!a)return V.areas();
 var l=P.filter(function(p){return p.a==a.id});
 return '<a class="back" href="#areas">← Nuestras áreas</a><div class="hero" style="margin-top:14px"><div class="card" style="border-left:10px solid '+a.c+'"><div class="row" style="flex-wrap:nowrap"><div><h1>'+a.n+'</h1><p style="font-weight:700">'+a.t+'</p></div></div><p style="max-width:62ch">'+a.d+'</p></div>'+ph(a.img,"min-height:260px")+'</div><h2>Productos de '+a.n+'</h2><div class="grid g4">'+(l.length?l.map(cardP).join(""):'<p class="mut">Pronto habrá productos de esta área.</p>')+"</div>"
};
V.sobre=function(){
 var b=[["¿Qué es Hormiguero?","La tienda de la Comunidad de Adolescentes del Colegio Montessori San Isidro. Compartimos creaciones hechas en talleres, donde aprender y colaborar van de la mano."],["Nuestra comunidad","Estudiantes, guías y familias que trabajan juntos para crear, vender y mejorar cada producto."],["Propósito e impacto","Aprender haciendo: cada venta apoya los talleres y le da valor real al trabajo de los estudiantes."]];
 return '<p class="eyebrow">HECHO EN COMUNIDAD</p><h1>Sobre Hormiguero</h1><div style="margin-top:18px;aspect-ratio:16/8">'+ph("comunidad","height:100%")+'</div><h2 style="font-size:36px">De nuestras manos, para nuestra comunidad.</h2><div class="grid g2">'+b.map(function(x){return '<div class="card"><h3>'+x[0]+'</h3><p class="mut">'+x[1]+"</p></div>"}).join("")+'</div>'+'<h2>Galería</h2><div class="gal">'+["salon","aula1","aula2","exhibicion","reposteria","suelo"].map(function(k){return ph(k)}).join("")+'</div><p style="margin-top:24px"><a class="btn mus" href="#areas">Conoce nuestras áreas →</a></p>'
};
V.contacto=function(){
 var c=[["📍","Ubicación de la tienda","Colegio Montessori San Isidro. Agrega aquí la dirección y el mapa."],["🕒","Horarios","Lunes a viernes, horario por definir."],["✉️","Formas de contacto","Correo y teléfono por definir."],["🔗","Redes sociales","Instagram y Facebook por definir."]];
 return '<p class="eyebrow">VISÍTANOS</p><h1>Contacto y ubicación</h1><div style="margin:18px 0;aspect-ratio:16/7">'+ph("aula2","height:100%")+'</div><div class="grid g2">'+c.map(function(x){return '<div class="card step"><span style="background:var(--mus);font-size:20px">'+x[0]+'</span><div><h3>'+x[1]+'</h3><p class="mut">'+x[2]+"</p></div></div>"}).join("")+'</div><div style="margin:30px auto 0;max-width:300px">'+LOGO+"</div>"
};
var MODE="in";
V.perfil=function(){
 if(!S.user){
  return '<p class="eyebrow">TU ESPACIO</p><h1>Perfil</h1><div class="card" style="margin-top:18px;max-width:560px"><h3>¡Hola, visitante!</h3><p class="mut">'+(MODE=="in"?"Inicia sesión para consultar tus apartados y favoritos.":"Crea tu cuenta para apartar productos y guardar favoritos.")+'</p><div class="stack">'+(MODE=="up"?'<input type="text" id="nm" placeholder="Tu nombre" autocomplete="name">':"")+'<input type="email" id="em" placeholder="Correo electrónico" autocomplete="email"><button class="btn" onclick="login()">'+(MODE=="in"?"Iniciar sesión":"Crear cuenta")+'</button><button class="btn ghost" onclick="MODE=MODE==\'in\'?\'up\':\'in\';route()">'+(MODE=="in"?"Registrarse":"Ya tengo cuenta")+"</button></div></div>"
 }
 return '<p class="eyebrow">TU ESPACIO</p><h1>Perfil</h1><div class="card" style="margin-top:18px"><h3>¡Hola, '+esc(S.user.n)+'!</h3><p class="mut">'+esc(S.user.e)+'</p></div><div class="tabs"><a class="tile" href="#apartado" style="background:var(--mus);color:#83162B;text-decoration:none">♡ Mis apartados<small>'+S.res.length+' en total</small></a><a class="tile" href="#favoritos" style="background:var(--blue);color:#fff;text-decoration:none">☆ Favoritos<small>'+S.favs.length+' guardados</small></a></div><div class="card pink"><h3>Ayuda y configuración</h3><p>Consulta información de tu cuenta, preferencias y medios de contacto.</p><div class="row"><button class="btn sm" onclick="logout()">Cerrar sesión</button></div></div>'
};
V.favoritos=function(){
 var l=P.filter(function(p){return S.favs.indexOf(p.id)>-1});
 return '<a class="back" href="#perfil">← Perfil</a><h1 style="margin-top:10px">Favoritos</h1><div class="grid g4" style="margin-top:18px">'+(l.length?l.map(cardP).join(""):'<p class="mut">Aún no tienes favoritos. Toca ♡ en cualquier producto para guardarlo.</p>')+"</div>"
};
function login(){
 var e=document.getElementById("em").value.trim(),n=MODE=="up"?document.getElementById("nm").value.trim():"";
 if(e.indexOf("@")<1){toast("Escribe un correo válido");return}
 if(MODE=="up"&&!n){toast("Escribe tu nombre");return}
 S.user={n:n||e.split("@")[0],e:e};save();toast("Sesión iniciada");route()
}
function logout(){S.user=null;save();toast("Sesión cerrada");route()}
function tema(){var r=document.documentElement,d=r.getAttribute("data-theme")=="dark"||(r.getAttribute("data-theme")!="light"&&matchMedia("(prefers-color-scheme:dark)").matches);r.setAttribute("data-theme",d?"light":"dark")}
function route(){
 var h=(location.hash||"#inicio").slice(1),m=document.getElementById("app");
 chrome(h);
 if(h.indexOf("p-")==0)m.innerHTML=prod(h.slice(2));
 else if(h.indexOf("a-")==0)m.innerHTML=area(h.slice(2));
 else m.innerHTML=(V[h]||V.inicio)();
}
addEventListener("hashchange",function(){route();scrollTo(0,0)});
route();
