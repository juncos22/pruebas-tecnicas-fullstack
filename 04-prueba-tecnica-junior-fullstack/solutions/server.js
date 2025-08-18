/**
 * EJERCICIO 7:
 * Crear una API REST utilizando Express que permita a los usuarios crear, leer, modificar y eliminar elementos de una lista
 * - La lista tendrá objetos con la siguiente forma:
 * {
 *   id: 1,
 *   content: "Item 1"
 * }
 */

import express from "express";
const server = express();

export const mockData = [{ id: 1, content: "Item 1" }];

server.use(
  express.json({
    limit: "1mb",
  })
);

server.get(`/items`, (req, res) => {
  return res.status(200).json(mockData);
});
server.get(`/items/:id`, (req, res) => {
  const { id } = req.params;
  let item = mockData.find((item) => item.id === parseInt(id));
  if (!item) {
    return res.status(400).send("Item not found");
  }
  return res.status(200).json(item);
});
server.post(`/items`, (req, res) => {
  const { content } = req.body;
  let lastItemId = mockData.length;
  mockData.push({
    content,
    id: ++lastItemId,
  });
  return res.status(201).send("ok");
});
server.put(`/items/:id`, (req, res) => {
  const { id } = req.params;
  const { content } = req.body;
  let item = mockData.find((item) => item.id === parseInt(id));
  if (!item) {
    return res.status(400).send("Item not found");
  }
  item.content = content;
  return res.status(200).send("ok");
});
server.delete(`/items/:id`, (req, res) => {
  const { id } = req.params;
  const itemIndex = mockData.findIndex((item) => item.id === parseInt(id));
  mockData.splice(itemIndex, 1);
  return res.status(301).send("ok");
});

server.listen(3000, () => {
  console.log("Servidor iniciado en el puerto 3000...");
});
