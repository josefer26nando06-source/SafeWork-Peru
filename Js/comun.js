/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */

// Función anónima que obtiene un elemento HTML por su ID mediante el DOM.
const $ = function (id) {
    return document.getElementById(id);
};

// Constante numérica que representa el 18 % de IGV.
const IGV = 0.18;

// Función que convierte un número en texto con formato de moneda peruana.
function soles(n) {
    return 'S/ ' + n.toFixed(2);
}

// Función que muestra un resultado en la página y cambia su color según el estado.
function resultado(id, html, ok) {
    const c = $(id);
    c.hidden = false;

    // Operador ternario: verde para un resultado correcto y rojo para un error.
    c.style.borderLeftColor = ok ? '#178a4a' : '#c0392b';

    // Manipulación del DOM para insertar contenido HTML.
    c.innerHTML = html;
}

// Función que crea y controla el menú responsivo de navegación.
function iniciarMenu() {

    // Selección de elementos HTML mediante querySelector.
    const contenedor = document.querySelector('header .contenedor');
    const nav = document.querySelector('header nav');

    // Condicional y operador lógico OR para comprobar que existan ambos elementos.
    if (!contenedor || !nav) {
        return;
    }

    // Creación dinámica del botón del menú mediante el DOM.
    const boton = document.createElement('button');
    boton.className = 'menu-btn';
    boton.type = 'button';
    boton.setAttribute('aria-label', 'Abrir menú');
    boton.setAttribute('aria-expanded', 'false');
    boton.textContent = '☰';

    // Condicional que determina dónde insertar el botón según el nodo padre.
    if (nav.parentNode === contenedor) {
        contenedor.insertBefore(boton, nav);
    } else {
        contenedor.appendChild(boton);
    }

    // Evento click que permite abrir y cerrar el menú.
    boton.onclick = function () {

        // Manipulación de clases CSS; toggle devuelve un valor booleano.
        const abierto = nav.classList.toggle('abierto');

        // Operador ternario que cambia el icono según el estado del menú.
        boton.textContent = abierto ? '✕' : '☰';
        boton.setAttribute('aria-expanded', String(abierto));
        boton.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    };

    // Evento de teclado que permite cerrar el menú con Escape.
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && nav.classList.contains('abierto')) {
            nav.classList.remove('abierto');
            boton.textContent = '☰';
            boton.setAttribute('aria-expanded', 'false');
            boton.setAttribute('aria-label', 'Abrir menú');
            boton.focus();
        }
    });

    // Evento que cierra el menú cuando se selecciona un enlace.
    nav.addEventListener('click', function (e) {
        if (e.target.closest('a')) {
            nav.classList.remove('abierto');
            boton.textContent = '☰';
            boton.setAttribute('aria-expanded', 'false');
            boton.setAttribute('aria-label', 'Abrir menú');
        }
    });
}

// Variable que guarda la referencia a la ventana emergente activa.
let ventanaActual = null;

// Función que elimina la ventana emergente y restaura el desplazamiento.
function cerrarVentana() {
    if (ventanaActual) {
        ventanaActual.remove();
        ventanaActual = null;
        document.body.classList.remove('sin-scroll');
    }
}

// Función con parámetros que crea una ventana emergente personalizada.
function abrirVentana(titulo, contenidoHtml) {
    cerrarVentana();

    // Creación de un elemento HTML para el fondo de la ventana.
    const fondo = document.createElement('div');
    fondo.className = 'ventana-fondo';

    // Concatenación de cadenas para construir el contenido de la ventana.
    fondo.innerHTML = '<div class="ventana" role="dialog" aria-modal="true" aria-label="' + titulo + '">' +
            '<button class="ventana-cerrar" type="button" aria-label="Cerrar">✕</button>' +
            '<h3>' + titulo + '</h3>' + contenidoHtml + '</div>';

    // Evento que cierra la ventana al pulsar el fondo o el botón de cierre.
    fondo.addEventListener('click', function (e) {
        if (e.target === fondo || e.target.classList.contains('ventana-cerrar')) {
            cerrarVentana();
        }
    });

    // Inserción de la ventana en el documento mediante appendChild.
    document.body.appendChild(fondo);
    document.body.classList.add('sin-scroll');
    ventanaActual = fondo;
    fondo.querySelector('.ventana-cerrar').focus();
}

// Evento global que permite cerrar la ventana con Escape.
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        cerrarVentana();
    }
});

