import { getChannel } from "./rabbitmq.js";
import dotenv from "dotenv";

dotenv.config(); // Carga las variables de entorno

//guardo los valores de var entonor en constantes
const EXCHANGE = process.env.CLIENTES_EXCHANGE || "clientes_exchange";
const ROUTING_KEY = process.env.CLIENTE_CREADO_ROUTING_KEY || "cliente.creado";

async function setupPublisher() {
  try {
    const channel = await getChannel();
    
    await channel.assertExchange(EXCHANGE, "topic", { durable: true });
    
    console.log(`Publisher configurado en exchange: ${EXCHANGE}`);
  } catch (error) {
    console.error("Error configurando publisher:", error);
    throw error;
  }
}

async function publicarClienteCreado(clienteData) {
  try {
    const channel = await getChannel();
    
     const mensaje = {
      evento: "cliente.creado",
      timestamp: new Date().toISOString(),
      data: {
        DNI: clienteData.DNI,
        nombre: clienteData.nombre,
        email: clienteData.email,
        telefono: clienteData.telefono,
        edad: clienteData.edad
      }
    };

    const mensajeBuffer = Buffer.from(JSON.stringify(mensaje));
    
    channel.publish(
      EXCHANGE,
      ROUTING_KEY,
      mensajeBuffer,
      { persistent: true }
    );

    console.log(` Mensaje publicado: Cliente ${clienteData.DNI} creado`);
    return true;
  } catch (error) {
    console.error("Error publicando mensaje:", error);
    throw error;
  }
}

export { setupPublisher, publicarClienteCreado };