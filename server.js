const express = require('express');
const app = express();
const port = 3000;

app.use(express.static(__dirname));

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

app.listen(port, () => {
    console.log(`🚀 Servidor central en http://localhost:${port}`);
    console.log('📚 Calculadora de calificaciones: http://localhost:3000/calculadora-calificaciones/');
    console.log('💱 Calculadora de divisas: http://localhost:3000/calculadora-divisas/');
});