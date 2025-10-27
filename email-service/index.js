// email-service/index.js
import express from "express";
import dotenv from "dotenv";
dotenv.config();
import startEmailConsumer from "./emailConsumer.js";

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3005;
app.get("/", (req, res) => res.send("email-service up"));

app.listen(PORT, async () => {
  console.log(`email-service escuchando en http://localhost:${PORT}`);
  await startEmailConsumer();
});