// Función que crea el botón para regresar al inicio de la página.
function iniciarVolverArriba() {
    const b = document.createElement('button');

    b.className = 'volver-arriba';
    b.type = 'button';
    b.setAttribute('aria-label', 'Volver arriba');
    b.textContent = '↑';

    b.onclick = function () {

        // Método del objeto window que realiza un desplazamiento suave.
        window.scrollTo({top: 0, behavior: 'smooth'});
    };

    document.body.appendChild(b);

    // Evento scroll que muestra el botón después de bajar 400 píxeles.
    window.addEventListener('scroll', function () {
        b.classList.toggle('visible', window.scrollY > 400);
    });
}

// Función que actualiza automáticamente el año del pie de página.
function iniciarAnio() {
    const a = $('anio');

    if (a) {
        a.textContent = new Date().getFullYear();
    }
}

// Constante numérica que representa el descuento del 15 %.
const DESCUENTO = 0.15;

// Objeto Date que establece la fecha de finalización de la campaña.
const FECHA_LIMITE = new Date(2026, 11, 12, 23, 59, 59);

// Arreglo unidimensional de cadenas con mensajes de seguridad industrial.
const FRASES = [
    'Un casco bien ajustado puede salvar una vida.',
    'Antes de trabajar en altura, revisa tu arnés.',
    'Conoce dónde está el extintor más cercano.',
    'La seguridad no es un gasto, es una inversión.',
    'Protege tus oídos: el daño auditivo no se revierte.'
];

// Arreglo bidimensional con nombre, precio y categoría de cada producto.
const CATALOGO = [
    ['Casco de seguridad', 25, 'cabeza'],
    ['Extintor PQS', 120, 'incendio'],
    ['Arnés de protección de caídas', 95, 'altura'],
    ['Traje especializado', 350, 'cuerpo']
];

// Función que selecciona una frase de seguridad según el día del mes.
function frasesDelDia() {
    const caja = $('fraseDia');

    if (!caja) {
        return;
    }

    // Operador módulo que obtiene un índice válido dentro del arreglo.
    const i = new Date().getDate() % FRASES.length;

    caja.textContent = '«' + FRASES[i] + '»';
}

// Función con parámetros que calcula el descuento, IGV y total de la compra.
function calcularCampania(indice, cantidad, hoy) {

    // Acceso al precio mediante los índices del arreglo bidimensional.
    const precio = CATALOGO[indice][1];

    // Operadores relacionales y AND para comprobar la vigencia de la campaña.
    const campaniaVigente = hoy <= FECHA_LIMITE && cantidad >= 1;

    // Operadores aritméticos y ternario para calcular el importe y el descuento.
    const bruto = precio * cantidad;
    const ahorro = campaniaVigente ? bruto * DESCUENTO : 0;
    const neto = bruto - ahorro;

    // Retorna un objeto con los resultados del cálculo.
    return {
        bruto: bruto,
        ahorro: ahorro,
        igv: neto * IGV,
        total: neto * (1 + IGV),
        vigente: campaniaVigente
    };
}

// Función que configura la calculadora de pedidos de la página principal.
function iniciarCalculadora() {
    const lista = $('calcProducto');

    if (!lista) {
        return;
    }

    // Ciclo for que recorre el catálogo y agrega opciones al selector.
    for (let i = 0; i < CATALOGO.length; i++) {
        lista.add(new Option(CATALOGO[i][0] + ' - ' + soles(CATALOGO[i][1]), i));
    }

    // Evento click que inicia el cálculo del presupuesto.
    $('btnCalc').onclick = function () {

        // Entrada de datos mediante el DOM y conversión a tipo numérico.
        const cant = Number($('calcCantidad').value);

        // Condicional que valida que la cantidad sea un entero positivo seguro.
        if (!Number.isSafeInteger(cant) || cant < 1) {
            resultado('calcResultado', 'Ingresa una cantidad entera mayor o igual a 1.', false);
            return;
        }

        // Conversión del índice seleccionado a un número entero.
        const i = parseInt(lista.value, 10);

        const r = calcularCampania(i, cant, new Date());

        let h = '<strong>' + CATALOGO[i][0] + '</strong> x ' + cant +
                '<br>Precio normal: ' + soles(r.bruto);

        // Estructura if-else que muestra el descuento si está vigente.
        if (r.vigente) {
            h += '<br>Descuento campaña (15 %): -' + soles(r.ahorro);
        } else {
            h += '<br>La campaña ya terminó.';
        }

        h += '<br>IGV (18 %): ' + soles(r.igv) +
                '<br><strong>Total: ' + soles(r.total) + '</strong>';

        // (m) else-if: escalas por volumen
        if (cant >= 50) {
            h += '<br>Pedido grande: solicita cotización corporativa.';
        } else if (cant >= 10) {
            h += '<br>Por volumen, pide tu cotización para un precio especial.';
        }

        resultado('calcResultado', h, true);
    };
}

