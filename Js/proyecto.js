/*
 * TERCERA ENTREGA - PROGRAMACIÓN JAVASCRIPT
 * Archivo: proyecto.js.
 *
 * Páginas HTML relacionadas:
 * productos.html
 * cotizar.html
 * capacitaciones.html
 * contacto.html
 *
 * Inciso k: Personalización mediante JavaScript externo.
 * Inciso l: Tipos de datos, variables, arreglos y operadores.
 * Inciso m: Estructuras de control, ciclos y funciones.
 * Inciso n: DOM y propiedades de navegación.
 * Inciso r: Operaciones de registro y ordenamiento.
 */

// Inciso l: Constante de tipo numérico.
// HTML: productos.html y cotizar.html.
// Almacena el porcentaje del IGV.
const IGV = 0.18;

// Incisos m y n: Función anónima y selección mediante el DOM.
// HTML: productos.html, cotizar.html, capacitaciones.html y contacto.html.
// Obtiene un elemento HTML mediante su identificador.
const $ = function (id) {
    return document.getElementById(id);
};

/* FUNCIONES COMUNES */

// Inciso l: Operador typeof y operadores lógicos.
// Función auxiliar que verifica si un valor es numérico.
function esNumero(v) {
    return typeof v === 'number' && !isNaN(v);
}

// Incisos l y m: Función y expresión regular.
// HTML: cotizar.html y contacto.html.
// Comprueba que una cadena contenga únicamente números.
function soloDigitos(t) {
    return t.match(/^[0-9]+$/) !== null;
}

// Incisos l y m: Función con parámetros y concatenación.
// HTML: productos.html y cotizar.html.
// Convierte los valores numéricos al formato monetario peruano.
function dinero(n) {
    return 'S/ ' + n.toFixed(2);
}

// Incisos l y m: Función y métodos de cadenas.
// HTML: productos.html, cotizar.html, capacitaciones.html y contacto.html.
// Convierte caracteres especiales en entidades HTML.
function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
        return '&#' + c.charCodeAt(0) + ';';
    });
}

// Incisos m y n: Función y manipulación del DOM.
// HTML: productos.html, cotizar.html, capacitaciones.html y contacto.html.
// Muestra los resultados de las operaciones y validaciones.
function mostrar(id, html, ok) {

    // Inciso n: Obtiene el elemento donde se mostrará el resultado.
    const c = $(id);

    // Inciso e: Aplicación de estilos CSS mediante una clase.
    c.className = 'sw-note';

    // Inciso l: Operador ternario.
    // Selecciona el color según el resultado de la operación.
    c.style.borderLeftColor = ok ? '#178a4a' : '#c0392b';

    // Inciso n: Modificación del contenido y visibilidad del elemento.
    c.innerHTML = html;
    c.hidden = false;
}

// Incisos l y m: Función con parámetros y operadores aritméticos.
// HTML: productos.html y cotizar.html.
// Calcula el subtotal, IGV y total del pedido.
function calcularPedido(precio, cantidad) {

    // Inciso l: Operador aritmético de multiplicación.
    const subtotal = precio * cantidad;

    // Inciso l: Objeto que almacena los resultados del cálculo.
    return {
        subtotal: subtotal,
        igv: subtotal * IGV,
        total: subtotal * (1 + IGV)
    };
}

// Inciso m: Estructuras repetitivas FOR anidadas.
// Inciso r: Operación de ordenamiento mediante el método burbuja.
// HTML: productos.html y capacitaciones.html.
// Ordena productos por precio e inscritos por apellido.
function burbuja(a, clave, asc) {

    // Inciso m: Primer ciclo FOR que controla las pasadas.
    for (let i = 0; i < a.length - 1; i++) {

        // Inciso m: Segundo ciclo FOR que compara elementos consecutivos.
        for (let j = 0; j < a.length - 1 - i; j++) {

            // Inciso l: Operador ternario y operadores relacionales.
            // Determina el sentido del ordenamiento.
            const cambiar = asc ?
                    clave(a[j + 1]) < clave(a[j]) :
                    clave(a[j + 1]) > clave(a[j]);

            // Inciso m: Estructura condicional IF.
            // Intercambia los elementos cuando están desordenados.
            if (cambiar) {
                const t = a[j];
                a[j] = a[j + 1];
                a[j + 1] = t;
            }
        }
    }

    // Retorna el arreglo ordenado.
    return a;
}

