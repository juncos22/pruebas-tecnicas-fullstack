import net from "node:net";

// 1.- No funciona como se espera
// 2.- Hay que arreglar algo
// 3.- Hint: Falta el `callback` para que muestre la info o el error
export const ping = (ip, cb) => {
  const startTime = process.hrtime();

  const client = net.connect({ port: 80, host: ip }, () => {
    client.end();
    cb(null, { time: process.hrtime(startTime), ip });
  });
  client.on("error", (err) => {
    client.end();
    cb(err);
  });
};

ping("github.com", (err, info) => {
  if (err) console.error(err);
  console.log(info);
});