// Función que inicia la cuenta regresiva de la campaña del mes.
function iniciarContador() {
    const c = $('contador');

    if (!c) {
        return;
    }

    // Función interna que calcula y muestra el tiempo restante.
    function actualizar() {
        const falta = FECHA_LIMITE - new Date();

        // Condicional que detiene el contador al terminar la campaña.
        if (falta <= 0) {
            c.textContent = 'La campaña terminó.';
            clearInterval(reloj);
            return;
        }

        // Operaciones matemáticas que convierten milisegundos en días, horas, minutos y segundos.
        const dias = Math.floor(falta / 86400000);
        const horas = Math.floor(falta % 86400000 / 3600000);
        const min = Math.floor(falta % 3600000 / 60000);
        const seg = Math.floor(falta % 60000 / 1000);

        let aviso = '';

        // Estructura if y else if que muestra avisos según los días restantes.
        if (dias <= 3) {
            aviso = ' ¡Últimos días!';
        } else if (dias <= 10) {
            aviso = ' Se acaba pronto.';
        }

        c.textContent = 'Faltan ' + dias + ' d ' + horas + ' h ' +
                min + ' min ' + seg + ' s.' + aviso;
    }

    // Temporizador que actualiza el contador cada segundo.
    const reloj = setInterval(actualizar, 1000);

    actualizar();
}

// Función que determina el saludo de acuerdo con la hora del día.
function saludoSegunHora(hora) {
    let s;

    // Estructura switch que evalúa condiciones para elegir el saludo.
    switch (true) {
        case hora < 12:
            s = 'Buenos días';
            break;

        case hora < 19:
            s = 'Buenas tardes';
            break;

        default:
            s = 'Buenas noches';
    }

    return s;
}

// Función que solicita el nombre del visitante y personaliza su saludo.
function personalizarVisita() {

    // Ventana prompt para la entrada de datos del usuario.
    let nombre = prompt('¿Cómo te llamas?');

    // Ciclo while que repite la solicitud mientras el nombre no sea válido.
    while (nombre !== null && nombre.trim().length < 2) {
        nombre = prompt('Escribe un nombre de al menos 2 letras:');
    }

    // Condicional que detecta si el usuario cancela y muestra un alert.
    if (nombre === null) {
        alert('No hay problema, puedes personalizar tu visita cuando quieras.');
        return;
    }

    nombre = nombre.trim();

    // Concatenación de cadenas y salida de información mediante el DOM.
    $('saludo').textContent = saludoSegunHora(new Date().getHours()) +
            ', ' + nombre + '. Bienvenido a SafeWork Perú.';

    // Ventana confirm que permite aceptar o rechazar la opción de recibir información.
    if (confirm('¿Quieres que te avisemos de la campaña del mes, ' + nombre + '?')) {
        alert('Esta es una demostración local. No se enviarán avisos automáticos.');

        $('saludo').textContent += ' Has seleccionado recibir información; esta demostración no registra solicitudes.';
    }
}

// Función que recomienda equipos de protección según el riesgo elegido.
function iniciarEPP() {
    const sel = $('riesgo');

    if (!sel) {
        return;
    }

    $('btnEPP').onclick = function () {

        // Arreglo unidimensional que almacena los equipos recomendados.
        let items = [];

        // Estructura switch que selecciona los equipos según el tipo de riesgo.
        switch (sel.value) {
            case 'altura':
                items = [
                    'Arnés de cuerpo completo',
                    'Línea de vida',
                    'Casco con barbiquejo'
                ];
                break;

            case 'incendio':
                items = [
                    'Extintor PQS',
                    'Extintor CO2',
                    'Traje antiflama'
                ];
                break;

            case 'ruido':
                items = [
                    'Orejeras',
                    'Tapones auditivos'
                ];
                break;

            case 'quimico':
                items = [
                    'Guantes',
                    'Protección visual',
                    'Absorbentes para derrames'
                ];
                break;

            default:
                items = [];
        }

        // Condicional que valida que se haya seleccionado un riesgo.
        if (items.length === 0) {
            resultado('eppResultado', 'Elige un tipo de riesgo.', false);
            return;
        }

        let h = 'Para <strong>' + sel.options[sel.selectedIndex].text +
                '</strong> recomendamos:<ul>';

        // Método forEach que recorre el arreglo y genera una lista HTML.
        items.forEach(function (it) {
            h += '<li>' + it + '</li>';
        });

        resultado('eppResultado', h + '</ul>', true);
    };
}

