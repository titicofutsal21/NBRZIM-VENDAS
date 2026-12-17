
const express = require("express");
const crypto = require("crypto");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("NBRZIM VENDAS funcionando!");
});

app.post("/webhook", (req, res) => {
  const token = req.headers["asaas-access-token"];

  if (
    !token ||
    token !== process.env.ASAAS_WEBHOOK_TOKEN
  ) {
    return res.status(401).send("Não autorizado");
  }

  const evento = req.body.event;

  if (evento === "PAYMENT_CONFIRMED" ||
      evento === "PAYMENT_RECEIVED") {
    console.log("Pagamento confirmado:", req.body.payment?.id);
  }

  res.status(200).send("Recebido");
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Servidor NBRZIM iniciado!");
});
