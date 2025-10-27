import DeliveryService from "./DeliveryService.js";

export async function buscarPorId(req, res) {
  const id = req.params.DNI; 
  try {
    const paquete = await DeliveryService.buscarPorDNI(id);
    res.status(200).json(paquete);
  } catch (error) {
    res.status(error.statusCode).json(error.message);
  }
};

export default {buscarPorId};