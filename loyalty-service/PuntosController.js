import PuntosService from "./PuntosService.js";

 async function registrar(req, res){
    try {
        const puntos = await PuntosService.registrar(
            req.body.id_puntos,
            req.body.DNI, 
            req.body.puntos_ganados
        )
        res.status(200).json(puntos);
    } catch (error) {
        res.status(error.statusCode || 500).json({
            message: error.message || "Error interno del servidor",
          });
    }
};

async function listar(req, res) {
  try {
    const lista =
      await PuntosService.listar();
    res.status(200).json(lista);
  } catch (error) {
    res.status(error.statusCode || 500).json({
      message: error.message || "Error interno del servidor",
    });
  }
}

export default {registrar, listar};
