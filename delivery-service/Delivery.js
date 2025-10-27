import { DataTypes } from "sequelize";
import db from "./db.js"; 

const Delivery = db.define("delivery", {
  id_envio: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  DNI: { type: DataTypes.STRING(20), allowNull: false },
  estado: { type: DataTypes.STRING(50), defaultValue: "Pendiente" },
  descripcion: { type: DataTypes.STRING(255) },
  fecha_creacion: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
}, {
  timestamps: false,
  freezeTableName: true
});

export default Delivery;
