import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

const Quien = ['Mi padre', 'Un pajarito', 'Mi gato', 'Un vaso asesino', 'Mi jefe', 'Mi coche']
const accion = ['se ha esfumado', 'se ha aliado con Thanos' , 'se ha ido volando', 'se ha resfriado', 'se ha atragantado con su saliva', 'se ha comido un moco'] 
const cuando = ['esta mañana', 'anoche', 'justo antes de comer', 'de madrugada', 'y el futuro es incierto', ', te lo prometo']

function GeneradorDeExcusas() {
  const QuienAleatorio = Quien[Math.floor(Math.random()* Quien.length)]
  const accionAleatorio = accion[Math.floor(Math.random()* accion.length)]
  const cuandoAleatorio = cuando[Math.floor(Math.random()* cuando.length)]

  return `${QuienAleatorio} ${accionAleatorio} ${cuandoAleatorio}. `;

}

let excusa = GeneradorDeExcusas()

document.getElementById("excusa").textContent = excusa;

window.onload = GeneradorDeExcusas;
