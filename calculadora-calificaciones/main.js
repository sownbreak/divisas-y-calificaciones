document.addEventListener('DOMContentLoaded', function() {
    const btnCalcular = document.getElementById('btnCalcular');
    const btnLimpiar = document.getElementById('btnLimpiar');
    const nombre = document.getElementById('nombre');
    const unidad1 = document.getElementById('unidad1');
    const unidad2 = document.getElementById('unidad2');
    const unidad3 = document.getElementById('unidad3');
    const promedio = document.getElementById('promedio');
    const estatus = document.getElementById('estatus');

    function calcularPromedio() {
        const nombreValor = nombre.value.trim();
        const u1 = parseFloat(unidad1.value);
        const u2 = parseFloat(unidad2.value);
        const u3 = parseFloat(unidad3.value);

        if (!nombreValor || isNaN(u1) || isNaN(u2) || isNaN(u3)) {
            alert('Por favor completa todos los campos correctamente');
            return;
        }

        if (u1 < 0 || u1 > 10 || u2 < 0 || u2 > 10 || u3 < 0 || u3 > 10) {
            alert('Las calificaciones deben estar entre 0 y 10');
            return;
        }

        const promedioCalculado = (u1 + u2 + u3) / 3;
        const estatusCalculado = promedioCalculado >= 7 ? "Aprobado" : "Reprobado";

        promedio.value = promedioCalculado.toFixed(2);
        estatus.value = estatusCalculado;

        estatus.className = 'campo-resultado';
        if (estatusCalculado === "Aprobado") {
            estatus.classList.add('aprobado');
        } else {
            estatus.classList.add('reprobado');
        }
    }

    function limpiarFormulario() {
        nombre.value = '';
        unidad1.value = '';
        unidad2.value = '';
        unidad3.value = '';
        promedio.value = '';
        estatus.value = '';
        estatus.className = 'campo-resultado';
    }

    btnCalcular.addEventListener('click', calcularPromedio);
    btnLimpiar.addEventListener('click', limpiarFormulario);

    // Validación en tiempo real
    [unidad1, unidad2, unidad3].forEach(input => {
        input.addEventListener('input', function() {
            let value = parseFloat(this.value);
            if (this.value !== '') {
                if (value > 10) this.value = 10;
                if (value < 0) this.value = 0;
            }
        });
    });
});