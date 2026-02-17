// Estado de la aplicación
let divisas = [
    { codigo: 'USD', nombre: 'Dólar', tasa: 1, simbolo: '$' },
    { codigo: 'MXN', nombre: 'Peso Mexicano', tasa: 20.50, simbolo: '$' }
];

// Elementos del DOM
const divisaOrigen = document.getElementById('divisaOrigen');
const divisaDestino = document.getElementById('divisaDestino');
const cantidad = document.getElementById('cantidad');
const btnConvertir = document.getElementById('btnConvertir');
const btnLimpiar = document.getElementById('btnLimpiar');
const btnAgregarDivisa = document.getElementById('btnAgregarDivisa');
const btnActualizar = document.getElementById('btnActualizar');
const resultado = document.getElementById('resultado');
const resultadoTexto = document.getElementById('resultadoTexto');
const listaDivisas = document.getElementById('listaDivisas');
const mensajeAgregar = document.getElementById('mensajeAgregar');

// Cargar divisas guardadas al iniciar
cargarDivisas();

// Event Listeners
btnConvertir.addEventListener('click', convertirDivisa);
btnLimpiar.addEventListener('click', limpiarFormulario);
btnAgregarDivisa.addEventListener('click', agregarDivisa);
btnActualizar.addEventListener('click', actualizarListaDivisas);

// Permitir convertir con Enter
cantidad.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        convertirDivisa();
    }
});

// Función para convertir divisas
function convertirDivisa() {
    const origen = divisaOrigen.value;
    const destino = divisaDestino.value;
    const cant = parseFloat(cantidad.value);

    // Validaciones
    if (isNaN(cant) || cant <= 0) {
        mostrarError('Por favor ingresa una cantidad válida');
        return;
    }

    // Buscar tasas de cambio
    const divisaOrigenData = divisas.find(d => d.codigo === origen);
    const divisaDestinoData = divisas.find(d => d.codigo === destino);

    if (!divisaOrigenData || !divisaDestinoData) {
        mostrarError('Error en las divisas seleccionadas');
        return;
    }

    // Calcular conversión
    let cantidadEnUSD = cant;
    if (origen !== 'USD') {
        cantidadEnUSD = cant / divisaOrigenData.tasa;
    }

    let cantidadFinal = cantidadEnUSD;
    if (destino !== 'USD') {
        cantidadFinal = cantidadEnUSD * divisaDestinoData.tasa;
    }

    // Mostrar resultado
    resultadoTexto.innerHTML = `
        ${cant} ${divisaOrigenData.simbolo} (${origen}) = 
        ${cantidadFinal.toFixed(2)} ${divisaDestinoData.simbolo} (${destino})
    `;
    resultado.style.display = 'block';
}

// Función para agregar nueva divisa
function agregarDivisa() {
    const nombre = document.getElementById('nuevaDivisa').value.trim();
    const codigo = document.getElementById('codigoDivisa').value.trim().toUpperCase();
    const tasa = parseFloat(document.getElementById('tasaCambio').value);
    const simbolo = document.getElementById('simbolo').value.trim();

    // Validaciones
    if (!nombre || !codigo || isNaN(tasa) || tasa <= 0 || !simbolo) {
        mostrarMensaje('Todos los campos son obligatorios', 'error');
        return;
    }

    if (codigo.length !== 3) {
        mostrarMensaje('El código debe ser de 3 letras', 'error');
        return;
    }

    // Verificar si ya existe
    if (divisas.some(d => d.codigo === codigo)) {
        mostrarMensaje('Ya existe una divisa con ese código', 'error');
        return;
    }

    // Agregar nueva divisa
    const nuevaDivisa = {
        codigo,
        nombre,
        tasa,
        simbolo
    };

    divisas.push(nuevaDivisa);
    guardarDivisas();
    actualizarSelectores();
    actualizarListaDivisas();
    limpiarCamposAgregar();

    mostrarMensaje(`✅ Divisa ${nombre} (${codigo}) agregada correctamente`, 'exito');
}

// Función para actualizar los selectores
function actualizarSelectores() {
    // Guardar selecciones actuales
    const origenActual = divisaOrigen.value;
    const destinoActual = divisaDestino.value;

    // Limpiar selectores
    divisaOrigen.innerHTML = '';
    divisaDestino.innerHTML = '';

    // Llenar selectores con las divisas
    divisas.forEach(divisa => {
        const optionOrigen = document.createElement('option');
        optionOrigen.value = divisa.codigo;
        optionOrigen.textContent = `${divisa.nombre} (${divisa.codigo}) ${divisa.simbolo}`;
        divisaOrigen.appendChild(optionOrigen);

        const optionDestino = document.createElement('option');
        optionDestino.value = divisa.codigo;
        optionDestino.textContent = `${divisa.nombre} (${divisa.codigo}) ${divisa.simbolo}`;
        divisaDestino.appendChild(optionDestino);
    });

    // Restaurar selecciones si existen
    if (divisas.some(d => d.codigo === origenActual)) {
        divisaOrigen.value = origenActual;
    }
    if (divisas.some(d => d.codigo === destinoActual)) {
        divisaDestino.value = destinoActual;
    }
}

// Función para actualizar la lista visual de divisas
function actualizarListaDivisas() {
    listaDivisas.innerHTML = '';
    
    divisas.forEach(divisa => {
        const div = document.createElement('div');
        div.className = 'divisa-item';
        div.innerHTML = `
            <strong>${divisa.simbolo} ${divisa.codigo}</strong>
            <span>${divisa.nombre}</span>
            <small>1 USD = ${divisa.tasa}</small>
        `;
        listaDivisas.appendChild(div);
    });
}

// Función para limpiar formulario
function limpiarFormulario() {
    cantidad.value = '';
    resultado.style.display = 'none';
    divisaOrigen.value = 'MXN';
    divisaDestino.value = 'USD';
}

// Función para limpiar campos de agregar divisa
function limpiarCamposAgregar() {
    document.getElementById('nuevaDivisa').value = '';
    document.getElementById('codigoDivisa').value = '';
    document.getElementById('tasaCambio').value = '';
    document.getElementById('simbolo').value = '';
}

// Función para mostrar mensajes
function mostrarMensaje(texto, tipo) {
    mensajeAgregar.textContent = texto;
    mensajeAgregar.className = `mensaje mensaje-${tipo}`;
    
    setTimeout(() => {
        mensajeAgregar.textContent = '';
        mensajeAgregar.className = 'mensaje';
    }, 3000);
}

function mostrarError(texto) {
    resultadoTexto.textContent = texto;
    resultado.style.display = 'block';
    resultado.style.background = 'linear-gradient(135deg, #fbc2eb 0%, #ff9a9e 100%)';
    
    setTimeout(() => {
        resultado.style.display = 'none';
        resultado.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    }, 3000);
}

// Funciones para localStorage
function guardarDivisas() {
    localStorage.setItem('divisas', JSON.stringify(divisas));
}

function cargarDivisas() {
    const guardadas = localStorage.getItem('divisas');
    if (guardadas) {
        divisas = JSON.parse(guardadas);
    }
    actualizarSelectores();
    actualizarListaDivisas();
}

// Inicialización
actualizarListaDivisas();