// Función que controla las imágenes del carrusel principal.
function iniciarCarrusel() {
    const carrusel = document.querySelector('.carrusel');

    if (!carrusel) {
        return;
    }

    carrusel.classList.add('js');

    // Propiedad del DOM que obtiene el primer elemento hijo del carrusel.
    let actual = carrusel.firstElementChild;

    actual.classList.add('activa');

    // Función que cambia la imagen activa mediante clases CSS.
    function ir(nodo) {
        actual.classList.remove('activa');
        actual = nodo;
        actual.classList.add('activa');
    }

    // Navegación del DOM mediante nextElementSibling para avanzar.
    function siguiente() {
        ir(actual.nextElementSibling || carrusel.firstElementChild);
    }

    // Navegación del DOM mediante previousElementSibling para retroceder.
    function anterior() {
        ir(actual.previousElementSibling || carrusel.lastElementChild);
    }

    const padre = carrusel.parentNode; // parentNode

    // Creación dinámica de los botones anterior y siguiente.
    const b1 = document.createElement('button'),
          b2 = document.createElement('button');

    b1.className = 'carrusel-btn izq';
    b1.textContent = '‹';
    b1.setAttribute('aria-label', 'Anterior');

    b2.className = 'carrusel-btn der';
    b2.textContent = '›';
    b2.setAttribute('aria-label', 'Siguiente');

    padre.appendChild(b1);
    padre.appendChild(b2);

    // Temporizador que cambia la imagen automáticamente cada cinco segundos.
    let timer = setInterval(siguiente, 5000);

    // Función que reinicia el temporizador al cambiar de imagen manualmente.
    function reiniciar() {
        clearInterval(timer);
        timer = setInterval(siguiente, 5000);
    }

    // Evento click que retrocede a la imagen anterior.
    b1.onclick = function () {
        anterior();
        reiniciar();
    };

    // Evento click que avanza a la imagen siguiente.
    b2.onclick = function () {
        siguiente();
        reiniciar();
    };
}

// Función que permite seleccionar y consultar las especialidades de la empresa.
function iniciarEspecialidades() {
    const ul = document.querySelector('.especialidad ul');
    const info = $('infoEspecialidad');

    if (!ul || !info) {
        return;
    }

    // Evento delegado que identifica la especialidad seleccionada mediante closest.
    ul.addEventListener('click', function (e) {
        const li = e.target.closest('li');

        if (!li) {
            return;
        }

        // Ciclo for que recorre los elementos hijos y elimina la selección anterior.
        for (let i = 0; i < ul.children.length; i++) {
            ul.children[i].classList.remove('seleccionado');
        } // children

        li.classList.add('seleccionado');

        // Función anónima que obtiene el nombre de una especialidad.
        const nombre = function (n) {
            return n ? n.querySelector('strong').textContent : '(ninguno)';
        };

        // Muestra la posición, el elemento anterior y el siguiente mediante el DOM.
        info.hidden = false;

        info.innerHTML = '<strong>' + nombre(li) + '</strong> (posición ' +
                (Array.from(ul.children).indexOf(li) + 1) +
                ' de ' + ul.children.length + ')<br>Anterior: ' +
                nombre(li.previousElementSibling) +
                '<br>Siguiente: ' + nombre(li.nextElementSibling);
    });
}

// Función que muestra la promoción en una ventana emergente.
function ventanaPromo() {
    abrirVentana('¡Campaña del mes!',
            '<p>15 % de descuento en tus compras hasta el <strong>12/12/2026</strong>.</p>' +
            '<a class="sw-button" href="cotizar.html">Solicitar cotización</a>');
}

// Función que configura la promoción manual y automática por sesión.
function iniciarPromo() {
    const b = $('btnPromo');

    if (!b) {
        return;
    }

    b.onclick = ventanaPromo;

    // Variable booleana que indica si ya se mostró la promoción.
    let visto = false;

    // Estructura try-catch que controla errores al acceder al almacenamiento de sesión.
    try {
        visto = sessionStorage.getItem('promoVista') === '1';
    } catch (e) {
        visto = false;
    }

    // Condicional que evita mostrar automáticamente la promoción más de una vez por sesión cuando el almacenamiento está disponible.
    if (!visto) {

        // Temporizador que muestra la promoción después de tres segundos.
        setTimeout(function () {
            ventanaPromo();

            try {
                sessionStorage.setItem('promoVista', '1');
            } catch (e) {
            }

        }, 3000);
    }
}

