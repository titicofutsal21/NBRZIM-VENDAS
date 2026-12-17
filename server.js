const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("NBRZIM VENDAS funcionando!");
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Servidor NBRZIM iniciado!");
});
