import amqp from "amqplib";
import dotenv from "dotenv";
dotenv.config();

let connection = null;
let channel = null;

const RABBITMQ_HOST = process.env.RABBITMQ_HOST ;
const RABBITMQ_PORT = process.env.RABBITMQ_PORT ;
const RABBITMQ_USER = process.env.RABBITMQ_USER ;
const RABBITMQ_PASS = process.env.RABBITMQ_PASS ;

const RABBITMQ_URL = `amqp://${RABBITMQ_USER}:${RABBITMQ_PASS}@${RABBITMQ_HOST}:${RABBITMQ_PORT}`;

export async function connect() {
  if (!connection) {
    connection = await amqp.connect(RABBITMQ_URL);
    connection.on("error", (err) => console.error("RabbitMQ connection error", err));
    connection.on("close", () => {
      console.log("RabbitMQ connection closed");
      connection = null;
    });
  }
  return connection;
}

export async function getChannel() {
  if (!channel) {
    const conn = await connect();
    channel = await conn.createChannel();
  }
  return channel;
}

export async function closeConnection() {
  try {
    if (channel) await channel.close();
    if (connection) await connection.close();
    channel = null;
    connection = null;
  } catch (err) {
    console.error("Error closing RabbitMQ:", err);
  }
}
