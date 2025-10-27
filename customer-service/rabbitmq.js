import amqp from "amqplib";
import dotenv from "dotenv";

dotenv.config();

let connection = null;
let channel = null;

//  Construye la URL desde las variables de entorno
const RABBITMQ_HOST = process.env.RABBITMQ_HOST || "localhost";
const RABBITMQ_PORT = process.env.RABBITMQ_PORT || "5672";
const RABBITMQ_USER = process.env.RABBITMQ_USER || "root";
const RABBITMQ_PASS = process.env.RABBITMQ_PASS || "12345678";

const RABBITMQ_URL = `amqp://${RABBITMQ_USER}:${RABBITMQ_PASS}@${RABBITMQ_HOST}:${RABBITMQ_PORT}`;
// Resultado: "amqp://root:12345678@localhost:5672"

async function connect() {
  try {
    console.log(`Conectando a RabbitMQ en ${RABBITMQ_HOST}:${RABBITMQ_PORT}...`);
    connection = await amqp.connect(RABBITMQ_URL);
    channel = await connection.createChannel();
    console.log("Conectado a RabbitMQ exitosamente");
    return channel;
  } catch (error) {
    console.error("Error conectando a RabbitMQ:", error);
    console.error("Verifica que RabbitMQ esté corriendo y las credenciales sean correctas");
    throw error;
  }
}

async function getChannel() {
  if (!channel) {
    await connect();
  }
  return channel;
}

async function closeConnection() {
  try {
    if (channel) await channel.close();
    if (connection) await connection.close();
    console.log("Conexión a RabbitMQ cerrada");
  } catch (error) {
    console.error("Error cerrando conexión:", error);
  }
}

export { connect, getChannel, closeConnection };