const express = require("express");
const router = express.Router();
const db = require("../db"); //Utilizacao do banco de dados

//Criando rota para inserir cliente
router.post("/", (req, res) => {
  const { nome, email, telefone, endereco } = req.body;

  //Chamada do procedimento armazenado
  db.query(
    "CALL inserirCliente(?,?,?,?)",
    [nome, email, telefone, endereco],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Cliente inserido com sucesso!" });
    },
  );
});

//Consultar clientes
router.get("/", (req, res) => {
  const nome = req.query.nome || "";

  db.query("CALL consulteCliente(?)", [nome], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results[0]);
  });
});

//Rota actualizar cliente
router.put("/:id", (req, res) => {
  const { nome, email, telefone, endereco } = req.body;
  const { id } = req.params;

  db.query(
    "CALL actualizarCliente(?,?,?,?,?)",
    [id, nome, email, telefone, endereco],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Cliente actualizado com sucesso!" });
    },
  );
});

router.delete("/:id", (req, res) => {
  db.query("CALL deletarCliente(?)", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Cliente deletado com sucesso!" });
  });
});

module.exports = router;
