
/**
 * Funcion inicial
 */
/*for (const evidencia of evidencias) {
  console.log("Revisando:", evidencia);
}*/
/**
 * Solucion del problema
 */
const evidencias = [
  "guante izquierdo",
  "botella rota",
  "huella parcial",
  "nota quemada"];

let indice = 0; // El detective lleva un registro manual del índice

for (const evidencia of evidencias) {
  console.log(`Evidencia encontrada en posición ${indice}: ${evidencia}`);
  indice++; // El detective avanza al siguiente punto del callejón
}

