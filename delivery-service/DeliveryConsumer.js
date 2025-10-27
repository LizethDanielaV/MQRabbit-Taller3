import { getChannel } from "./rabbitmq.js";
import dotenv from "dotenv";
dotenv.config();
import Delivery from "./Delivery.js";

const EXCHANGE = process.env.CLIENTES_EXCHANGE;
const ROUTING_KEY = process.env.CLIENTE_CREADO_ROUTING_KEY;

async function startConsumer() {
  const channel = await getChannel();

  // Declarar exchange (tipo topic, como en customer-service)
  await channel.assertExchange(EXCHANGE, "topic", { durable: true });

  // Crear una cola exclusiva para este consumidor 
  const q = await channel.assertQueue("", { exclusive: true });
  await channel.bindQueue(q.queue, EXCHANGE, ROUTING_KEY);

  console.log("[delivery-service] Esperando mensajes en exchange:", EXCHANGE, "routing:", ROUTING_KEY);

  channel.consume(q.queue, async (msg) => {
    if (!msg) return;
    try {
      const payload = JSON.parse(msg.content.toString());
      console.log("[delivery-service] Mensaje recibido:", payload);

      // Aquí la lógica principal: crear el envío pendiente
      await Delivery.create({
        DNI: payload.data.DNI ,
        estado: "Pendiente",
        descripcion: "Paquete de bienvenida"
      });

      // confirmar mensaje
      channel.ack(msg);
      console.log("[delivery-service] Envío creado para cliente:", payload.data.DNI || payload.data.email);

    } catch (error) {
      console.error("[delivery-service] Error procesando mensaje:", error);
      // puedes decidir reenviar o rechazar. Aquí hacemos nack y requeue = false para evitar bucles
      channel.nack(msg, false, false);
    }
  }, { noAck: false });
}

export default startConsumer;
