import express from "express";
import Puntos from "./Puntos.js";
import db , { testConnection, createTables } from "./db.js";
import puntosRoutes from "./PuntosRoutes.js";
import { connect as connectRabbitMQ, closeConnection } from "./rabbitmq.js";
import { setupConsumer } from "./PuntosConsumer.js";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Api Puntos Fusion");
});

app.use("/puntos", puntosRoutes);

// Inicializar servicios
async function inicializarServicios() {
  try {
    console.log("🚀 Iniciando Microservicio de Puntos de Lealtad...\n");
    
    // 1. Probar conexión a BD
    console.log("1️⃣ Verificando conexión a base de datos...");
    await testConnection();
    
    // 2. Conectar a RabbitMQ
    console.log("\n2️⃣ Conectando a RabbitMQ...");
    await connectRabbitMQ();
    
    // 3. Configurar el consumidor
    console.log("\n3️⃣ Configurando consumidor...");
    await setupConsumer();
    
    console.log("\n✅ Todos los servicios inicializados correctamente\n");
    
    // 4. Levantar servidor HTTP
    app.listen(3002, () => {
      console.log("🌐 API escuchando en http://localhost:3002");
      console.log("📊 Endpoints disponibles:");
      console.log("   - GET  / (info del servicio)");
      console.log("   - POST /puntos (crear puntos manualmente)");
      console.log("   - GET  /puntos/:dni (consultar puntos)");
      console.log("─────────────────────────────────────\n");
    });
    
  } catch (error) {
    console.error("❌ Error inicializando servicios:", error);
    process.exit(1);
  }
}

// Manejar cierre graceful
process.on("SIGINT", async () => {
  console.log("\n🛑 Cerrando aplicación...");
  await closeConnection();
  process.exit(0);
});

process.on("SIGTERM", async () => {
  console.log("\n🛑 Cerrando aplicación...");
  await closeConnection();
  process.exit(0);
});

// Iniciar todo
inicializarServicios();