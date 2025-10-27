import Delivery from "./Delivery.js";
import { Op } from 'sequelize';

export async function buscarPorDNI(DNI) {
  if (!DNI) {
    throw new error("DNI vacio");
  }
  try {
    const paqueteBienvenida = await Delivery.findAll({
        where:{
            DNI: {
                [Op.eq]: DNI
            }
        }
    })

    if (!paqueteBienvenida) {
      throw new NotFoundError("Paquete para ese cliente no encontrado");
    }
    return paqueteBienvenida;
  } catch (error) {
    throw new Error("Error al obtener el paquete " + error.message);
  }
}

export default {buscarPorDNI};