const filmeModel = require("../models/filmeModel");

async function listar(req, res, next) {
  try {
    const filmes = await filmeModel.listarTodos();
    return res.status(200).json({
      quantidade: filmes.length,
      dados: filmes
    });
  } catch (erro) {
    return next(erro);
  }
}

async function buscarPorId(req, res, next) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        erro: "Parâmetro inválido. Informe um ID inteiro positivo."
      });
    }

    const filme = await filmeModel.buscarPorId(id);

    if (!filme) {
      return res.status(404).json({
        erro: "Filme não encontrado."
      });
    }

    return res.status(200).json({ dados: filme });
  } catch (erro) {
    return next(erro);
  }
}

async function filtrar(req, res, next) {
  try {
    const nome = String(req.query.nome || "").trim();

    if (!nome) {
      return res.status(400).json({
        erro: "Informe o parâmetro de consulta nome."
      });
    }

    const filmes = await filmeModel.filtrarPorTexto(nome);

    return res.status(200).json({
      quantidade: filmes.length,
      dados: filmes
    });
  } catch (erro) {
    return next(erro);
  }
}

module.exports = { listar, buscarPorId, filtrar };
