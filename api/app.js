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


// crear cliente postgress
app.post("/api/crearclienteposgress", async (req, res) => {
  const { nombre, apellidos, telefono, direccion, correo } = req.body;

  const code_user = 'codigo' + Math.floor(Math.random() * 1000);
  try {
    const sql = "INSERT INTO clientes (nombre, apellidos, telefono,direccion, correo, code_user) VALUES ($1, $2, $3, $4,$5,$6)";
    const result = await pool.query(sql, [nombre, apellidos, telefono, direccion, correo, code_user]);
    console.log("cliente creado",result.rows);
    
    res.json({ success: true, mensaje: "cliente creado correctamente"});

  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});


app.delete("/api/deleteclipostgress/:code_user",async (req, res)=>{
  const id_eliminar = req.params.code_user;
  console.log(id_eliminar);
  
})



module.exports = app;