const express = require("express");

//conexion
const pool = require("./db.js");
const app = express();

app.use(express.json()); 


// get todos clientes
app.get("/api/clientespostgress",async (req, res) => {

  try {
    const resultado = await pool.query("select * from clientes");

    res.json({ success: true, lista_clientes: resultado.rows });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});


module.exports = app;