/* ===================================================
   INVITACIÓN DIGITAL
   script.js
=================================================== */


/* ===================================================
   ELEMENTOS
=================================================== */

const nombre = document.getElementById("nombre");
const subtitulo = document.getElementById("subtitulo");
const fecha = document.getElementById("fecha");

const salon = document.getElementById("salon");
const direccion = document.getElementById("direccion");

const dresscode = document.getElementById("dresscode");

const alias = document.getElementById("alias");

const maps = document.getElementById("maps");

const instagram = document.getElementById("instagram");

const confirmar = document.getElementById("confirmar");

const musica = document.getElementById("musica");

const musicBtn = document.getElementById("musicBtn");


/* ===================================================
   CARGAR CONFIG
=================================================== */

nombre.textContent = CONFIG.nombre;

subtitulo.textContent = CONFIG.subtitulo;

fecha.textContent = new Date(CONFIG.fecha).toLocaleDateString(
    "es-AR",
    {
        day: "numeric",
        month: "long",
        year: "numeric"
    }
);

salon.textContent = CONFIG.salon;

direccion.textContent = CONFIG.direccion;

dresscode.textContent = CONFIG.dresscode;

alias.textContent = CONFIG.alias;

maps.href = CONFIG.maps;

instagram.href = CONFIG.instagram;
instagram.textContent = CONFIG.usuarioInstagram;

confirmar.href = CONFIG.confirmacion;


/* ===================================================
   CUENTA REGRESIVA
=================================================== */

const dias = document.getElementById("dias");
const horas = document.getElementById("horas");
const minutos = document.getElementById("minutos");
const segundos = document.getElementById("segundos");


function actualizarContador(){

    const ahora = new Date().getTime();

    const evento = new Date(CONFIG.fecha).getTime();

    const diferencia = evento - ahora;

    if(diferencia <= 0){

        dias.textContent="00";
        horas.textContent="00";
        minutos.textContent="00";
        segundos.textContent="00";

        return;

    }

    dias.textContent =
    Math.floor(diferencia/(1000*60*60*24));

    horas.textContent =
    Math.floor((diferencia%(1000*60*60*24))/(1000*60*60));

    minutos.textContent =
    Math.floor((diferencia%(1000*60*60))/(1000*60));

    segundos.textContent =
    Math.floor((diferencia%(1000*60))/1000);

}


actualizarContador();

setInterval(actualizarContador,1000);



/* ===================================================
   MUSICA
=================================================== */

let reproduciendo = false;

musicBtn.addEventListener("click", async () => {

    try {

        if (!reproduciendo) {

            await musica.play();

            reproduciendo = true;

            musicBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';

        } else {

            musica.pause();

            reproduciendo = false;

            musicBtn.innerHTML = '<i class="fa-solid fa-music"></i>';

        }

    } catch (error) {

        console.error("Error al reproducir la música:", error);

    }

});
/* ===================================================
   COPIAR ALIAS
=================================================== */

const copiarAlias = document.getElementById("copiarAlias");

copiarAlias.addEventListener("click",()=>{

    navigator.clipboard.writeText(CONFIG.alias);

    mostrarToast("Alias copiado correctamente");

});


/* ===================================================
   TOAST
=================================================== */

const toast = document.createElement("div");

toast.className="toast";

document.body.appendChild(toast);

function mostrarToast(texto){

    toast.textContent=texto;

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

    },2500);

}


/* ===================================================
   BOTON VOLVER ARRIBA
=================================================== */

const topBtn=document.createElement("button");

topBtn.id="topBtn";

topBtn.innerHTML="<i class='fa-solid fa-chevron-up'></i>";

document.body.appendChild(topBtn);


window.addEventListener("scroll",()=>{

    if(window.scrollY>500){

        topBtn.classList.add("show");

    }else{

        topBtn.classList.remove("show");

    }

});


topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


/* ===================================================
   LOADER
=================================================== */

const loader=document.createElement("div");

loader.id="loader";

loader.innerHTML="<div class='loader-circle'></div>";

document.body.prepend(loader);

window.addEventListener("load",()=>{

    setTimeout(()=>{

        loader.style.opacity="0";

        setTimeout(()=>{

            loader.remove();

        },1000);

    },600);

});


/* ===================================================
   MUSICA (AUTORIZACIÓN MÓVILES)
=================================================== */

let desbloqueada=false;

document.addEventListener("click",()=>{

    if(desbloqueada) return;

    musica.play()
    .then(()=>{

        musica.pause();

        musica.currentTime=0;

        desbloqueada=true;

    })
    .catch(()=>{});

},{once:true});


/* ===================================================
   EFECTO APARICIÓN
=================================================== */

const elementos=document.querySelectorAll("section");

const observer=new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("visible");

        }

    });

},{
    threshold:.15
});

elementos.forEach(e=>{

    e.classList.add("fade");

    observer.observe(e);

});


/* ===================================================
   MENSAJE CONSOLA
=================================================== */

console.log(
"%cInvitación Digital cargada correctamente ❤️",
"color:#c8a97e;font-size:16px;font-weight:bold;"
);