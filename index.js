// Importando o framework Express
const express = require("express");
const app = express();

// Definindo a porta do servidor
const PORT = 3000;

// Criando uma rota GET na raiz
app.get("/", (req, res) => {
  res.send("Realizei de forma completa atividade solicitada... Gabriel Martins Vasconcelos");
});

// Iniciando o servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
