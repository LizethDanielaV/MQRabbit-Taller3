import { DataTypes } from "sequelize";
import db from "./db.js";

const Puntos = db.define(
  "puntos",
  {
    id_puntos: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement:true},
    DNI: { type: DataTypes.STRING(100), allowNull: false },
    puntos_ganados: { type: DataTypes.INTEGER}, 
  },
  {
    timestamps: false,
    freezeTableName: true,
  }
);

export default Puntos;