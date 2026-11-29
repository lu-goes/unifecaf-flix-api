const express = require("express");
const cors = require("cors");
const filmeRoutes = require("./routes/filmeRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    mensagem: "API UniFECAF Flix está funcionando.",
    versao: "v1"
  });
});

app.use("/v1/controle-filmes", filmeRoutes);

// Rota não encontrada.
app.use((req, res) => {
  res.status(404).json({ erro: "Rota não encontrada." });
});

// Tratamento centralizado de erros.
app.use((erro, req, res, next) => {
  console.error(erro);
  return res.status(500).json({
    erro: "Erro interno do servidor."
  });
});

module.exports = app;