// Incisos l y m: Función y concatenación de cadenas.
// HTML: productos.html y cotizar.html.
// Genera el contenido HTML con los resultados económicos.
function resumenCostos(r) {
    return 'Subtotal: ' + dinero(r.subtotal) +
            '<br>IGV (18 %): ' + dinero(r.igv) +
            '<br><strong>Total: ' + dinero(r.total) + '</strong>';
}

/*
 * HTML: productos.html.
 *
 * Inciso f: Utilización de tablas HTML.
 * Inciso l: Arreglos bidimensionales y operaciones aritméticas.
 * Inciso m: Funciones, condicionales y ciclos.
 * Inciso n: DOM y propiedades de navegación.
 * Inciso r: Mostrar y ordenar productos.
 */

// Incisos m y n: Función que inicializa el catálogo de productos.
// HTML: productos.html.
function iniciarProductos() {

    // Inciso n: Selección de la tabla mediante querySelector.
    const tabla = document.querySelector('.tablaproductos');

    // Inciso m: Estructura condicional IF.
    // Verifica que la tabla exista en la página HTML.
    if (!tabla) {
        return;
    }

    // Inciso l: Arreglo inicialmente vacío.
    // Almacena filas con nombre, descripción, presentación y precio.
    const datos = [];

    // Control de excepciones mediante TRY-CATCH.
    try {

        // Inciso m: Estructura repetitiva FOR.
        // Inciso n: Propiedades de navegación rows y cells.
        // Recorre las filas y columnas de la tabla HTML.
        for (let i = 1; i < tabla.rows.length; i++) {

            const c = tabla.rows[i].cells;

            // Inciso l: Construcción de un arreglo bidimensional.
            // Método push que inserta los datos de cada producto.
            datos.push([
                c[0].textContent.trim(),
                c[1].textContent.trim(),
                c[2].textContent.trim(),
                parseFloat(c[3].textContent.replace('S/', ''))
            ]);
        }

    } catch (error) {

        // Muestra los errores de lectura en la consola del navegador.
        console.log('No se pudo leer la tabla: ' + error.message);
    }

    // Inciso n: Obtención del selector de productos.
    const lista = $('pedidoProducto');

    // Inciso m: Estructura repetitiva FOR.
    // Inciso l: Recorrido del arreglo bidimensional.
    // Inciso n: Agrega opciones dinámicamente al selector HTML.
    for (let i = 0; i < datos.length; i++) {
        lista.add(new Option(
                datos[i][0] + ' - ' + dinero(datos[i][3]), i
        ));
    }

    // Inciso l: Variable de tipo booleano.
    // Controla el orden ascendente o descendente.
    let asc = true;

    // Inciso r: OPERACIÓN ORDENAR PRODUCTOS.
    // HTML: productos.html.
    // Evento click para ordenar los productos según su precio.
    $('btnOrdenar').onclick = function () {

        // Incisos l y n: Convierte las filas HTML en un arreglo.
        // slice(1) excluye la fila del encabezado.
        const filas = Array.from(tabla.rows).slice(1);

        // Inciso m: Invocación de la función de ordenamiento burbuja.
        burbuja(filas, function (f) {
            return parseFloat(f.cells[3].textContent.replace('S/', ''));
        }, asc);

        // Inciso m: Método repetitivo FOREACH.
        // Inciso n: Propiedad parentNode y método appendChild.
        // Reorganiza las filas de la tabla según el precio.
        filas.forEach(function (f) {
            f.parentNode.appendChild(f);
        });

        // Inciso l: Operador lógico NOT.
        // Invierte el sentido del próximo ordenamiento.
        asc = !asc;

        // Incisos l y n: Operador ternario y modificación del DOM.
        this.textContent = asc ?
                'Ordenar por precio: menor a mayor' :
                'Ordenar por precio: mayor a menor';
    };

    // Incisos l, m y n: Calculadora de pedidos.
    // HTML: productos.html.
    $('btnPedido').onclick = function () {

        // Inciso l: Variables numéricas y conversión de datos.
        // Inciso n: Obtención de los valores ingresados.
        const i = parseInt(lista.value, 10),
              cant = Number($('pedidoCantidad').value);

        // Inciso m: Estructura de decisión IF, ELSE-IF y ELSE.
        // Valida el producto seleccionado y la cantidad.
        if (isNaN(i)) {
            mostrar('pedidoResultado', 'Selecciona un producto.', false);

        } else if (!Number.isSafeInteger(cant) || cant < 1) {
            mostrar('pedidoResultado', 'Ingresa una cantidad entera mayor o igual a 1.', false);

        } else {

            // Incisos l y m: Concatenación y llamadas a funciones.
            // Calcula los costos utilizando el precio del arreglo.
            let h = esc(datos[i][0]) + ' x ' + cant +
                    '<br>' + resumenCostos(calcularPedido(datos[i][3], cant));

            // Inciso l: Operador lógico AND y operadores relacionales.
            // Inciso m: Estructura condicional IF.
            // Verifica si corresponde mostrar la promoción.
            if (datos[i][0].indexOf('Casco') === 0 && cant >= 10) {
                h += '<br><strong>¡Promoción!</strong> Con 10 cascos o más llevas 1 extintor PQS gratis.';
            }

            // Inciso n: Visualización de los resultados mediante el DOM.
            mostrar('pedidoResultado', h, true);
        }
    };
}

