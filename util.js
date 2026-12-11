// Utilidades compartidas de Hormiguero
var IMG={
 "salon": "images/salon.jpg",
 "suelo": "images/suelo.jpg",
 "carton": "images/carton.jpg",
 "tecno": "images/tecno.jpg",
 "comunidad": "images/comunidad.jpg",
 "reposteria": "images/reposteria.jpg",
 "exhibicion": "images/exhibicion.jpg",
 "aula1": "images/aula1.jpg",
 "huevo": "images/huevo.jpg",
 "stickers": "images/stickers.jpg",
 "galleta": "images/galleta.jpg",
 "velvet": "images/velvet.jpg",
 "perchero2": "images/perchero2.jpg",
 "estantes": "images/estantes.jpg",
 "charola": "images/charola.jpg",
 "perchero1": "images/perchero1.jpg",
 "aula2": "images/aula2.jpg",
 "nino": "images/nino.jpg"
};
var LOGO='<img class="biglogo" src="images/logo.svg" alt="Hormiguero, Colegio Montessori San Isidro">';
function esc(t){var d=document.createElement("div");d.textContent=t;return d.innerHTML}
function money(n){return "$"+n.toFixed(2)+" MXN"}
function toast(t){var x=document.getElementById("toast");x.textContent=t;x.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(function(){x.classList.remove("on")},2600)}
function go(h){location.hash=h}
