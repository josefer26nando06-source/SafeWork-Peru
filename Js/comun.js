/*
 * TERCERA ENTREGA - JAVASCRIPT
 * Archivo: comun.js
 * HTML: principal.html y preguntas-frecuentes.html.
 *
 * Inciso k: Personalización mediante JavaScript externo.
 * Inciso l: Variables, constantes, arreglos y operadores.
 * Inciso m: Estructuras de control, ciclos, funciones,
 *           métodos de entrada y salida.
 * Inciso n: DOM y propiedades de navegación.
 * Inciso o: Menús responsivos y ventanas flotantes.
 */

// Incisos m y n: Función anónima y selección de elementos mediante el DOM.
// HTML: principal.html y preguntas-frecuentes.html.
const $ = function (id) {
    return document.getElementById(id);
};

// Inciso l: Constante de tipo numérico.
// HTML: principal.html.
// Almacena el porcentaje del IGV.
const IGV = 0.18;

// Incisos l y m: Función con parámetro y concatenación de cadenas.
// HTML: principal.html.
// Convierte un número al formato monetario peruano.
function soles(n) {
    return 'S/ ' + n.toFixed(2);
}

// Incisos m y n: Función y manipulación del DOM.
// HTML: principal.html.
// Muestra los resultados de la calculadora y recomendaciones.
function resultado(id, html, ok) {
    const c = $(id);
    c.hidden = false;

    // Inciso l: Operador ternario.
    // Selecciona el color según el estado del resultado.
    c.style.borderLeftColor = ok ? '#178a4a' : '#c0392b';

    // Inciso n: Inserción de contenido HTML mediante innerHTML.
    c.innerHTML = html;
}

// Inciso o: Barra de navegación y menú responsivo.
// HTML: principal.html y preguntas-frecuentes.html.
// Permite abrir y cerrar el menú en dispositivos móviles.
function iniciarMenu() {

    // Inciso n: Selección de elementos mediante querySelector.
    const contenedor = document.querySelector('header .contenedor');
    const nav = document.querySelector('header nav');

    // Incisos l y m: Operadores lógicos NOT, OR y estructura if.
    if (!contenedor || !nav) {
        return;
    }

    // Inciso n: Creación dinámica de elementos HTML.
    const boton = document.createElement('button');

    // Inciso o: Configuración del botón del menú responsivo.
    boton.className = 'menu-btn';
    boton.type = 'button';
    boton.setAttribute('aria-label', 'Abrir menú');
    boton.setAttribute('aria-expanded', 'false');
    boton.textContent = '☰';

    // Inciso m: Estructura de decisión if-else.
    // Inciso n: Navegación mediante parentNode.
    if (nav.parentNode === contenedor) {
        contenedor.insertBefore(boton, nav);
    } else {
        contenedor.appendChild(boton);
    }

    // Inciso o: Evento click para abrir y cerrar el menú.
    boton.onclick = function () {

        // Inciso l: Constante de tipo booleano.
        // Inciso n: Manipulación de clases CSS mediante classList.
        const abierto = nav.classList.toggle('abierto');

        // Inciso l: Operador ternario.
        // Cambia el icono y los atributos según el estado del menú.
        boton.textContent = abierto ? '✕' : '☰';
        boton.setAttribute('aria-expanded', String(abierto));
        boton.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    };

    // Incisos m y o: Evento de teclado y estructura condicional.
    // Cierra el menú mediante la tecla Escape.
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && nav.classList.contains('abierto')) {
            nav.classList.remove('abierto');
            boton.textContent = '☰';
            boton.setAttribute('aria-expanded', 'false');
            boton.setAttribute('aria-label', 'Abrir menú');
            boton.focus();
        }
    });

    // Incisos n y o: Evento de navegación mediante enlaces.
    // Cierra el menú al seleccionar una opción.
    nav.addEventListener('click', function (e) {
        if (e.target.closest('a')) {
            nav.classList.remove('abierto');
            boton.textContent = '☰';
            boton.setAttribute('aria-expanded', 'false');
            boton.setAttribute('aria-label', 'Abrir menú');
        }
    });
}

// Inciso l: Variable inicializada con el valor null.
// HTML: principal.html y preguntas-frecuentes.html.
// Almacena la referencia a la ventana flotante activa.
let ventanaActual = null;