/*
 * HTML: cotizar.html.
 *
 * Inciso d: Formularios.
 * Inciso l: Arreglos, variables y operadores.
 * Inciso m: Funciones, SWITCH-CASE, IF-ELSE y FOR.
 * Inciso n: DOM y visualización de resultados.
 */

// Inciso l: Arreglo que almacena el historial de cotizaciones.
// HTML: cotizar.html.
// Cada fila contiene producto, cantidad y total.
const COTIZACIONES = [];

// Inciso m: Función con estructura de decisión SWITCH-CASE.
// HTML: cotizar.html.
// Determina el precio según el producto seleccionado.
function precioDe(producto) {

    // Inciso l: Variable inicializada con el valor null.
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

            // Servicios cuyo precio debe coordinarse con un asesor.
            p = null;
    }

    return p;
}

// Incisos l y m: Función que compara dos arreglos unidimensionales.
// HTML: cotizar.html.
function listasIguales(a, b) {

    // Inciso m: Estructura condicional IF.
    // Comprueba si ambos arreglos tienen la misma cantidad de elementos.
    if (a.length !== b.length) {
        return false;
    }

    // Inciso m: Estructura repetitiva FOR.
    // Compara los elementos ubicados en la misma posición.
    for (let i = 0; i < a.length; i++) {

        // Inciso l: Operador de desigualdad estricta.
        if (a[i] !== b[i]) {
            return false;
        }
    }

    // Inciso l: Retorna un valor booleano.
    return true;
}

// Incisos l y m: Función que convierte texto en un arreglo unidimensional.
// HTML: cotizar.html.
function aLista(t) {

    // Método split: separa los elementos mediante comas.
    // Método map: elimina espacios externos y convierte a minúsculas.
    return t.split(',').map(function (x) {
        return x.trim().toLowerCase();

    // Método filter: elimina los elementos vacíos.
    }).filter(function (x) {
        return x !== '';
    });
}

