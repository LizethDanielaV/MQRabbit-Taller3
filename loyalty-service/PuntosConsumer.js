import { getChannel } from "./rabbitmq.js";
import PuntosService from "./PuntosService.js";
import dotenv from "dotenv";

dotenv.config();

const EXCHANGE = process.env.CLIENTES_EXCHANGE || "clientes_exchange";
const QUEUE = process.env.PUNTOS_QUEUE || "puntos_lealtad_queue";
const ROUTING_KEY = process.env.CLIENTE_CREADO_ROUTING_KEY || "cliente.creado";
const PUNTOS_BIENVENIDA = parseInt(process.env.PUNTOS_BIENVENIDA) || 100;

async function setupConsumer() {
  try {
    const channel = await getChannel();
    
    // 1. Verificar/crear el exchange
    await channel.assertExchange(EXCHANGE, "topic", { durable: true });
    console.log(` Exchange '${EXCHANGE}' verificado`);
    
    // 2. Crear la cola
    await channel.assertQueue(QUEUE, { durable: true });
    console.log(` Cola '${QUEUE}' creada/verificada`);
    
    // 3. Vincular la cola al exchange
    await channel.bindQueue(QUEUE, EXCHANGE, ROUTING_KEY);
    console.log(`Cola vinculada con routing key: '${ROUTING_KEY}'`);
    
    console.log(`\n👂 Esperando mensajes de nuevos clientes...\n`);
    
    // 4. Consumir mensajes
    channel.consume(QUEUE, async (msg) => {
      if (msg !== null) {
        try {
          // Parsear el mensaje
          const contenido = msg.content.toString();
          const mensaje = JSON.parse(contenido);
          
          console.log("📬 ¡Nuevo cliente recibido!");
          console.log("─────────────────────────────────────");
          console.log("Evento:", mensaje.evento);
          console.log("Timestamp:", mensaje.timestamp);
          console.log("DNI:", mensaje.data.DNI);
          console.log("Nombre:", mensaje.data.nombre);
          
          // Extraer DNI del mensaje
          const { DNI } = mensaje.data;
          
          // Registrar puntos usando tu service
          console.log(`💰 Asignando ${PUNTOS_BIENVENIDA} puntos de bienvenida...`);
          
          const puntos = await PuntosService.registrar(
            null,              // id_puntos (será autoincremental en la BD)
            DNI,               // DNI del cliente
            PUNTOS_BIENVENIDA  // 100 puntos
          );
          
          console.log(`✅ Puntos registrados exitosamente`);
          console.log(`   ID: ${puntos.id_puntos}`);
          console.log(`   DNI: ${puntos.DNI}`);
          console.log(`   Puntos: ${puntos.puntos_ganados}`);
          console.log("─────────────────────────────────────\n");
          
          // Confirmar que procesamos el mensaje
          channel.ack(msg);
          
        } catch (error) {
          console.error("❌ Error procesando mensaje:", error.message);
          console.error("Detalles:", error);
          
          // Rechazar el mensaje sin reencolar (evitar loops infinitos)
          channel.nack(msg, false, false);
        }
      }
    }, {
      noAck: false // Requerir confirmación manual
    });
    
  } catch (error) {
    console.error("❌ Error configurando consumidor:", error);
    throw error;
  }
}

export { setupConsumer };