// ===============================
// 300 BIOQUÍMICOS DIJERON
// ===============================

const rondas = [

{
pregunta:"Menciona algo que una célula necesita para vivir.",

respuestas:[
["Agua",30],
["Glucosa",25],
["Oxígeno",20],
["Vitaminas",10],
["Minerales",8],
["Proteínas",7]
]
},

{
pregunta:"Menciona una etapa de la alimentación celular.",

respuestas:[
["Ingestión",25],
["Digestión",20],
["Absorción",18],
["Asimilación",15],
["Excreción",12]
]
},

{
pregunta:"¿Qué nutrientes necesitan las células?",

respuestas:[
["Carbohidratos",30],
["Proteínas",25],
["Lípidos",18],
["Agua",12],
["Vitaminas",8],
["Minerales",7]
]
}

];

let rondaActual = 0;
let puntos = 0;
let errores = 0;

function iniciarJuego(){

document.getElementById("inicio").classList.add("oculto");
document.getElementById("juego").classList.remove("oculto");

cargarRonda();

}

function cargarRonda(){

const ronda = rondas[rondaActual];

document.getElementById("pregunta").innerHTML=ronda.pregunta;

for(let i=0;i<6;i++){

let texto=document.getElementById("texto"+i);
let valor=document.getElementById("valor"+i);

texto.classList.remove("visible");
valor.classList.remove("visible");

texto.innerHTML="";
valor.innerHTML="";

}

for(let i=0;i<ronda.respuestas.length;i++){

document.getElementById("texto"+i).innerHTML=ronda.respuestas[i][0];

document.getElementById("valor"+i).innerHTML=ronda.respuestas[i][1];

}

errores=0;

for(let i=1;i<=3;i++){

document.getElementById("x"+i).style.opacity=".25";

}

}

function mostrarRespuesta(numero){

const ronda=rondas[rondaActual];

if(numero>=ronda.respuestas.length){

return;

}

let texto=document.getElementById("texto"+numero);

let valor=document.getElementById("valor"+numero);

if(texto.classList.contains("visible")){

return;

}

texto.classList.add("visible");
valor.classList.add("visible");

texto.parentElement.classList.add("mostrar");

setTimeout(()=>{

texto.parentElement.classList.remove("mostrar");

},500);

puntos+=ronda.respuestas[numero][1];

document.getElementById("puntos").innerHTML=puntos;

}

function error(){

errores++;

if(errores<=3){

document.getElementById("x"+errores).style.opacity="1";

}

}

function siguienteRonda(){

rondaActual++;

if(rondaActual>=rondas.length){

terminarJuego();
return;

}

cargarRonda();

}

function terminarJuego(){

document.getElementById("juego").classList.add("oculto");

document.getElementById("final").classList.remove("oculto");

document.getElementById("puntajeFinal").innerHTML=puntos;

}