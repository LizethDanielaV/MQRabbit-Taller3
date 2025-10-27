import { Sequelize } from "sequelize";

const db = new Sequelize("db_delivery", "root", "root", {
    host: "localhost",
    port: 3307,
    dialect: "mysql"
});

// Función para probar la conexión con la db
export async function testConnection() {
    try {
        await db.authenticate();
        console.log("Database connection successful");
    } catch (error) {
        console.error("Connection error:", error);
    }
}

// Función para crear las tablas
export async function createTables() {
    try {
        await db.sync({ force: true });
        console.log("Tablas creadas exitosamente");
    } catch (error) {
        console.error("Error al crear tablas:", error.message);
    }
}

export default db;