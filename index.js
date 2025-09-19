const express = require("express");
const app = express();
const port = 5000;

app.use(express.json());


const userRoutes = require("./routes/routerUsers.js");
app.use("/users", userRoutes);

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
