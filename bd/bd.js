//mongodb+srv://diegohs1838:DiegoHS@baquen1.vj3l3hy.mongodb.net/?retryWrites=true&w=majority&appName=baquen1
import mongoose from "mongoose"

// Conexión persistente
let isConnected = false;

export async function registroBD() {
    if (isConnected) return;
    try {
        await mongoose.connect("mongodb+srv://diegohs1838:DiegoHS@baquen1.vj3l3hy.mongodb.net/?retryWrites=true&w=majority&appName=baquen1")
        isConnected = true;
        console.log("conexion establecida con mongo de Atlas")
    } catch (err) {
        console.log("Error al conectar: " + err)
        throw err
    }
}

// Definir el esquema y modelo de empleado
const empleadoSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    nombre: { type: String, required: true },
    apellidos: { type: String, required: true },
    area: { type: String, required: true },
    password: { type: String, required: true },
    foto: { type: String }, // Base64 de la imagen
    createdAt: { type: Date, default: Date.now }
});

const Empleado = mongoose.models.Empleado || mongoose.model("Empleado", empleadoSchema);

// Función para guardar un registro en Mongo Atlas
export async function guardarEmpleado(data) {
    try {
        await registroBD(); // Asegura conexión
        console.log("Guardando empleado:", data);
        const empleado = new Empleado(data);
        const resultado = await empleado.save();
        console.log("Empleado guardado exitosamente:", resultado);
        return resultado;
    } catch (err) {
        console.error("Error al guardar empleado:", err);
        throw err;
    }
}

// Función para actualizar un empleado en Mongo Atlas
export async function actualizarEmpleado(id, data) {
    try {
        await registroBD(); // Asegura conexión
        console.log("Actualizando empleado con ID:", id);
        console.log("Nuevos datos:", data);
        const resultado = await Empleado.findOneAndUpdate(
            { id: parseInt(id) },
            { nombre: data.nombre, apellidos: data.apellidos, area: data.area },
            { new: true }
        );
        console.log("Empleado actualizado:", resultado);
        return resultado;
    } catch (err) {
        console.error("Error al actualizar empleado:", err);
        throw err;
    }
}

// Función para eliminar un empleado en Mongo Atlas
export async function eliminarEmpleado(id) {
    try {
        await registroBD(); // Asegura conexión
        console.log("Eliminando empleado con ID:", id);
        const resultado = await Empleado.findOneAndDelete({ id: parseInt(id) });
        console.log("Empleado eliminado:", resultado);
        return resultado;
    } catch (err) {
        console.error("Error al eliminar empleado:", err);
        throw err;
    }
}