// Incisos m y o: Función para cerrar ventanas flotantes.
// HTML: principal.html y preguntas-frecuentes.html.
function cerrarVentana() {
    if (ventanaActual) {

        // Inciso n: Eliminación de elementos mediante el DOM.
        ventanaActual.remove();
        ventanaActual = null;
        document.body.classList.remove('sin-scroll');
    }
}

// Inciso o: Ventana flotante mediante HTML, CSS y JavaScript.
// HTML: principal.html y preguntas-frecuentes.html.
// Muestra promociones y mensajes de ayuda.
function abrirVentana(titulo, contenidoHtml) {
    cerrarVentana();

    // Inciso n: Creación dinámica del fondo de la ventana.
    const fondo = document.createElement('div');
    fondo.className = 'ventana-fondo';

    // Inciso l: Concatenación de cadenas de texto.
    // Inciso n: Inserción de contenido mediante innerHTML.
    // Inciso o: Estructura HTML de la ventana flotante.
    fondo.innerHTML = '<div class="ventana" role="dialog" aria-modal="true" aria-label="' + titulo + '">' +
            '<button class="ventana-cerrar" type="button" aria-label="Cerrar">✕</button>' +
            '<h3>' + titulo + '</h3>' + contenidoHtml + '</div>';

    // Incisos m y o: Evento click y estructura condicional.
    // Permite cerrar la ventana mediante el botón o el fondo.
    fondo.addEventListener('click', function (e) {
        if (e.target === fondo || e.target.classList.contains('ventana-cerrar')) {
            cerrarVentana();
        }
    });

    // Inciso n: Inserción de elementos mediante appendChild.
    document.body.appendChild(fondo);
    document.body.classList.add('sin-scroll');
    ventanaActual = fondo;
    fondo.querySelector('.ventana-cerrar').focus();
}

// Inciso o: Evento de teclado para cerrar ventanas flotantes.
// HTML: principal.html y preguntas-frecuentes.html.
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        cerrarVentana();
    }
});

// Incisos m y n: Función y propiedades de navegación.
// HTML: principal.html y preguntas-frecuentes.html.
// Crea un botón para regresar a la parte superior de la página.
function iniciarVolverArriba() {
    const b = document.createElement('button');

    b.className = 'volver-arriba';
    b.type = 'button';
    b.setAttribute('aria-label', 'Volver arriba');
    b.textContent = '↑';

    // Inciso n: Método de navegación window.scrollTo.
    b.onclick = function () {
        window.scrollTo({top: 0, behavior: 'smooth'});
    };

    document.body.appendChild(b);

    // Inciso n: Propiedad de navegación window.scrollY.
    // Muestra el botón después de desplazarse 400 píxeles.
    window.addEventListener('scroll', function () {
        b.classList.toggle('visible', window.scrollY > 400);
    });
}

// Incisos m y n: Función y manipulación del DOM.
// HTML: principal.html y preguntas-frecuentes.html.
// Actualiza automáticamente el año del pie de página.
function iniciarAnio() {
    const a = $('anio');

    if (a) {
        a.textContent = new Date().getFullYear();
    }
}

// Inciso l: Constante de tipo numérico.
// HTML: principal.html.
// Representa el descuento del 15 % de la campaña.
const DESCUENTO = 0.15;

// Inciso l: Constante que almacena un objeto Date.
// HTML: principal.html.
// Establece la fecha de finalización de la promoción.
const FECHA_LIMITE = new Date(2026, 11, 12, 23, 59, 59);

// Inciso l: Arreglo unidimensional de cadenas de texto.
// HTML: principal.html.
// Almacena mensajes relacionados con la seguridad industrial.
const FRASES = [
    'Un casco bien ajustado puede salvar una vida.',
    'Antes de trabajar en altura, revisa tu arnés.',
    'Conoce dónde está el extintor más cercano.',
    'La seguridad no es un gasto, es una inversión.',
    'Protege tus oídos: el daño auditivo no se revierte.'
];

// Inciso l: Arreglo bidimensional.
// HTML: principal.html.
// Almacena el nombre, precio y categoría de cada producto.
const CATALOGO = [
    ['Casco de seguridad', 25, 'cabeza'],
    ['Extintor PQS', 120, 'incendio'],
    ['Arnés de protección de caídas', 95, 'altura'],
    ['Traje especializado', 350, 'cuerpo']
];

