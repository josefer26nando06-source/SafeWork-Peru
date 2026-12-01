/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */
const $ = function (id) {
    return document.getElementById(id);
};
const IGV = 0.18;

function soles(n) {
    return 'S/ ' + n.toFixed(2);
}
function resultado(id, html, ok) {
    const c = $(id);
    c.hidden = false;
    c.style.borderLeftColor = ok ? '#178a4a' : '#c0392b';
    c.innerHTML = html;
}
function iniciarMenu() {
    const contenedor = document.querySelector('header .contenedor');
    const nav = document.querySelector('header nav');
    if (!contenedor || !nav) {
        return;
    }
    const boton = document.createElement('button');
    boton.className = 'menu-btn';
    boton.type = 'button';
    boton.setAttribute('aria-label', 'Abrir menú');
    boton.setAttribute('aria-expanded', 'false');
    boton.textContent = '☰';
    if (nav.parentNode === contenedor) {
        contenedor.insertBefore(boton, nav);
    } else {
        contenedor.appendChild(boton);
    }
    boton.onclick = function () {
        const abierto = nav.classList.toggle('abierto');
        boton.textContent = abierto ? '✕' : '☰';
        boton.setAttribute('aria-expanded', String(abierto));
        boton.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    };
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && nav.classList.contains('abierto')) {
            nav.classList.remove('abierto');
            boton.textContent = '☰';
            boton.setAttribute('aria-expanded', 'false');
            boton.setAttribute('aria-label', 'Abrir menú');
            boton.focus();
        }
    });
    nav.addEventListener('click', function (e) {
        if (e.target.closest('a')) {
            nav.classList.remove('abierto');
            boton.textContent = '☰';
            boton.setAttribute('aria-expanded', 'false');
            boton.setAttribute('aria-label', 'Abrir menú');
        }
    });
}
let ventanaActual = null;
function cerrarVentana() {
    if (ventanaActual) {
        ventanaActual.remove();
        ventanaActual = null;
        document.body.classList.remove('sin-scroll');
    }
}
function abrirVentana(titulo, contenidoHtml) {
    cerrarVentana();
    const fondo = document.createElement('div');
    fondo.className = 'ventana-fondo';
    fondo.innerHTML = '<div class="ventana" role="dialog" aria-modal="true" aria-label="' + titulo + '">' +
            '<button class="ventana-cerrar" type="button" aria-label="Cerrar">✕</button>' +
            '<h3>' + titulo + '</h3>' + contenidoHtml + '</div>';
    fondo.addEventListener('click', function (e) {
        if (e.target === fondo || e.target.classList.contains('ventana-cerrar')) {
            cerrarVentana();
        }
    });
    document.body.appendChild(fondo);
    document.body.classList.add('sin-scroll');
    ventanaActual = fondo;
    fondo.querySelector('.ventana-cerrar').focus();
}
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        cerrarVentana();
    }
});

function iniciarVolverArriba() {
    const b = document.createElement('button');
    b.className = 'volver-arriba';
    b.type = 'button';
    b.setAttribute('aria-label', 'Volver arriba');
    b.textContent = '↑';
    b.onclick = function () {
        window.scrollTo({top: 0, behavior: 'smooth'});
    };
    document.body.appendChild(b);
    window.addEventListener('scroll', function () {
        b.classList.toggle('visible', window.scrollY > 400);
    });
}
function iniciarAnio() {
    const a = $('anio');
    if (a) {
        a.textContent = new Date().getFullYear();
    }
}
const DESCUENTO = 0.15;
const FECHA_LIMITE = new Date(2026, 11, 12, 23, 59, 59);
const FRASES = [
    'Un casco bien ajustado puede salvar una vida.',
    'Antes de trabajar en altura, revisa tu arnés.',
    'Conoce dónde está el extintor más cercano.',
    'La seguridad no es un gasto, es una inversión.',
    'Protege tus oídos: el daño auditivo no se revierte.'
];

function frasesDelDia() {
    const caja = $('fraseDia');
    if (!caja) {
        return;
    }
    const i = new Date().getDate() % FRASES.length;
    caja.textContent = '«' + FRASES[i] + '»';
}

function calcularCampania(producto, cantidad, hoy) {
    const precio = producto.precio;
    const campaniaVigente = hoy <= FECHA_LIMITE && cantidad >= 1;
    const bruto = Math.round(precio * 100) * cantidad;
    const ahorro = campaniaVigente ? Math.round(bruto * DESCUENTO) : 0;
    const neto = bruto - ahorro;
    const impuesto = Math.round(neto * IGV);
    return {bruto: bruto/100, ahorro: ahorro/100, igv: impuesto/100, total: (neto + impuesto)/100, vigente: campaniaVigente};
}