// Incisos d, m y n: Procesamiento del formulario de cotización.
// HTML: cotizar.html.
function iniciarCotizar() {

    // Inciso n: Selección del formulario mediante el DOM.
    const form = $('formCotizar');

    // Inciso m: Estructura IF para comprobar que exista el formulario.
    if (!form) {
        return;
    }

    // Inciso n: Evento submit del formulario HTML.
    form.addEventListener('submit', function (e) {

        // Evita que se recargue la página al enviar el formulario.
        e.preventDefault();

        // Incisos l y n: Variables y entrada de datos mediante el DOM.
        const ruc = $('ruc').value.trim(),
              tel = $('telefono').value.replace(/\s/g, ''),
              prod = $('producto').value,
              cant = Number($('cantidad').value);

        // Inciso l: Variable de tipo cadena de texto.
        let error = '';

        // Inciso m: Estructuras de decisión IF y ELSE-IF.
        // Inciso l: Operadores lógicos y relacionales.
        // Valida los datos ingresados por el cliente.
        if (ruc !== '' && !(soloDigitos(ruc) && ruc.length === 11)) {
            error = 'El RUC debe tener 11 dígitos numéricos.';

        } else if (!(soloDigitos(tel) && tel.length >= 9)) {
            error = 'El teléfono debe tener al menos 9 dígitos numéricos.';

        } else if (!Number.isSafeInteger(cant) || cant < 1) {
            error = 'Indica una cantidad entera mayor o igual a 1.';
        }

        // Inciso m: Estructura condicional IF.
        // Detiene el proceso cuando existen errores.
        if (error !== '') {
            mostrar('resumenCotizacion', error, false);
            return;
        }

        // Inciso m: Invocación de la función precioDe.
        const precio = precioDe(prod);

        // Inciso l: Concatenación de cadenas y valores numéricos.
        let h = 'Solicitud de <strong>' + esc(prod) +
                '</strong> - cantidad ' + cant + '<br>';

        // Inciso m: Estructura de decisión IF-ELSE.
        // Determina si el precio puede calcularse directamente.
        if (precio === null) {

            h += 'El precio de este servicio se coordinará con un asesor.';

            // Inciso l: Inserción de una fila en el arreglo bidimensional.
            COTIZACIONES.push([prod, cant, 'A coordinar']);

        } else {

            // Incisos l y m: Cálculos mediante una función.
            const r = calcularPedido(precio, cant);

            h += resumenCostos(r);

            // Inciso l: Método push para registrar la cotización.
            COTIZACIONES.push([prod, cant, dinero(r.total)]);
        }

        // Inciso n: Generación del contenido HTML del historial.
        h += '<br><br><strong>Cotizaciones de esta sesión:</strong><ol>';

        // Inciso m: Estructura repetitiva FOR.
        // Inciso l: Recorrido del arreglo bidimensional.
        // Muestra todas las cotizaciones registradas durante la sesión.
        for (let i = 0; i < COTIZACIONES.length; i++) {

            h += '<li>' + esc(COTIZACIONES[i][0]) +
                    ' x ' + COTIZACIONES[i][1] +
                    ' - ' + COTIZACIONES[i][2] + '</li>';
        }

        // Inciso n: Visualización del historial mediante el DOM.
        mostrar('resumenCotizacion', h + '</ol>', true);
    });

    // Incisos l y m: Comparación de arreglos unidimensionales.
    // HTML: cotizar.html.
    $('btnComparar').onclick = function () {

        // Inciso l: Declaración de dos arreglos unidimensionales.
        const a = aLista($('lista1').value),
              b = aLista($('lista2').value);

        // Inciso m: Estructura de decisión IF, ELSE-IF y ELSE.
        // Comprueba si las listas son iguales.
        if (a.length === 0 || b.length === 0) {

            mostrar('resultadoListas', 'Escribe los dos listados separados por coma.', false);

        } else if (listasIguales(a, b)) {

            mostrar('resultadoListas', '<strong>Las listas son iguales.</strong>', true);

        } else {

            mostrar('resultadoListas', '<strong>Las listas NO son iguales.</strong>', false);
        }
    };
}

