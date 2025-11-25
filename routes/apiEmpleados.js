import express from "express";
import { guardarEmpleado, actualizarEmpleado, eliminarEmpleado as eliminarEmpleadoBD } from "../bd/bd.js";

const router = express.Router();

router.post("/empleados", async (req, res) => {
	try {
		console.log("Recibiendo petición POST /api/empleados");
		console.log("Datos recibidos:", req.body);
		
		// Validar que todos los campos estén presentes y no vacíos
		const { id, nombre, apellidos, area, password, foto } = req.body;
		if (!id || !nombre || !apellidos || !area || !password) {
			return res.status(400).json({ error: "Todos los campos son requeridos" });
		}
		
		const resultado = await guardarEmpleado(req.body);
		
		console.log("Resultado guardado:", resultado);
		res.status(201).json({ ok: true, id: resultado._id, mensaje: "Empleado registrado exitosamente" });
	} catch (err) {
		console.error("Error en endpoint /api/empleados:", err);
		res.status(500).json({ error: "No se pudo guardar el registro", detalles: err.message });
	}
});

// Endpoint para actualizar empleado
router.put("/empleados/:id", async (req, res) => {
	try {
		console.log("Recibiendo petición PUT /api/empleados/:id");
		console.log("ID:", req.params.id);
		console.log("Datos:", req.body);
		
        const { nombre, apellidos, area, foto } = req.body;
        if (!nombre || !apellidos || !area) {
            return res.status(400).json({ error: "Todos los campos son requeridos" });
        }		const resultado = await actualizarEmpleado(req.params.id, req.body);
		
		console.log("Empleado actualizado:", resultado);
		res.status(200).json({ ok: true, mensaje: "Empleado actualizado exitosamente" });
	} catch (err) {
		console.error("Error en PUT /api/empleados/:id:", err);
		res.status(500).json({ error: "No se pudo actualizar el registro", detalles: err.message });
	}
});

// Endpoint para eliminar empleado
router.delete("/empleados/:id", async (req, res) => {
	try {
		console.log("Recibiendo petición DELETE /api/empleados/:id");
		console.log("ID:", req.params.id);
		
		const resultado = await eliminarEmpleadoBD(req.params.id);
		
		console.log("Empleado eliminado:", resultado);
		res.status(200).json({ ok: true, mensaje: "Empleado eliminado exitosamente" });
	} catch (err) {
		console.error("Error en DELETE /api/empleados/:id:", err);
		res.status(500).json({ error: "No se pudo eliminar el registro", detalles: err.message });
	}
});

export default router;
