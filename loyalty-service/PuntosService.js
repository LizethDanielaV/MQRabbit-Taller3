import Puntos from "./Puntos.js";
import { Op } from 'sequelize';

async function registrar(idPuntos, DNI, puntosGanados) {
    try{
        const puntos = await Puntos.create({
            id_puntos: idPuntos,
            DNI: DNI, 
            puntos_ganados: puntosGanados
        }); 
        return puntos;
    }
    catch(error){
        throw error;
    }
};

async function listar() {
  try {
    const lista = await Puntos.findAll({
            attributes: ['DNI', 'puntos_ganados']
        });

     if (lista.length === 0) {
      return {}; // Retorna objeto vacío
    }
    
    const puntosMap = {};
    lista.forEach(item => {
      puntosMap[item.DNI] = item.puntos_ganados || 0;
    });
    // Respuesta: { "12345678": 500, "87654321": 300, "11111111": 150 }

    return puntosMap;
  } catch (error) {
    throw new Error("Error al obtener la materia " + error.message);
  }
}
export default {registrar, listar}