/*
 * HTML: capacitaciones.html.
 *
 * Inciso d: Formulario de inscripción.
 * Inciso l: Variables, objetos y arreglos.
 * Inciso m: Funciones, ciclos y estructuras de decisión.
 * Inciso n: Manipulación del DOM.
 * Inciso r: Registro, visualización y ordenamiento de inscritos.
 */

// Inciso l: Arreglo unidimensional de objetos.
// HTML: capacitaciones.html.
// Almacena los participantes inscritos durante la sesión.
const INSCRITOS = [];

// Incisos d, m y n: Función que procesa el formulario de inscripción.
// HTML: capacitaciones.html.
function iniciarCapacitaciones() {

    const form = $('formInscripcion');

    // Inciso m: Estructura condicional IF.
    if (!form) {
        return;
    }

    // Inciso n: Evento submit del formulario.
    form.addEventListener('submit', function (e) {

        e.preventDefault();

        // Inciso n: Propiedad elements del formulario HTML.
        const f = form.elements;

        // Inciso l: Declaración de un objeto.
        // Almacena los atributos del participante.
        const alumno = {
            nombre: f.nombre.value.trim(),
            apellidos: f.apellidos.value.trim(),
            correo: f.correo.value.trim().toLowerCase(),
            curso: f.curso.options[f.curso.selectedIndex].text
        };

        // Inciso l: Variable de tipo booleano.
        let repetido = false;

        // Inciso m: Estructura repetitiva FOR.
        // Recorre los inscritos para detectar registros duplicados.
        for (let i = 0; i < INSCRITOS.length; i++) {

            // Inciso l: Operadores relacionales y lógico AND.
            if (INSCRITOS[i].correo === alumno.correo &&
                    INSCRITOS[i].curso === alumno.curso) {

                repetido = true;
            }
        }

        // Inciso m: Estructura de decisión IF, ELSE-IF y ELSE.
        // Valida los datos personales y el correo electrónico.
        if (alumno.nombre === '' ||
                alumno.apellidos === '' ||
                !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(alumno.correo)) {

            mostrar('resultadoInscripcion',
                    'Completa tus nombres, apellidos y correo electrónico válido.',
                    false);

        } else if (repetido) {

            mostrar('resultadoInscripcion',
                    'Ya te registraste durante esta sesión en <strong>' +
                    esc(alumno.curso) +
                    '</strong> con ese correo.', false);

        } else {

            // Inciso l: Inserción de un objeto en un arreglo unidimensional.
            // Inciso r: Operación de registro de participantes.
            INSCRITOS.push(alumno);

            // Inciso l: Concatenación de cadenas de texto.
            let h = 'Registro de demostración guardado en esta sesión para ' +
                    esc(alumno.nombre) + ' en <strong>' +
                    esc(alumno.curso) +
                    '</strong>. No se ha enviado a un servidor.<br><br><strong>Inscritos en esta sesión (' +
                    INSCRITOS.length + '), por apellido:</strong><ol>';

            // Inciso r: Operación de ordenamiento de participantes.
            // Método slice que crea una copia del arreglo.
            // Función burbuja que ordena los objetos por apellido.
            const orden = burbuja(INSCRITOS.slice(0), function (a) {
                return a.apellidos.toLowerCase();
            }, true);

            // Inciso m: Método repetitivo FOREACH.
            // Inciso r: Generación del listado de participantes.
            orden.forEach(function (a) {

                h += '<li>' + esc(a.apellidos) +
                        ', ' + esc(a.nombre) +
                        ' - ' + esc(a.curso) + '</li>';
            });

            // Inciso n: Visualización de resultados mediante el DOM.
            mostrar('resultadoInscripcion', h + '</ol>', true);
        }
    });
}

