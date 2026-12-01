/* SafeWork Peru - JavaScript del proyecto (Sesiones 11 y 12).
 Archivo externo: <script src="Js/proyecto.js"></script>. Cada página activa solo lo que le corresponde. */
const IGV = 0.18;                       // constante
const $ = function (id) {
    return document.getElementById(id);
};

/* ---------- Funciones comunes ---------- */
function esNumero(v) {
    return typeof v === 'number' && !isNaN(v);
}          // typeof
function soloDigitos(t) {
    return t.match(/^[0-9]+$/) !== null;
}              // cadenas: match
function dinero(n) {
    return 'S/ ' + n.toFixed(2);
}
function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
        return '&#' + c.charCodeAt(0) + ';';
    });
}
function mostrar(id, html, ok) {                                              // muestra el resultado en la página
    const c = $(id);
    c.className = 'sw-note';
    c.style.borderLeftColor = ok ? '#178a4a' : '#c0392b';
    c.innerHTML = html;
    c.hidden = false;
}
function calcularPedido(precio, cantidad) {                                   // función que devuelve un objeto
    const subtotal = precio * cantidad;
    return {subtotal: subtotal, igv: subtotal * IGV, total: subtotal * (1 + IGV)};
}
function burbuja(a, clave, asc) {                                             // ordenamiento burbuja
    for (let i = 0; i < a.length - 1; i++) {
        for (let j = 0; j < a.length - 1 - i; j++) {
            const cambiar = asc ? clave(a[j + 1]) < clave(a[j]) : clave(a[j + 1]) > clave(a[j]);
            if (cambiar) {
                const t = a[j];
                a[j] = a[j + 1];
                a[j + 1] = t;
            }
        }
    }
    return a;
}
function resumenCostos(r) {
    return 'Subtotal: ' + dinero(r.subtotal) + '<br>IGV (18 %): ' + dinero(r.igv) + '<br><strong>Total: ' + dinero(r.total) + '</strong>';
}

/* ---------- productos.html: tabla como arreglo bidimensional, orden por precio y calculadora ---------- */
function iniciarProductos() {
    const tabla = document.querySelector('.tablaproductos');
    if (!tabla) return;
    const {inventario} = window.SafeWorkInventario;
    const lista = $('pedidoProducto');
    const cuerpo = tabla.tBodies[0];
    // Mantener el encabezado original y regenerar el catálogo desde el inventario.
    const encabezado = tabla.rows[0];
    let asc = true;
    function render(datos) {
        cuerpo.replaceChildren(encabezado);
        for (const p of datos) {
            const fila = cuerpo.insertRow();
            [p.nombre,p.descripcion,p.presentacion,dinero(p.precio)].forEach(v => fila.insertCell().textContent = v);
        }
        if (!datos.length) { const td = cuerpo.insertRow().insertCell(); td.colSpan = 4; td.textContent = 'No hay productos registrados.'; }
    }
    render(inventario.mostrar());
    inventario.mostrar().forEach(p => lista.add(new Option(p.nombre + ' - ' + dinero(p.precio), p.codigo)));
    $('btnOrdenar').onclick = function () {
        render(inventario.ordenar('precio', asc)); asc = !asc;
        this.textContent = asc ? 'Ordenar por precio: menor a mayor' : 'Ordenar por precio: mayor a menor';
    };
    $('btnPedido').onclick = function () {
        const p = inventario.obtener(lista.value), cant = Number($('pedidoCantidad').value);
        if (!p) { mostrar('pedidoResultado', 'Selecciona un producto.', false); return; }
        try {
            let h = esc(p.nombre) + ' x ' + cant + '<br>' + resumenCostos(p.calcularPedido(cant));
            if (cant > p.stock) h += '<br>La cantidad supera las existencias demostrativas (' + p.stock + '). Consulta disponibilidad.';
            if (p.codigo === 'P001' && cant >= 10 && inventario.obtener('P002')) h += '<br><strong>¡Promoción!</strong> Con 10 cascos o más llevas 1 extintor PQS gratis (sujeto a disponibilidad).';
            mostrar('pedidoResultado', h, true);
        } catch(error) { mostrar('pedidoResultado', error.message, false); }
    };
}

