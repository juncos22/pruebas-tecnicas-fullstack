import fs from "node:fs";
/**
 * EJERCICIO 3:
 * 1.- Explicar que es lo que hace la función.
 * 2.- Identificar y corregir los errores en el siguiente código (si ves algo innecesario, eliminalo).
 * 3.- Mejorar el código para que siga funcionando con callback y luego hacer lo que consideres para mejorar su legibilidad.
 */
export function procesarArchivo(callback) {
  const handleWrite = (error) => {
    if (error) {
      console.error("Error guardando archivo: " + error.message);
      callback(error);
    }
    console.log("Archivo procesado y guardado exitosamente");
    callback(null);
  };
  const handleRead = (error, contenido) => {
    if (error) {
      console.error("Error leyendo archivo: " + error.message);
      callback(error);
    }
    const textoProcesado = contenido.toUpperCase();
    fs.writeFile("output.txt", textoProcesado, handleWrite);
  };
  fs.readFile("input.txt", "utf8", handleRead);
}

// Version mejorada (con Promesas)
export async function procesarArchivoPromises() {
  //   const handleWrite = (error) => {
  //     if (error) {
  //       console.error("Error guardando archivo: " + error.message);
  //     }
  //     console.log("Archivo procesado y guardado exitosamente");
  //   };
  //   const handleRead = async (error, contenido) => {
  //     if (error) {
  //       console.error("Error leyendo archivo: " + error.message);
  //     }

  //   };

  try {
    const contenido = await fs.promises.readFile("input.txt", "utf8");
    const textoProcesado = contenido.toUpperCase();
    await fs.promises.writeFile("output.txt", textoProcesado);
  } catch (error) {
    console.error("Error procesando archivo: " + error.message);
  }
}
