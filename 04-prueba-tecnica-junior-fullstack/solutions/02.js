// EJERCICIO 2
// 1.- Cambiar el callback por una Promise
export function obtenerDatosPromise(objEntrada) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(objEntrada);
    }, 2000);
  });
}
