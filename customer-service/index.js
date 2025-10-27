import express from "express";
import db, { testConnection, createTables } from "./db.js";
import Cliente from "./Cliente.js";
import clienteRoutes from "./ClienteRoutes.js";
import { connect as connectRabbitMQ, closeConnection } from "./rabbitmq.js";
import { setupPublisher } from "./ClientePublisher.js";

const app = express();
app.use(express.json());


app.get("/", (req, res) => {
  res.send("Api funcionando");
});

// Llamadas a funciones de DB
testConnection(); 
//createTables(); // Para crear las tablas de la bd, luego de crearlas, comentar

app.use("/clientes", clienteRoutes);

// Inicializar servicios ANTES de levantar el servidor
async function inicializarServicios() {
  try {
    console.log("🔄 Inicializando servicios...");
    
    // 1. Probar conexión a BD
    await testConnection();
    
    // 2. Conectar a RabbitMQ (esto probará la conexión)
    await connectRabbitMQ();
    console.log("✅ RabbitMQ conectado");
    
    // 3. Configurar el publisher
    await setupPublisher();
    console.log("✅ Publisher configurado");
    
    console.log("✅ Todos los servicios inicializados correctamente");
  } catch (error) {
    console.error("❌ Error inicializando servicios:", error);
    process.exit(1);
  }
}

// IMPORTANTE: Inicializar servicios y LUEGO levantar el servidor
inicializarServicios().then(() => {
  app.listen(3001, () => {
    console.log(`🚀 API escuchando en http://localhost:3001`);
  });
});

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
    