const prisma = require("../config/prisma");

async function listarTodos() {
  return prisma.filme.findMany({
    orderBy: { id: "asc" }
  });
}

async function buscarPorId(id) {
  return prisma.filme.findUnique({
    where: { id: Number(id) }
  });
}

async function filtrarPorTexto(termo) {
  return prisma.filme.findMany({
    where: {
      OR: [
        { nome: { contains: termo } },
        { sinopse: { contains: termo } }
      ]
    },
    orderBy: { id: "asc" }
  });
}

module.exports = {
  listarTodos,
  buscarPorId,
  filtrarPorTexto
};
