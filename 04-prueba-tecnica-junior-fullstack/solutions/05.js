/**
 * EJERCICIO 5:
 * Escribe una función `delay` que devuelva una promesa que se resuelva en `n` milisegundos
 */

export async function delay(milisegundos) {
  return new Promise((resolve) => {
    setTimeout(resolve, milisegundos);
  });
}
