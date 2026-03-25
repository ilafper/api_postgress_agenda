# PostgreSQL con Node.js – Guía completa

## 1 Descargas necesarias

### PostgreSQL

- Descarga el driver (servidor) de PostgreSQL:  
  [https://www.enterprisedb.com/downloads/postgres-postgresql-downloads](https://www.enterprisedb.com/downloads/postgres-postgresql-downloads)  

### pgAdmin 4

- Interfaz visual similar a MySQL Workbench:  
  [https://www.postgresql.org/ftp/pgadmin/pgadmin4/v9.13/windows/](https://www.postgresql.org/ftp/pgadmin/pgadmin4/v9.13/windows/)

---

## 2️ Instalación de librería Node.js

En tu proyecto Node.js:

```bash
npm install pg express
```
## Archivo de conexion:
```bash
const { Pool } = require('pg');

const pool = new Pool({
  host: "localhost",
  user: "postgres",
  password: "admin123",
  database: "postgres",
  port: 5432,
});

module.exports = pool;
```
Archivo db.js para la conexion con la base de datos en pgAdmin 4 , la contraseña es la que pusimos al instalar el driver de postgress, el puerto es el por defecto que pone al crear nueva conexion.




### Archivo app.js

Archivo donde estaran los endpoints de la api en este de ejemplo tenemos al de mostrar todos los usuarios de la tabla de clientes , la consulta para hacerla es lo mismo que en la de sql.

```bash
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
```
En la respuesta de la api le indicamos que sera resultado.rows , lo del .rows para que solo devuelva el resultrado de la propia consulta por que si se lo quitamos nos dara otra informacion a mallores que no qyeremos.

### Archivo index.js

Archivo que en caos de desplegarlo en local le indicaremos en que puerto lo lanzaremos al levantar la api.


```bash
const app = require('./app');

const port = process.env.PORT || 4000;

app.listen(port, () => {
  /* eslint-disable no-console */
  console.log(`Listening: http://localhost:${port}`);
  /* eslint-enable no-console */
});
```





