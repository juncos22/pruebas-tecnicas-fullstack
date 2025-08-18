import fsp from "node:fs/promises";

/**
 * EJERCICIO 4:
 * ¿Como mejorarías el siguiente código y por qué?
 */
export async function leerArchivos() {
  const [archivo1, archivo2, archivo3] = await Promise.allSettled([
    fsp.readFile("archivo1.txt", "utf8"),
    fsp.readFile("archivo2.txt", "utf8"),
    fsp.readFile("archivo3.txt", "utf8"),
  ]);

  return `${archivo1.value} ${archivo2.value} ${archivo3.value}`;
}
