// index.js
import express from "express";
import startConsumer from "./DeliveryConsumer.js";
import dotenv from "dotenv";
import sequelize from "./db.js";
import deliveryRoutes from "./DeliveryRoutes.js";

dotenv.config();

const app = express();
app.use(express.json());

app.use("/paquetes", deliveryRoutes);

app.get("/", (req, res) => res.send("delivery-service up"));

const PORT = process.env.PORT || 3004;

app.listen(PORT, async () => {
  console.log(`delivery-service escuchando en http://localhost:${PORT}`);

  try {
    // 1️⃣ Conectarse a la base de datos
    await sequelize.authenticate();
    console.log("[delivery-service] Conexión a BD exitosa ✅");

    // 2️⃣ Sincronizar modelos (esto crea la tabla si no existe)
    await sequelize.sync({ alter: true });
    console.log("[delivery-service] Tablas sincronizadas con éxito 🗄️");

    // 3️⃣ Iniciar el consumidor
    await startConsumer();
  } catch (error) {
    console.error("[delivery-service] Error al iniciar:", error);
  }
});