/* =====================================================================
 ZONA: SOLO PREGUNTAS FRECUENTES (preguntas-frecuentes.html)
 Las preguntas están escritas en el HTML con <details>; el JS las recorre y filtra.
 ===================================================================== */

// Función con switch que devuelve la descripción de la categoría seleccionada.
function descripcionCategoria(cat) { // (m) switch
    let d = '';

    switch (cat) {
        case 'Productos':
            d = 'Dudas sobre equipos de protección personal y extintores.';
            break;

        case 'Pedidos':
            d = 'Cotizaciones, precios y campañas.';
            break;

        case 'Capacitaciones':
            d = 'Cursos, inscripción y requisitos.';
            break;

        case 'Normativa':
            d = 'Normas técnicas y reclamos.';
            break;

        default:
            d = 'Todas las preguntas frecuentes.';
    }

    return d;
}

// Función que configura el buscador y los filtros de preguntas frecuentes.
function iniciarFaq() {
    const lista = $('listaFaq');

    if (!lista) {
        return;
    }

    const buscador = $('buscarFaq');
    const selector = $('categoriaFaq');

    // Función interna que filtra las preguntas por texto y categoría.
    function filtrar() {

        // Métodos de cadenas que eliminan espacios externos y convierten el texto a minúsculas.
        const texto = buscador.value.trim().toLowerCase();
        const cat = selector.value;

        // Variable numérica que cuenta las preguntas encontradas.
        let mostradas = 0;

        // Ciclo for que recorre las preguntas y sus respuestas.
        for (let i = 0; i < lista.children.length; i++) {
            const item = lista.children[i];

            // Propiedades del DOM que permiten obtener el texto de los elementos hijos.
            const pregunta = item.firstElementChild.textContent.toLowerCase();
            const respuesta = item.lastElementChild.textContent.toLowerCase();

            // Operadores lógicos y relacionales que comparan la categoría y el texto buscado.
            const okCat = cat === 'Todas' || item.dataset.cat === cat;

            const okTexto = texto === '' || pregunta.includes(texto) ||
                    respuesta.includes(texto);

            // Operadores AND y NOT que controlan la visibilidad de cada pregunta.
            item.hidden = !(okCat && okTexto);

            if (okCat && okTexto) {
                mostradas++;
            }
        }

        // Actualización del contador, aviso y descripción mediante el DOM.
        $('conteoFaq').textContent = 'Mostrando ' + mostradas +
                ' de ' + lista.children.length + ' preguntas';

        $('sinResultados').hidden = mostradas !== 0;

        $('descCategoria').textContent = descripcionCategoria(cat);
    }

    // Función que expande o contrae todas las preguntas visibles mediante forEach.
    function cambiarTodas(abrir) {
        lista.querySelectorAll('.faq-item').forEach(function (item) {
            if (!item.hidden) {
                item.open = abrir;
            }
        });
    }

    // Eventos input y change que actualizan los filtros en tiempo real.
    buscador.addEventListener('input', filtrar);
    selector.addEventListener('change', filtrar);

    // Evento del botón para expandir todas las preguntas visibles.
    $('btnAbrirTodas').onclick = function () {
        cambiarTodas(true);
    };

    // Evento del botón para contraer todas las preguntas visibles.
    $('btnCerrarTodas').onclick = function () {
        cambiarTodas(false);
    };

    // Evento que abre una ventana de ayuda con acceso a Contacto.
    $('btnAyuda').onclick = function () {
        abrirVentana('¿Necesitas más ayuda?',
                '<p>Escríbenos y un asesor te responderá.</p><a class="sw-button" href="contacto.html">Ir a Contacto</a>');
    };

    filtrar();
}

// Llamadas a las funciones que inicializan las herramientas del sitio web.
iniciarMenu();
iniciarVolverArriba();
iniciarAnio();
frasesDelDia();
iniciarCalculadora();
iniciarContador();
iniciarEPP();
iniciarCarrusel();
iniciarEspecialidades();
iniciarPromo();
iniciarFaq();

// Condicional que asigna el evento de personalización si el botón existe.
if ($('btnSaludo')) {
    $('btnSaludo').onclick = personalizarVisita;
}
