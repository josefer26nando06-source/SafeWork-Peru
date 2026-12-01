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
    if (!tabla) {
        return;
    }
    const datos = [];                                                           // [nombre, descripción, presentación, precio]
    try {
        for (let i = 1; i < tabla.rows.length; i++) {
            const c = tabla.rows[i].cells;
            datos.push([c[0].textContent.trim(), c[1].textContent.trim(), c[2].textContent.trim(), parseFloat(c[3].textContent.replace('S/', ''))]);
        }
    } catch (error) {
        console.log('No se pudo leer la tabla: ' + error.message);
    }
    const lista = $('pedidoProducto');
    for (let i = 0; i < datos.length; i++) {
        lista.add(new Option(datos[i][0] + ' - ' + dinero(datos[i][3]), i));
    }
    let asc = true;
    $('btnOrdenar').onclick = function () {
        const filas = Array.from(tabla.rows).slice(1);
        burbuja(filas, function (f) {
            return parseFloat(f.cells[3].textContent.replace('S/', ''));
        }, asc);
        filas.forEach(function (f) {
            f.parentNode.appendChild(f);
        });
        asc = !asc;
        this.textContent = asc ? 'Ordenar por precio: menor a mayor' : 'Ordenar por precio: mayor a menor';
    };
    $('btnPedido').onclick = function () {
        const i = parseInt(lista.value, 10), cant = Number($('pedidoCantidad').value);
        if (isNaN(i)) {
            mostrar('pedidoResultado', 'Selecciona un producto.', false);
        } else if (!Number.isSafeInteger(cant) || cant < 1) {
            mostrar('pedidoResultado', 'Ingresa una cantidad entera mayor o igual a 1.', false);
        } else {
            let h = esc(datos[i][0]) + ' x ' + cant + '<br>' + resumenCostos(calcularPedido(datos[i][3], cant));
            if (datos[i][0].indexOf('Casco') === 0 && cant >= 10) {
                h += '<br><strong>¡Promoción!</strong> Con 10 cascos o más llevas 1 extintor PQS gratis.';
            }
            mostrar('pedidoResultado', h, true);
        }
    };
}

/* ---------- cotizar.html: validación, cálculo con switch, historial y comparación de listas ---------- */
const COTIZACIONES = [];                                                      // historial [producto, cantidad, total]
function precioDe(producto) {                                                 // precios de productos.html
    let p = null;
    switch (producto) {
        case 'Cascos de Seguridad':
            p = 25;
            break;
        case 'Extintores':
            p = 120;
            break;
        case 'Protección de Caídas':
            p = 95;
            break;
        case 'Trajes Especializados':
            p = 350;
            break;
        default:
            p = null;                                                        // Andamios y Capacitación: a coordinar
    }
    return p;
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
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const ruc = $('ruc').value.trim(), tel = $('telefono').value.replace(/\s/g, ''), prod = $('producto').value, cant = Number($('cantidad').value);
        let error = '';
        if (ruc !== '' && !(soloDigitos(ruc) && ruc.length === 11)) {
            error = 'El RUC debe tener 11 dígitos numéricos.';
        } else if (!(soloDigitos(tel) && tel.length >= 9)) {
            error = 'El teléfono debe tener al menos 9 dígitos numéricos.';
        } else if (!Number.isSafeInteger(cant) || cant < 1) {
            error = 'Indica una cantidad entera mayor o igual a 1.';
        }
        if (error !== '') {
            mostrar('resumenCotizacion', error, false);
            return;
        }
        const precio = precioDe(prod);
        let h = 'Solicitud de <strong>' + esc(prod) + '</strong> - cantidad ' + cant + '<br>';
        if (precio === null) {
            h += 'El precio de este servicio se coordinará con un asesor.';
            COTIZACIONES.push([prod, cant, 'A coordinar']);
        } else {
            const r = calcularPedido(precio, cant);
            h += resumenCostos(r);
            COTIZACIONES.push([prod, cant, dinero(r.total)]);
        }
        h += '<br><br><strong>Cotizaciones de esta sesión:</strong><ol>';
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