/* ---------- cotizar.html: validación, cálculo con switch, historial y comparación de listas ---------- */
const COTIZACIONES = [];                                                      // historial [producto, cantidad, total]
function precioDe(codigo) {
    const producto = window.SafeWorkInventario.inventario.obtener(codigo);
    return producto ? producto.precio : null;
}
function listasIguales(a, b) {                                                // compara dos arreglos
    if (a.length !== b.length) {
        return false;
    }
    for (let i = 0; i < a.length; i++) {
        if (a[i] !== b[i]) {
            return false;
        }
    }
    return true;
}
function aLista(t) {
    return t.split(',').map(function (x) {
        return x.trim().toLowerCase();
    }).filter(function (x) {
        return x !== '';
    });
}
function iniciarCotizar() {
    const form = $('formCotizar');
    if (!form) {
        return;
    }
    const select = $('producto');
    select.replaceChildren(new Option('Seleccione una opción', ''));
    window.SafeWorkInventario.inventario.mostrar().forEach(p => select.add(new Option(p.nombre, p.codigo)));
    select.add(new Option('Andamios (servicio)', 'servicio-andamios'));
    select.add(new Option('Capacitación de Seguridad', 'servicio-capacitacion'));
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const ruc = $('ruc').value.trim(), tel = $('telefono').value.replace(/\s/g, ''), prod = $('producto').value, cant = Number($('cantidad').value);
        let error = '';
        if (ruc !== '' && !(soloDigitos(ruc) && ruc.length === 11)) {
            error = 'El RUC debe tener 11 dígitos numéricos.';
        } else if (!(soloDigitos(tel) && tel.length >= 9)) {
            error = 'El teléfono debe tener al menos 9 dígitos numéricos.';
        } else if (!Number.isSafeInteger(cant) || cant < 1 || cant > 100000) {
            error = 'Indica una cantidad entera entre 1 y 100 000.';
        }
        if (error !== '') {
            mostrar('resumenCotizacion', error, false);
            return;
        }
        const precio = precioDe(prod), nombre = select.selectedOptions[0].textContent;
        let h = 'Solicitud de <strong>' + esc(nombre) + '</strong> - cantidad ' + cant + '<br>';
        if (precio === null) {
            h += 'El precio de este servicio se coordinará con un asesor.';
            COTIZACIONES.push([nombre, cant, 'A coordinar']);
        } else {
            const p = window.SafeWorkInventario.inventario.obtener(prod);
            const r = p.calcularPedido(cant);
            h += resumenCostos(r);
            if (cant > p.stock) h += '<br>La cantidad supera las existencias demostrativas. Consulta disponibilidad.';
            COTIZACIONES.push([nombre, cant, dinero(r.total)]);
        }
        h += '<br>Demostración local: no se envía a un servidor.<br><br><strong>Cotizaciones de esta sesión:</strong><ol>';
        for (let i = 0; i < COTIZACIONES.length; i++) {
            h += '<li>' + esc(COTIZACIONES[i][0]) + ' x ' + COTIZACIONES[i][1] + ' - ' + COTIZACIONES[i][2] + '</li>';
        }
        mostrar('resumenCotizacion', h + '</ol>', true);
    });
    $('btnComparar').onclick = function () {
        const a = aLista($('lista1').value), b = aLista($('lista2').value);
        if (a.length === 0 || b.length === 0) {
            mostrar('resultadoListas', 'Escribe los dos listados separados por coma.', false);
        } else if (listasIguales(a, b)) {
            mostrar('resultadoListas', '<strong>Las listas son iguales.</strong>', true);
        } else {
            mostrar('resultadoListas', '<strong>Las listas NO son iguales.</strong>', false);
        }
    };
}

/* ---------- capacitaciones.html: inscripción con objetos y arreglo ---------- */
const INSCRITOS = [];
function iniciarCapacitaciones() {
    const form = $('formInscripcion');
    if (!form) {
        return;
    }
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const f = form.elements;
        const alumno = {nombre: f.nombre.value.trim(), apellidos: f.apellidos.value.trim(), correo: f.correo.value.trim().toLowerCase(), curso: f.curso.options[f.curso.selectedIndex].text};
        let repetido = false;
        for (let i = 0; i < INSCRITOS.length; i++) {
            if (INSCRITOS[i].correo === alumno.correo && INSCRITOS[i].curso === alumno.curso) {
                repetido = true;
            }
        }
        if (alumno.nombre === '' || alumno.apellidos === '' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(alumno.correo)) {
            mostrar('resultadoInscripcion', 'Completa tus nombres, apellidos y correo electrónico válido.', false);
        } else if (repetido) {
            mostrar('resultadoInscripcion', 'Ya te registraste durante esta sesión en <strong>' + esc(alumno.curso) + '</strong> con ese correo.', false);
        } else {
            INSCRITOS.push(alumno);
            let h = 'Registro de demostración guardado en esta sesión para ' + esc(alumno.nombre) + ' en <strong>' + esc(alumno.curso) + '</strong>. No se ha enviado a un servidor.<br><br><strong>Inscritos en esta sesión (' + INSCRITOS.length + '), por apellido:</strong><ol>';
            const orden = burbuja(INSCRITOS.slice(0), function (a) {
                return a.apellidos.toLowerCase();
            }, true);
            orden.forEach(function (a) {
                h += '<li>' + esc(a.apellidos) + ', ' + esc(a.nombre) + ' - ' + esc(a.curso) + '</li>';
            });
            mostrar('resultadoInscripcion', h + '</ol>', true);
        }
    });
}

/* ---------- contacto.html: validación de consulta y reclamo ---------- */
function iniciarContacto() {
    const consulta = $('formContacto'), reclamo = $('formReclamo');
    if (!consulta) {
        return;
    }
    consulta.addEventListener('submit', function (e) {
        e.preventDefault();
        const tel = $('telefono').value.replace(/\s/g, ''), msg = $('mensaje').value.trim();
        if (tel !== '' && !(soloDigitos(tel) && tel.length >= 9)) {
            mostrar('resultadoContacto', 'El teléfono debe tener al menos 9 dígitos numéricos.', false);
        } else if (msg.length < 10) {
            mostrar('resultadoContacto', 'El mensaje debe tener al menos 10 caracteres (tiene ' + msg.length + ').', false);
        } else {
            mostrar('resultadoContacto', 'Vista previa de consulta para ' + esc($('nombre').value.trim()) + ' sobre «' + esc($('asunto').value.trim()) + '». Esta demostración no envía mensajes al servidor.', true);
        }
    });
    reclamo.addEventListener('submit', function (e) {
        e.preventDefault();
        const dni = $('dni').value.trim();
        if (!(soloDigitos(dni) && dni.length === 8)) {
            mostrar('resultadoReclamo', 'El DNI debe tener 8 dígitos numéricos.', false);
        } else {
            mostrar('resultadoReclamo', 'Vista previa de reclamo para ' + esc($('nombreReclamo').value.trim()) + ' (DNI ' + dni + '). Esta demostración no envía ni guarda reclamos en un servidor.', true);
        }
    });
}

iniciarProductos();
iniciarCotizar();
iniciarCapacitaciones();
iniciarContacto();