// Incisos m y n: Función y visualización de resultados.
// HTML: principal.html.
// Selecciona una frase de seguridad según el día del mes.
function frasesDelDia() {
    const caja = $('fraseDia');

    if (!caja) {
        return;
    }

    // Inciso l: Operador aritmético módulo (%).
    // Obtiene un índice válido dentro del arreglo unidimensional.
    const i = new Date().getDate() % FRASES.length;

    // Inciso n: Salida de información mediante textContent.
    caja.textContent = '«' + FRASES[i] + '»';
}

// Incisos l y m: Función con parámetros y estructura secuencial.
// HTML: principal.html.
// Calcula el precio, descuento, IGV y total de la compra.
function calcularCampania(indice, cantidad, hoy) {

    // Inciso l: Acceso a un arreglo bidimensional mediante índices.
    const precio = CATALOGO[indice][1];

    // Inciso l: Operadores relacionales y lógico AND (&&).
    // Comprueba la vigencia de la campaña y la cantidad.
    const campaniaVigente = hoy <= FECHA_LIMITE && cantidad >= 1;

    // Inciso l: Operadores aritméticos y operador ternario.
    const bruto = precio * cantidad;
    const ahorro = campaniaVigente ? bruto * DESCUENTO : 0;
    const neto = bruto - ahorro;

    // Inciso l: Retorna un objeto con los resultados del cálculo.
    return {
        bruto: bruto,
        ahorro: ahorro,
        igv: neto * IGV,
        total: neto * (1 + IGV),
        vigente: campaniaVigente
    };
}

// Incisos l, m y n: Procesamiento y visualización de resultados.
// HTML: principal.html.
// Configura la calculadora con el descuento de la campaña.
function iniciarCalculadora() {
    const lista = $('calcProducto');

    if (!lista) {
        return;
    }

    // Inciso m: Estructura repetitiva FOR.
    // Inciso l: Recorrido de un arreglo bidimensional.
    // Inciso n: Agrega opciones al selector HTML.
    for (let i = 0; i < CATALOGO.length; i++) {
        lista.add(new Option(CATALOGO[i][0] + ' - ' + soles(CATALOGO[i][1]), i));
    }

    // Inciso m: Evento click y función anónima.
    $('btnCalc').onclick = function () {

        // Incisos l y n: Entrada de datos y conversión numérica.
        const cant = Number($('calcCantidad').value);

        // Incisos l y m: Operadores lógicos y estructura IF.
        // Valida que la cantidad ingresada sea un entero positivo seguro.
        if (!Number.isSafeInteger(cant) || cant < 1) {
            resultado('calcResultado', 'Ingresa una cantidad entera mayor o igual a 1.', false);
            return;
        }

        // Inciso l: Conversión de una cadena a número entero.
        const i = parseInt(lista.value, 10);

        // Inciso m: Invocación de una función con parámetros.
        const r = calcularCampania(i, cant, new Date());

        // Inciso l: Concatenación de cadenas de texto.
        let h = '<strong>' + CATALOGO[i][0] + '</strong> x ' + cant +
                '<br>Precio normal: ' + soles(r.bruto);

        // Inciso m: Estructura de decisión IF-ELSE.
        // Determina si corresponde aplicar el descuento.
        if (r.vigente) {
            h += '<br>Descuento campaña (15 %): -' + soles(r.ahorro);
        } else {
            h += '<br>La campaña ya terminó.';
        }

        h += '<br>IGV (18 %): ' + soles(r.igv) +
                '<br><strong>Total: ' + soles(r.total) + '</strong>';

        // Inciso m: Estructura de decisión IF y ELSE-IF.
        // Clasifica los pedidos según la cantidad solicitada.
        if (cant >= 50) {
            h += '<br>Pedido grande: solicita cotización corporativa.';
        } else if (cant >= 10) {
            h += '<br>Por volumen, pide tu cotización para un precio especial.';
        }

        // Inciso n: Visualización del resultado en el navegador.
        resultado('calcResultado', h, true);
    };
}

