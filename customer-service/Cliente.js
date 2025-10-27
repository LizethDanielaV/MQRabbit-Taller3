import { DataTypes } from "sequelize";
import db from "./db.js";

const Cliente = db.define(
  "cliente",
  {
    DNI: { type: DataTypes.STRING(20), primaryKey: true, unique: true },
    nombre: { type: DataTypes.STRING(100), allowNull: false },
    telefono: { type: DataTypes.STRING(20) },
    email: { type: DataTypes.STRING(100) },
    edad: { type: DataTypes.INTEGER },
  },
  {
    timestamps: false,
    freezeTableName: true,
  }
);

export default Cliente;