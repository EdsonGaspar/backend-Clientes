const express = require("express");

const cors = require("cors");

const clientesRoutes = require("./routes/cliente");

const PORT = 5000;

const app = express();

app.use(cors());
app.use(express.json());

app.use("/clientes", clientesRoutes);

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