// Incisos l, m y n: Operaciones, funciones y visualización.
// HTML: principal.html.
// Muestra una cuenta regresiva de la campaña del mes.
function iniciarContador() {
    const c = $('contador');

    if (!c) {
        return;
    }

    // Inciso m: Función interna que actualiza el tiempo restante.
    function actualizar() {

        // Inciso l: Operador aritmético de resta.
        const falta = FECHA_LIMITE - new Date();

        // Inciso m: Estructura condicional IF.
        // Finaliza el contador cuando termina la promoción.
        if (falta <= 0) {
            c.textContent = 'La campaña terminó.';
            clearInterval(reloj);
            return;
        }

        // Inciso l: Operadores aritméticos de división y módulo.
        // Convierte los milisegundos en días, horas, minutos y segundos.
        const dias = Math.floor(falta / 86400000);
        const horas = Math.floor(falta % 86400000 / 3600000);
        const min = Math.floor(falta % 3600000 / 60000);
        const seg = Math.floor(falta % 60000 / 1000);

        // Inciso l: Variable de tipo cadena de texto.
        let aviso = '';

        // Inciso m: Estructura de decisión IF y ELSE-IF.
        // Muestra avisos según los días restantes.
        if (dias <= 3) {
            aviso = ' ¡Últimos días!';
        } else if (dias <= 10) {
            aviso = ' Se acaba pronto.';
        }

        // Incisos l y n: Concatenación y salida mediante el DOM.
        c.textContent = 'Faltan ' + dias + ' d ' + horas + ' h ' +
                min + ' min ' + seg + ' s.' + aviso;
    }

    // Inciso m: Temporizador setInterval.
    // Ejecuta la función actualizar cada segundo.
    const reloj = setInterval(actualizar, 1000);

    actualizar();
}