function iniciarCalculadora() {
    const lista = $('calcProducto');
    if (!lista) {
        return;
    }
    const {inventario} = window.SafeWorkInventario;
    lista.replaceChildren(new Option("Seleccione un producto", ""));
    for (const p of inventario.mostrar()) {
        lista.add(new Option(p.nombre + " - " + soles(p.precio), p.codigo));
    }
    $('btnCalc').onclick = function () {
        const cant = Number($('calcCantidad').value);
        if (!Number.isSafeInteger(cant) || cant < 1 || cant > 100000) {
            resultado('calcResultado', 'Ingresa una cantidad entera entre 1 y 100 000.', false);
            return;
        }
        const producto = inventario.obtener(lista.value);
        if (!producto) { resultado('calcResultado', 'Selecciona un producto disponible.', false); return; }
        const r = calcularCampania(producto, cant, new Date());
        const seguro = document.createElement('span'); seguro.textContent = producto.nombre;
        let h = '<strong>' + seguro.innerHTML + '</strong> x ' + cant + '<br>Precio normal: ' + soles(r.bruto);
        if (r.vigente) {
            h += '<br>Descuento campaña (15 %): -' + soles(r.ahorro);
        } else {
            h += '<br>La campaña ya terminó.';
        }
        h += '<br>IGV (18 %): ' + soles(r.igv) + '<br><strong>Total: ' + soles(r.total) + '</strong>';
        // (m) else-if: escalas por volumen
        if (cant >= 50) {
            h += '<br>Pedido grande: solicita cotización corporativa.';
        } else if (cant >= 10) {
            h += '<br>Por volumen, pide tu cotización para un precio especial.';
        }
        resultado('calcResultado', h, true);
    };
}
function iniciarContador() {
    const c = $('contador');
    if (!c) {
        return;
    }
    function actualizar() {
        const falta = FECHA_LIMITE - new Date();
        if (falta <= 0) {
            c.textContent = 'La campaña terminó.';
            clearInterval(reloj);
            return;
        }
        const dias = Math.floor(falta / 86400000);
        const horas = Math.floor(falta % 86400000 / 3600000);
        const min = Math.floor(falta % 3600000 / 60000);
        const seg = Math.floor(falta % 60000 / 1000);
        let aviso = '';
        if (dias <= 3) {
            aviso = ' ¡Últimos días!';
        } else if (dias <= 10) {
            aviso = ' Se acaba pronto.';
        }
        c.textContent = 'Faltan ' + dias + ' d ' + horas + ' h ' + min + ' min ' + seg + ' s.' + aviso;
    }
    const reloj = setInterval(actualizar, 1000);
    actualizar();
}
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
function personalizarVisita() {
    let nombre = prompt('¿Cómo te llamas?');
    while (nombre !== null && nombre.trim().length < 2) {
        nombre = prompt('Escribe un nombre de al menos 2 letras:');
    }
    if (nombre === null) {
        alert('No hay problema, puedes personalizar tu visita cuando quieras.');
        return;
    }
    nombre = nombre.trim();
    $('saludo').textContent = saludoSegunHora(new Date().getHours()) + ', ' + nombre + '. Bienvenido a SafeWork Perú.';
    if (confirm('¿Quieres que te avisemos de la campaña del mes, ' + nombre + '?')) {
        alert('Esta es una demostración local. No se enviarán avisos automáticos.');
        $('saludo').textContent += ' Has seleccionado recibir información; esta demostración no registra solicitudes.';
    }
}

