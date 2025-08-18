import fs from "node:fs";
/**
 * EJERCICIO 6:
 * Crear tu propio `dotenv` en el archivo `dotenv.js`
 * - La utilidad debe devolver un método `config` que lee el archivo `.env` y añade las variables de entorno que haya en el archivo al objeto `process.env`
 * - Por ejemplo si tu archivo `.env` contiene:
 *      PORT=8080
 *      TOKEN=asdasdad
 *   Las variables deberían poder accederse por medio del `process.env` una vez llamado al metodo `dotenv.config()`
 * - También se le puede pasar el path del archivo `.env` como parámetro.
 * - Solamente se debe usar `fs` para leer el archivo
 * - Si el archivo no existe, no debe dar error, simplemente no debe hacer nada
 * - Si el archivo existe pero no tiene ninguna variable, no debe hacer nada
 * - Sólo debe soportar el archivo `.env` o el que se le pase por parámetro (no hace falta que soporte .env.local o .env.development)
 * - Dado a que las variables SIEMPRE son strings, cuando se lo lea con `fs`, debe guardarse en el process.env como string, no como número.
 * - `process.env` es un objeto, por lo tanto es mutable y se le pueden agregar cuantas variables quieras.
 */

const config = ({ path = ".env" } = {}) => {
  try {
    const env = fs.readFileSync(path, "utf8");
    const lines = env.split("\n");
    lines.forEach((line) => {
      let [key, ...value] = line.split("=");
      let joinedValue = value.join("=");
      const hasQuotes =
        (joinedValue.startsWith('"') && joinedValue.endsWith('"')) ||
        (joinedValue.startsWith("'") && joinedValue.endsWith("'"));

      const valueToStore = hasQuotes ? joinedValue.slice(1, -1) : joinedValue;
      process.env[key] = `${valueToStore.trim()}`;
    });
  } catch (error) {
    console.error(error);
  }
};

const dotenv = {
  config,
};
export default dotenv;