// Inciso m: Función y estructura de decisión SWITCH-CASE.
// HTML: principal.html.
// Selecciona el saludo según la hora del día.
function saludoSegunHora(hora) {
    let s;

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

// Inciso m: Métodos de entrada y salida PROMPT, CONFIRM y ALERT.
// HTML: principal.html.
// Permite personalizar el saludo del visitante.
function personalizarVisita() {

    // Inciso m: Método de entrada prompt.
    // Solicita el nombre del usuario.
    let nombre = prompt('¿Cómo te llamas?');

    // Inciso m: Estructura repetitiva WHILE.
    // Inciso l: Operadores lógicos y relacionales.
    // Repite la solicitud mientras el nombre no sea válido.
    while (nombre !== null && nombre.trim().length < 2) {
        nombre = prompt('Escribe un nombre de al menos 2 letras:');
    }

    // Inciso m: Estructura IF y método de salida alert.
    if (nombre === null) {
        alert('No hay problema, puedes personalizar tu visita cuando quieras.');
        return;
    }

    nombre = nombre.trim();

    // Inciso l: Concatenación de cadenas.
    // Inciso n: Salida de información mediante el DOM.
    $('saludo').textContent = saludoSegunHora(new Date().getHours()) +
            ', ' + nombre + '. Bienvenido a SafeWork Perú.';

    // Inciso m: Método de entrada confirm.
    // Permite aceptar o rechazar una opción.
    if (confirm('¿Quieres que te avisemos de la campaña del mes, ' + nombre + '?')) {

        // Inciso m: Método de salida alert.
        alert('Esta es una demostración local. No se enviarán avisos automáticos.');

        $('saludo').textContent += ' Has seleccionado recibir información; esta demostración no registra solicitudes.';
    }
}

// Incisos l, m y n: Arreglos, estructuras de control y DOM.
// HTML: principal.html.
// Recomienda equipos de protección según el riesgo seleccionado.
function iniciarEPP() {
    const sel = $('riesgo');

    if (!sel) {
        return;
    }

    $('btnEPP').onclick = function () {

        // Inciso l: Arreglo unidimensional.
        // Almacena los equipos recomendados.
        let items = [];

        // Inciso m: Estructura de decisión SWITCH-CASE.
        // Selecciona los equipos según el tipo de riesgo laboral.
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

        // Inciso m: Estructura condicional IF.
        // Valida que el usuario haya seleccionado un riesgo.
        if (items.length === 0) {
            resultado('eppResultado', 'Elige un tipo de riesgo.', false);
            return;
        }

        // Incisos l y n: Concatenación y obtención de datos del selector.
        let h = 'Para <strong>' + sel.options[sel.selectedIndex].text +
                '</strong> recomendamos:<ul>';

        // Inciso m: Método repetitivo FOREACH.
        // Recorre el arreglo unidimensional y genera una lista HTML.
        items.forEach(function (it) {
            h += '<li>' + it + '</li>';
        });

        // Inciso n: Salida de información en el navegador.
        resultado('eppResultado', h + '</ul>', true);
    };
}

// Inciso k: Personalización del contenido multimedia con JavaScript.
// Inciso n: DOM y propiedades de navegación.
// HTML: principal.html.
// Controla las imágenes del carrusel principal.
function iniciarCarrusel() {
    const carrusel = document.querySelector('.carrusel');

    if (!carrusel) {
        return;
    }

    carrusel.classList.add('js');

    // Inciso n: Propiedad de navegación firstElementChild.
    // Obtiene el primer elemento hijo del carrusel.
    let actual = carrusel.firstElementChild;

    actual.classList.add('activa');

    // Incisos m y n: Función y modificación de clases CSS.
    // Cambia la imagen activa del carrusel.
    function ir(nodo) {
        actual.classList.remove('activa');
        actual = nodo;
        actual.classList.add('activa');
    }

    // Inciso n: Propiedades de navegación del DOM.
    // nextElementSibling: obtiene el siguiente elemento hermano.
    // firstElementChild: regresa a la primera imagen.
    function siguiente() {
        ir(actual.nextElementSibling || carrusel.firstElementChild);
    }

    // Inciso n: Propiedades de navegación del DOM.
    // previousElementSibling: obtiene el elemento hermano anterior.
    // lastElementChild: obtiene la última imagen.
    function anterior() {
        ir(actual.previousElementSibling || carrusel.lastElementChild);
    }

    // Inciso n: Propiedad parentNode.
    // Obtiene el elemento padre del carrusel.
    const padre = carrusel.parentNode;

    // Inciso n: Creación dinámica de botones mediante el DOM.
    const b1 = document.createElement('button'),
          b2 = document.createElement('button');

    b1.className = 'carrusel-btn izq';
    b1.textContent = '‹';
    b1.setAttribute('aria-label', 'Anterior');

    b2.className = 'carrusel-btn der';
    b2.textContent = '›';
    b2.setAttribute('aria-label', 'Siguiente');

    // Inciso n: Inserción de elementos hijos mediante appendChild.
    padre.appendChild(b1);
    padre.appendChild(b2);

    // Inciso m: Temporizador setInterval.
    // Cambia automáticamente la imagen cada cinco segundos.
    let timer = setInterval(siguiente, 5000);

    // Inciso m: Función que reinicia el temporizador.
    function reiniciar() {
        clearInterval(timer);
        timer = setInterval(siguiente, 5000);
    }

    // Incisos m y n: Evento click para navegar a la imagen anterior.
    b1.onclick = function () {
        anterior();
        reiniciar();
    };

    // Incisos m y n: Evento click para navegar a la imagen siguiente.
    b2.onclick = function () {
        siguiente();
        reiniciar();
    };
}

// Inciso n: DOM y propiedades de navegación.
// HTML previsto: principal.html.
// Permite consultar la posición de las especialidades.
// Requiere que exista el elemento infoEspecialidad en el HTML.
function iniciarEspecialidades() {
    const ul = document.querySelector('.especialidad ul');
    const info = $('infoEspecialidad');

    // Incisos l y m: Operadores lógicos y estructura IF.
    if (!ul || !info) {
        return;
    }

    // Inciso n: Evento delegado y método closest.
    // Identifica la especialidad seleccionada.
    ul.addEventListener('click', function (e) {
        const li = e.target.closest('li');

        if (!li) {
            return;
        }

        // Inciso m: Estructura repetitiva FOR.
        // Inciso n: Propiedad de navegación children.
        // Recorre los elementos hijos y elimina la selección anterior.
        for (let i = 0; i < ul.children.length; i++) {
            ul.children[i].classList.remove('seleccionado');
        }

        li.classList.add('seleccionado');

        // Incisos l y m: Función anónima y operador ternario.
        const nombre = function (n) {
            return n ? n.querySelector('strong').textContent : '(ninguno)';
        };

        // Inciso n: Propiedades de navegación del DOM.
        // children: obtiene los elementos hijos.
        // previousElementSibling: obtiene la especialidad anterior.
        // nextElementSibling: obtiene la especialidad siguiente.
        info.hidden = false;

        info.innerHTML = '<strong>' + nombre(li) + '</strong> (posición ' +
                (Array.from(ul.children).indexOf(li) + 1) +
                ' de ' + ul.children.length + ')<br>Anterior: ' +
                nombre(li.previousElementSibling) +
                '<br>Siguiente: ' + nombre(li.nextElementSibling);
    });
}

// Inciso o: Ventana flotante de promoción.
// HTML: principal.html.
// Muestra el descuento y un enlace hacia cotizar.html.
function ventanaPromo() {
    abrirVentana('¡Campaña del mes!',
            '<p>15 % de descuento en tus compras hasta el <strong>12/12/2026</strong>.</p>' +
            '<a class="sw-button" href="cotizar.html">Solicitar cotización</a>');
}

// Incisos m y o: Funciones, condicionales y ventanas flotantes.
// HTML: principal.html.
// Configura la aparición manual y automática de la promoción.
function iniciarPromo() {
    const b = $('btnPromo');

    if (!b) {
        return;
    }

    // Inciso o: Evento para abrir la ventana flotante.
    b.onclick = ventanaPromo;

    // Inciso l: Variable de tipo booleano.
    let visto = false;

    // Control de excepciones mediante TRY-CATCH.
    // sessionStorage almacena temporalmente el estado de la promoción.
    try {
        visto = sessionStorage.getItem('promoVista') === '1';
    } catch (e) {
        visto = false;
    }

    // Inciso m: Estructura condicional IF.
    // Comprueba si la promoción ya fue mostrada durante la sesión.
    if (!visto) {

        // Incisos m y o: Temporizador para abrir una ventana flotante.
        // Muestra automáticamente la promoción después de tres segundos.
        setTimeout(function () {
            ventanaPromo();

            try {
                sessionStorage.setItem('promoVista', '1');
            } catch (e) {
            }

        }, 3000);
    }
}

/*
 * TERCERA ENTREGA - PREGUNTAS FRECUENTES
 * HTML: preguntas-frecuentes.html.
 *
 * Inciso l: Variables y operadores.
 * Inciso m: Estructuras de control y funciones.
 * Inciso n: DOM y propiedades de navegación.
 * Inciso o: Ventanas flotantes.
 */

// Inciso m: Función con estructura SWITCH-CASE.
// HTML: preguntas-frecuentes.html.
// Devuelve una descripción según la categoría seleccionada.
function descripcionCategoria(cat) {

    // Inciso l: Variable de tipo cadena de texto.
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

// Incisos m y n: Funciones, estructuras de control y DOM.
// HTML: preguntas-frecuentes.html.
// Implementa el buscador y los filtros de preguntas frecuentes.
function iniciarFaq() {
    const lista = $('listaFaq');

    if (!lista) {
        return;
    }

    // Inciso n: Obtención de los elementos HTML mediante sus ID.
    const buscador = $('buscarFaq');
    const selector = $('categoriaFaq');

    // Inciso m: Función que filtra las preguntas frecuentes.
    function filtrar() {

        // Inciso l: Variables de tipo cadena de texto.
        // Inciso n: Entrada de datos mediante elementos HTML.
        const texto = buscador.value.trim().toLowerCase();
        const cat = selector.value;

        // Inciso l: Variable numérica utilizada como contador.
        let mostradas = 0;

        // Inciso m: Estructura repetitiva FOR.
        // Inciso n: Propiedad children.
        // Recorre todas las preguntas frecuentes.
        for (let i = 0; i < lista.children.length; i++) {
            const item = lista.children[i];

            // Inciso n: Propiedades de navegación del DOM.
            // firstElementChild: obtiene la pregunta.
            // lastElementChild: obtiene la respuesta.
            const pregunta = item.firstElementChild.textContent.toLowerCase();
            const respuesta = item.lastElementChild.textContent.toLowerCase();

            // Inciso l: Operadores relacionales y lógico OR.
            // Comprueba si la categoría coincide con la seleccionada.
            const okCat = cat === 'Todas' || item.dataset.cat === cat;

            // Inciso l: Operadores lógicos y variables booleanas.
            // Busca coincidencias en la pregunta o respuesta.
            const okTexto = texto === '' || pregunta.includes(texto) ||
                    respuesta.includes(texto);

            // Inciso l: Operadores lógicos NOT y AND.
            // Inciso n: Modificación de la visibilidad del elemento.
            item.hidden = !(okCat && okTexto);

            // Inciso m: Estructura condicional IF.
            // Inciso l: Operador de incremento.
            if (okCat && okTexto) {
                mostradas++;
            }
        }

        // Incisos l y n: Concatenación y visualización de resultados.
        $('conteoFaq').textContent = 'Mostrando ' + mostradas +
                ' de ' + lista.children.length + ' preguntas';

        // Incisos l y n: Operador relacional y propiedad hidden.
        $('sinResultados').hidden = mostradas !== 0;

        // Inciso n: Actualización de la descripción mediante el DOM.
        $('descCategoria').textContent = descripcionCategoria(cat);
    }

    // Inciso m: Función y método repetitivo FOREACH.
    // Inciso n: Manipulación de elementos HTML.
    // Expande o contrae todas las preguntas visibles.
    function cambiarTodas(abrir) {
        lista.querySelectorAll('.faq-item').forEach(function (item) {
            if (!item.hidden) {
                item.open = abrir;
            }
        });
    }

    // Incisos m y n: Eventos input y change.
    // Actualizan automáticamente el filtro de preguntas.
    buscador.addEventListener('input', filtrar);
    selector.addEventListener('change', filtrar);

    // Inciso m: Evento click y llamada a una función.
    // Expande todas las preguntas visibles.
    $('btnAbrirTodas').onclick = function () {
        cambiarTodas(true);
    };

    // Inciso m: Evento click y llamada a una función.
    // Contrae todas las preguntas visibles.
    $('btnCerrarTodas').onclick = function () {
        cambiarTodas(false);
    };

    // Inciso o: Ventana flotante de ayuda.
    // HTML: preguntas-frecuentes.html.
    // Proporciona un enlace hacia contacto.html.
    $('btnAyuda').onclick = function () {
        abrirVentana('¿Necesitas más ayuda?',
                '<p>Escríbenos y un asesor te responderá.</p><a class="sw-button" href="contacto.html">Ir a Contacto</a>');
    };

    filtrar();
}

/*
 * Incisos k y m: Integración del JavaScript externo y
 * ejecución secuencial de funciones.
 *
 * Cada función comprueba los elementos que necesita
 * para trabajar en la página HTML correspondiente.
 */

// Inciso o: Menú responsivo.
// HTML: principal.html y preguntas-frecuentes.html.
iniciarMenu();

// Inciso n: Navegación hacia la parte superior.
// HTML: principal.html y preguntas-frecuentes.html.
iniciarVolverArriba();

// Inciso n: Actualización del año mediante el DOM.
// HTML: principal.html y preguntas-frecuentes.html.
iniciarAnio();

// Incisos l y n: Arreglo unidimensional y salida de datos.
// HTML: principal.html.
frasesDelDia();

// Incisos l, m y n: Calculadora de pedidos.
// HTML: principal.html.
iniciarCalculadora();

// Incisos l, m y n: Cuenta regresiva de la campaña.
// HTML: principal.html.
iniciarContador();

// Incisos l, m y n: Recomendaciones de equipos de protección.
// HTML: principal.html.
iniciarEPP();

// Incisos k y n: Carrusel de imágenes.
// HTML: principal.html.
iniciarCarrusel();

// Inciso n: Navegación entre elementos del DOM.
// HTML previsto: principal.html.
iniciarEspecialidades();

// Inciso o: Ventana flotante de promoción.
// HTML: principal.html.
iniciarPromo();

// Incisos m y n: Buscador y filtros de preguntas frecuentes.
// HTML: preguntas-frecuentes.html.
iniciarFaq();

// Inciso m: Condicional y métodos de entrada y salida.
// HTML: principal.html.
// Activa la personalización mediante prompt, confirm y alert.
if ($('btnSaludo')) {
    $('btnSaludo').onclick = personalizarVisita;
}
