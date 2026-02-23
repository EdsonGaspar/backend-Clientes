const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "BANCO",
  //port:3306
});

connection.connect((err) => {
  if (err) {
    console.log("Erro ao conectar no MYSQL:", err);
    return;
  }
  console.log("Conectado com sucesso.");
});

module.exports = connection;
