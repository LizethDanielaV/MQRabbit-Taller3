import ClienteService from "./ClienteService.js";

 async function registrar(req, res){
    try {
        const cliente = await ClienteService.registrarCliente(
            req.body.DNI,
            req.body.nombre, 
            req.body.telefono,
            req.body.email,
            req.body.edad)
        res.status(200).json(cliente);
    } catch (error) {
        res.status(error.statusCode || 500).json({
            message: error.message || "Error interno del servidor",
          });
    }
};

async function listar(req, res) {
  try {
    const lista = await ClienteService.listar();
    res.status(200).json(lista);
  } catch (error) {
    res.status(error.statusCode || 500).json({
      message: error.message || "Error interno del servidor",
    });
  }
}

export default {registrar, listar};