function iniciarEPP() {
    const sel = $('riesgo');
    if (!sel) {
        return;
    }
    $('btnEPP').onclick = function () {
        let items = [];
        switch (sel.value) {
            case 'altura':
                items = ['Arnés de cuerpo completo', 'Línea de vida', 'Casco con barbiquejo'];
                break;
            case 'incendio':
                items = ['Extintor PQS', 'Extintor CO2', 'Traje antiflama'];
                break;
            case 'ruido':
                items = ['Orejeras', 'Tapones auditivos'];
                break;
            case 'quimico':
                items = ['Guantes', 'Protección visual', 'Absorbentes para derrames'];
                break;
            default:
                items = [];
        }
        if (items.length === 0) {
            resultado('eppResultado', 'Elige un tipo de riesgo.', false);
            return;
        }
        let h = 'Para <strong>' + sel.options[sel.selectedIndex].text + '</strong> recomendamos:<ul>';
        items.forEach(function (it) {
            h += '<li>' + it + '</li>';
        });
        resultado('eppResultado', h + '</ul>', true);
    };
}
function iniciarCarrusel() {
    const carrusel = document.querySelector('.carrusel');
    if (!carrusel) {
        return;
    }
    carrusel.classList.add('js');
    let actual = carrusel.firstElementChild;
    actual.classList.add('activa');
    function ir(nodo) {
        actual.classList.remove('activa');
        actual = nodo;
        actual.classList.add('activa');
    }
    function siguiente() {
        ir(actual.nextElementSibling || carrusel.firstElementChild);
    }
    function anterior() {
        ir(actual.previousElementSibling || carrusel.lastElementChild);
    }
    const padre = carrusel.parentNode;                      // parentNode
    const b1 = document.createElement('button'), b2 = document.createElement('button');
    b1.className = 'carrusel-btn izq';
    b1.textContent = '‹';
    b1.setAttribute('aria-label', 'Anterior');
    b2.className = 'carrusel-btn der';
    b2.textContent = '›';
    b2.setAttribute('aria-label', 'Siguiente');
    padre.appendChild(b1);
    padre.appendChild(b2);
    let timer = setInterval(siguiente, 5000);
    function reiniciar() {
        clearInterval(timer);
        timer = setInterval(siguiente, 5000);
    }
    b1.onclick = function () {
        anterior();
        reiniciar();
    };
    b2.onclick = function () {
        siguiente();
        reiniciar();
    };
}

function iniciarEspecialidades() {
    const ul = document.querySelector('.especialidad ul');
    const info = $('infoEspecialidad');
    if (!ul || !info) {
        return;
    }
    ul.addEventListener('click', function (e) {
        const li = e.target.closest('li');
        if (!li) {
            return;
        }
        for (let i = 0; i < ul.children.length; i++) {
            ul.children[i].classList.remove('seleccionado');
        }  // children
        li.classList.add('seleccionado');
        const nombre = function (n) {
            return n ? n.querySelector('strong').textContent : '(ninguno)';
        };
        info.hidden = false;
        info.innerHTML = '<strong>' + nombre(li) + '</strong> (posición ' + (Array.from(ul.children).indexOf(li) + 1) +
                ' de ' + ul.children.length + ')<br>Anterior: ' + nombre(li.previousElementSibling) +
                '<br>Siguiente: ' + nombre(li.nextElementSibling);
    });
}
function ventanaPromo() {
    abrirVentana('¡Campaña del mes!',
            '<p>15 % de descuento en tus compras hasta el <strong>12/12/2026</strong>.</p>' +
            '<a class="sw-button" href="cotizar.html">Solicitar cotización</a>');
}
function iniciarPromo() {
    const b = $('btnPromo');
    if (!b) {
        return;
    }
    b.onclick = ventanaPromo;
    let visto = false;
    try {
        visto = sessionStorage.getItem('promoVista') === '1';
    } catch (e) {
        visto = false;
    }
    if (!visto) {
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
function descripcionCategoria(cat) {                      // (m) switch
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

function iniciarFaq() {
    const lista = $('listaFaq');
    if (!lista) {
        return;
    }
    const buscador = $('buscarFaq');
    const selector = $('categoriaFaq');

    function filtrar() {
        const texto = buscador.value.trim().toLowerCase();
        const cat = selector.value;
        let mostradas = 0;
        for (let i = 0; i < lista.children.length; i++) {
            const item = lista.children[i];
            const pregunta = item.firstElementChild.textContent.toLowerCase();
            const respuesta = item.lastElementChild.textContent.toLowerCase();
            const okCat = cat === 'Todas' || item.dataset.cat === cat;
            const okTexto = texto === '' || pregunta.includes(texto) || respuesta.includes(texto);
            item.hidden = !(okCat && okTexto);
            if (okCat && okTexto) {
                mostradas++;
            }
        }
        $('conteoFaq').textContent = 'Mostrando ' + mostradas + ' de ' + lista.children.length + ' preguntas';
        $('sinResultados').hidden = mostradas !== 0;
        $('descCategoria').textContent = descripcionCategoria(cat);
    }

    function cambiarTodas(abrir) {
        lista.querySelectorAll('.faq-item').forEach(function (item) {
            if (!item.hidden) {
                item.open = abrir;
            }
        });
    }

    buscador.addEventListener('input', filtrar);
    selector.addEventListener('change', filtrar);
    $('btnAbrirTodas').onclick = function () {
        cambiarTodas(true);
    };
    $('btnCerrarTodas').onclick = function () {
        cambiarTodas(false);
    };
    $('btnAyuda').onclick = function () {
        abrirVentana('¿Necesitas más ayuda?',
                '<p>Escríbenos y un asesor te responderá.</p><a class="sw-button" href="contacto.html">Ir a Contacto</a>');
    };
    filtrar();
}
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
if ($('btnSaludo')) {
    $('btnSaludo').onclick = personalizarVisita;
}