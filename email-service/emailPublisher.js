// testPublisher.js
import amqp from "amqplib";

const RABBITMQ_URL = "amqp://root:12345678@localhost:5672";
const EXCHANGE = "clientes_exchange";
const ROUTING_KEY = "cliente.creado";

const clientePrueba = {
    DNI: "123456789",
    nombre: "Heny Blanco :)",
    email: "henryalexanderbr@ufps.edu.co"
};

const sendTestMessage = async () => {
    const connection = await amqp.connect(RABBITMQ_URL);
    const channel = await connection.createChannel();

    await channel.assertExchange(EXCHANGE, "topic", { durable: true });

    channel.publish(EXCHANGE, ROUTING_KEY, Buffer.from(JSON.stringify(clientePrueba)), {
        persistent: true,
    });

    console.log("✅ Mensaje de prueba enviado:", clientePrueba);

    await channel.close();
    await connection.close();
};

sendTestMessage();