/*
 * HTML: contacto.html.
 *
 * Inciso d: Formularios de contacto y reclamos.
 * Inciso l: Variables y operadores.
 * Inciso m: Funciones y estructuras condicionales.
 * Inciso n: Manipulación del DOM y salida de información.
 */

// Incisos d, m y n: Función que procesa consultas y reclamos.
// HTML: contacto.html.
function iniciarContacto() {

    // Inciso n: Obtención de los formularios mediante sus ID.
    const consulta = $('formContacto'),
          reclamo = $('formReclamo');

    // Inciso m: Estructura condicional IF.
    if (!consulta) {
        return;
    }

    // Inciso d: Formulario de consultas.
    // Inciso n: Evento submit del formulario HTML.
    consulta.addEventListener('submit', function (e) {

        e.preventDefault();

        // Incisos l y n: Variables y entrada de datos mediante el DOM.
        const tel = $('telefono').value.replace(/\s/g, ''),
              msg = $('mensaje').value.trim();

        // Inciso l: Operadores lógicos y relacionales.
        // Inciso m: Estructura de decisión IF, ELSE-IF y ELSE.
        // Valida el teléfono y la longitud del mensaje.
        if (tel !== '' && !(soloDigitos(tel) && tel.length >= 9)) {

            mostrar('resultadoContacto',
                    'El teléfono debe tener al menos 9 dígitos numéricos.',
                    false);

        } else if (msg.length < 10) {

            mostrar('resultadoContacto',
                    'El mensaje debe tener al menos 10 caracteres (tiene ' +
                    msg.length + ').', false);

        } else {

            // Inciso n: Salida de información mediante el DOM.
            // Muestra una vista previa de la consulta.
            mostrar('resultadoContacto',
                    'Vista previa de consulta para ' +
                    esc($('nombre').value.trim()) +
                    ' sobre «' + esc($('asunto').value.trim()) +
                    '». Esta demostración no envía mensajes al servidor.',
                    true);
        }
    });

    // Inciso d: Formulario de reclamos.
    // Inciso n: Evento submit del formulario HTML.
    reclamo.addEventListener('submit', function (e) {

        e.preventDefault();

        // Incisos l y n: Variable de tipo cadena y entrada de datos.
        const dni = $('dni').value.trim();

        // Inciso l: Operadores lógicos NOT y AND.
        // Inciso m: Estructura de decisión IF-ELSE.
        // Valida que el DNI tenga ocho dígitos numéricos.
        if (!(soloDigitos(dni) && dni.length === 8)) {

            mostrar('resultadoReclamo',
                    'El DNI debe tener 8 dígitos numéricos.', false);

        } else {

            // Inciso n: Visualización de la vista previa del reclamo.
            mostrar('resultadoReclamo',
                    'Vista previa de reclamo para ' +
                    esc($('nombreReclamo').value.trim()) +
                    ' (DNI ' + dni +
                    '). Esta demostración no envía ni guarda reclamos en un servidor.',
                    true);
        }
    });
}

/*
 * Inciso k: Integración mediante JavaScript externo.
 * Inciso m: Estructura secuencial y llamadas a funciones.
 * Cada función comprueba los elementos de su página correspondiente.
 */

// HTML: productos.html.
// Inicializa la tabla, ordenamiento y calculadora de pedidos.
iniciarProductos();

// HTML: cotizar.html.
// Inicializa las cotizaciones y comparación de arreglos.
iniciarCotizar();

// HTML: capacitaciones.html.
// Inicializa el registro y ordenamiento de participantes.
iniciarCapacitaciones();

// HTML: contacto.html.
// Inicializa la validación de consultas y reclamos.
iniciarContacto();
