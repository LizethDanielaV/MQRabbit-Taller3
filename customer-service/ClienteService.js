import Cliente from "./Cliente.js";
import { publicarClienteCreado } from "./ClientePublisher.js";

async function registrarCliente(DNI, nombre, telefono, email, edad) {
    try{
        const cliente = await Cliente.create({
            DNI: DNI, 
            nombre: nombre, 
            telefono: telefono,
            email: email, 
            edad: edad
        }); 
         // 2. Publicar evento de cliente creado
        await publicarClienteCreado(cliente);
        return cliente;
    }
    catch(error){
        throw error;
    }
};

async function listar() {
  try {
    const clientes = await Cliente.findAll();
    if (clientes.length === 0) {
      return []; // Retorna array vacío
    }

    const puntosResponse = await fetch('http://localhost:3002/puntos/listar');
    let puntosMap = {};
    if (puntosResponse.ok) {
      puntosMap = await puntosResponse.json();
    }

    // 3. Combinar clientes con sus puntos
    const clientesConPuntos = clientes.map(cliente => ({
      DNI: cliente.DNI,
      nombre: cliente.nombre,
      telefono: cliente.telefono,
      email: cliente.email,
      edad: cliente.edad,
      puntos: puntosMap[cliente.DNI] || 0
    }));
    
    return clientesConPuntos;
  } catch (error) {
    throw new Error("Error al obtener la materia " + error.message);
  }
}

export default {registrarCliente, listar}