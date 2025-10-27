// email-service/emailConsumer.js
import { getChannel } from "./rabbitmq.js";
import dotenv from "dotenv";
dotenv.config();
import nodemailer from "nodemailer";

const EXCHANGE = process.env.CLIENTES_EXCHANGE || "clientes_exchange";
const ROUTING_KEY = process.env.CLIENTE_CREADO_ROUTING_KEY || "cliente.creado";

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: false, // true si 465
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    }
});

async function startEmailConsumer() {
    const channel = await getChannel();
    await channel.assertExchange(EXCHANGE, "topic", { durable: true });
    const q = await channel.assertQueue("", { exclusive: true });
    await channel.bindQueue(q.queue, EXCHANGE, ROUTING_KEY);

    console.log("[email-service] Esperando mensajes de clientes...");

    channel.consume(q.queue, async (msg) => {
        if (!msg) return;
        try {
            const cliente = JSON.parse(msg.content.toString());
            console.log("[email-service] Mensaje recibido:", cliente);

            // Construir correo de bienvenida
            const mailOptions = {
                from: process.env.SMTP_USER,
                to: cliente.data.email,
                subject: "🎉 ¡Bienvenido/a a nuestra comunidad!",
                text: `Hola ${cliente.data.nombre || ""}, nos alegra tenerte con nosotros. ¡Prepárate para disfrutar de todos nuestros servicios!`,
                html: `
  <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f9f9f9; padding: 20px;">
    <div style="max-width: 600px; background-color: #ffffff; margin: auto; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); padding: 30px; text-align: center;">
      <h2 style="color: #d32f2f;">¡Bienvenido/a, ${cliente.data.nombre || ""}!</h2>
      <p style="color: #333; font-size: 16px;">
        Nos alegra mucho que te hayas unido a nuestra comunidad. 🎉  
        A partir de hoy, podrás disfrutar de todos los beneficios y servicios que tenemos preparados para ti.
      </p>
      <hr style="margin: 25px 0; border: none; border-top: 1px solid #eee;">
      <p style="color: #555; font-size: 14px;">
        Si tienes alguna pregunta o necesitas ayuda, no dudes en contactarnos.<br>
        ¡Estamos aquí para acompañarte en todo momento!
      </p>
      <div style="margin-top: 20px;">
        <a href="#" style="background-color: #d32f2f; color: #fff; text-decoration: none; padding: 10px 20px; border-radius: 5px; display: inline-block; font-weight: bold;">
          Explorar servicios
        </a>
      </div>
      <p style="margin-top: 25px; font-size: 12px; color: #888;">
        Este es un mensaje automático, por favor no respondas directamente a este correo.
      </p>
    </div>
  </div>
  `
            };

            const info = await transporter.sendMail(mailOptions);
            console.log("[email-service] Email enviado, id:", info.messageId);

            channel.ack(msg);
        } catch (error) {
            console.error("[email-service] Error enviando email:", error);
            channel.nack(msg, false, false);
        }
    }, { noAck: false });
}

export default startEmailConsumer;
