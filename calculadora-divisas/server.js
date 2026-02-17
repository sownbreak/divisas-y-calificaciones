const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('calculadora'));

app.post('/calcular-promedio', (req, res) => {
    
    const { nombre, unidad1, unidad2, unidad3 } = req.body;
    
    // Validar que todos los campos existan
    if (!nombre || !unidad1 || !unidad2 || !unidad3) {
        return res.status(400).json({ error: "Todos los campos son requeridos" });
    }

    const u1 = parseFloat(unidad1);
    const u2 = parseFloat(unidad2);
    const u3 = parseFloat(unidad3);

    if (isNaN(u1) || isNaN(u2) || isNaN(u3)) {
        return res.status(400).json({ error: "Calificaciones inválidas" });
    }

    // Validar rango de calificaciones
    if (u1 < 0 || u1 > 10 || u2 < 0 || u2 > 10 || u3 < 0 || u3 > 10) {
        return res.status(400).json({ error: "Las calificaciones deben estar entre 0 y 10" });
    }

    const promedio = (u1 + u2 + u3) / 3;
    const estatus = promedio >= 6 ? "Aprobado" : "Reprobado";

    res.json({
        nombre,
        promedio: parseFloat(promedio.toFixed(2)),
        estatus
    });

});

app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});