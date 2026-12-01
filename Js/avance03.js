(function () {
    'use strict';

    // Arreglo de objetos que almacena los productos y sus precios.
    const productos = [
        {id: 'casco', nombre: 'Casco de seguridad', precio: 35},
        {id: 'arnes', nombre: 'Arnés de protección', precio: 120},
        {id: 'chaleco', nombre: 'Chaleco reflectante', precio: 25}
    ];

    // Arreglo bidimensional que relaciona productos con categorías.
    const tablaCategorias = [
        ['casco', 'Cabeza'],
        ['arnes', 'Alturas'],
        ['chaleco', 'Visibilidad']
    ];

    // Constante que almacena el porcentaje del IGV.
    const IGV_DEMO = 0.18;

    // Función de búsqueda de productos mediante un ciclo for.
    function encontrarProducto(id) {
        for (const p of productos) {
            if (p.id === id)
                return p;
        }
        return null;
    }

    // Función que busca la categoría mediante un ciclo while.
    function categoria(id) {
        let i = 0;

        while (i < tablaCategorias.length) {
            if (tablaCategorias[i][0] === id)
                return tablaCategorias[i][1];
            i++;
        }

        return 'General';
    }

    // Estructura condicional if, else if y else.
    // Clasifica el pedido según la cantidad de productos.
    function clasificar(n) {
        if (n === 1)
            return 'Pedido individual';
        else if (n <= 10)
            return 'Pedido pequeño';
        else
            return 'Pedido mayor';
    }

    // Función que calcula el presupuesto de los equipos.
    function calcular() {

        // Entrada de datos mediante el DOM.
        const cantidad = Number(document.getElementById('cantidadDemo').value);
        const producto = encontrarProducto(document.getElementById('tipoDemo').value);
        const salida = document.getElementById('salidaDemo');

        // Operadores lógicos y relacionales para validar los datos.
        if (!Number.isInteger(cantidad) || cantidad < 1 || cantidad > 100 || !producto) {
            salida.textContent = 'Ingresa una cantidad entera de 1 a 100.';
            return;
        }

        // Operadores aritméticos para calcular el presupuesto.
        let subtotal = producto.precio * cantidad,
            impuesto = subtotal * IGV_DEMO,
            total = subtotal + impuesto;

        // Variable de tipo cadena de texto.
        let mensaje = '';

        // Estructura switch para seleccionar una recomendación.
        switch (producto.id) {
            case 'casco':
                mensaje = 'Revisa la certificación y el ajuste.';
                break;

            case 'arnes':
                mensaje = 'Requiere evaluación y capacitación para trabajo en alturas.';
                break;

            default:
                mensaje = 'Verifica que sea adecuado a la tarea.';
        }

        // Arreglo bidimensional con los resultados del presupuesto.
        const detalle = [
            ['Producto', producto.nombre],
            ['Categoría', categoria(producto.id)],
            ['Tipo de pedido', clasificar(cantidad)],
            ['Subtotal', 'S/ ' + subtotal.toFixed(2)],
            ['IGV (18 %)', 'S/ ' + impuesto.toFixed(2)],
            ['Total referencial', 'S/ ' + total.toFixed(2)],
            ['Recomendación', mensaje]
        ];

        // Limpia los resultados anteriores del elemento HTML.
        salida.replaceChildren();

        // Ciclo forEach para recorrer y mostrar los resultados.
        detalle.forEach(function (fila) {

            // Creación dinámica de elementos HTML mediante el DOM.
            const p = document.createElement('p');
            const b = document.createElement('strong');

            b.textContent = fila[0] + ': ';

            p.append(b, document.createTextNode(fila[1]));
            salida.append(p);
        });
    }

    // Función que crea una ventana emergente personalizada.
    function ventana(titulo, contenido) {

        // Creación del fondo de la ventana emergente.
        const fondo = document.createElement('div');
        fondo.className = 'avance03-modal';
        fondo.setAttribute('role', 'presentation');

        // Creación del panel principal de la ventana.
        const panel = document.createElement('section');
        panel.className = 'avance03-dialogo';
        panel.setAttribute('role', 'dialog');
        panel.setAttribute('aria-modal', 'true');
        panel.setAttribute('aria-label', titulo);

        // Creación del título y contenido de la ventana.
        const h = document.createElement('h2');
        h.textContent = titulo;

        const p = document.createElement('p');
        p.textContent = contenido;

        // Creación del botón para cerrar la ventana.
        const cerrar = document.createElement('button');
        cerrar.type = 'button';
        cerrar.textContent = 'Cerrar';

        // Evento click que elimina la ventana emergente.
        cerrar.addEventListener('click', () => fondo.remove());

        // Inserción de los elementos creados en el documento HTML.
        panel.append(h, p, cerrar);
        fondo.append(panel);
        document.body.append(fondo);

        cerrar.focus();

        // Evento que cierra la ventana al pulsar fuera del panel.
        fondo.addEventListener('click', e => {
            if (e.target === fondo)
                fondo.remove();
        });

        // Evento de teclado para cerrar mediante la tecla Escape.
        fondo.addEventListener('keydown', e => {
            if (e.key === 'Escape')
                fondo.remove();
        });
    }

    // Función que muestra recomendaciones de seguridad industrial.
    function recomendacion() {

        // Obtiene el tema seleccionado por el usuario.
        const id = document.getElementById('temaConsulta').value;

        let respuesta = '';

        // Estructura switch para determinar la recomendación.
        switch (id) {
            case 'cabeza':
                respuesta = 'Selecciona el casco según los riesgos identificados.';
                break;

            case 'altura':
                respuesta = 'Solicita evaluación de riesgos y formación especializada.';
                break;

            default:
                respuesta = 'Conoce las rutas de evacuación y los procedimientos del centro de trabajo.';
        }

        // Salida de información mediante el DOM.
        document.getElementById('resultadoTema').textContent = respuesta;
    }

    // Función que implementa el menú responsivo.
    function iniciarMenuMovil() {

        // Selección del menú de navegación mediante querySelector.
        const nav = document.querySelector('header nav');

        // Validación para evitar la creación de menús duplicados.
        if (!nav || !nav.parentNode || document.querySelector('header .menu-btn'))
            return;

        const contenedor = nav.parentNode;

        // Creación dinámica del botón del menú móvil.
        const boton = document.createElement('button');

        boton.type = 'button';
        boton.className = 'menu-btn';
        boton.textContent = '☰';

        // Atributos de accesibilidad del botón.
        boton.setAttribute('aria-label', 'Abrir menú');
        boton.setAttribute('aria-expanded', 'false');

        // Inserta el botón antes del menú de navegación.
        contenedor.insertBefore(boton, nav);

        // Función que cierra el menú móvil.
        function cerrar() {
            nav.classList.remove('abierto');

            boton.textContent = '☰';
            boton.setAttribute('aria-expanded', 'false');
            boton.setAttribute('aria-label', 'Abrir menú');
        }

        // Evento click para abrir y cerrar el menú.
        boton.addEventListener('click', function () {
            const abierto = nav.classList.toggle('abierto');

            // Operador ternario para cambiar el icono del botón.
            boton.textContent = abierto ? '✕' : '☰';
            boton.setAttribute('aria-expanded', String(abierto));
            boton.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
        });

        // Cierra el menú al seleccionar un enlace.
        nav.addEventListener('click', function (e) {
            if (e.target.closest('a'))
                cerrar();
        });

        // Cierra el menú mediante la tecla Escape.
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape')
                cerrar();
        });

        // Evento resize para adaptar el menú al tamaño de pantalla.
        window.addEventListener('resize', function () {
            if (window.innerWidth > 900)
                cerrar();
        });
    }

    // Función que consulta las propiedades del navegador.
    function iniciarDatosNavegador() {

        // Selección de elementos HTML mediante sus identificadores.
        const boton = document.getElementById('verNavegador');
        const salida = document.getElementById('datosNavegador');

        // Verifica que los elementos existan en la página.
        if (!boton || !salida)
            return;

        // Evento que muestra la información del navegador.
        boton.addEventListener('click', function () {

            // Arreglo bidimensional con propiedades de navegación.
            const datos = [
                ['Página', document.title],
                ['Ruta', window.location.pathname.split('/').pop() || 'principal.html'],
                ['Idioma', navigator.language || 'No disponible'],
                ['Ancho de ventana', String(window.innerWidth) + ' px']
            ];

            // Limpia la información mostrada anteriormente.
            salida.replaceChildren();

            // Ciclo forEach para mostrar los datos del navegador.
            datos.forEach(function (fila) {
                const p = document.createElement('p');
                const b = document.createElement('strong');

                b.textContent = fila[0] + ': ';

                p.append(b, document.createTextNode(fila[1]));
                salida.append(p);
            });
        });
    }

    // Evento que ejecuta las funciones cuando el DOM está cargado.
    document.addEventListener('DOMContentLoaded', function () {

        // Inicialización del menú y propiedades del navegador.
        iniciarMenuMovil();
        iniciarDatosNavegador();

        // Evento del botón para calcular el presupuesto.
        const calcularBtn = document.getElementById('calcularDemo');

        if (calcularBtn)
            calcularBtn.addEventListener('click', calcular);

        // Evento del botón para mostrar la ventana de ayuda.
        const ayuda = document.getElementById('ayudaDemo');

        if (ayuda)
            ayuda.addEventListener('click', () => ventana(
                'Ayuda para el cálculo',
                'Los precios son demostrativos, no constituyen una cotización comercial.'
            ));

        // Evento del botón para consultar recomendaciones.
        const tema = document.getElementById('consultarTema');

        if (tema)
            tema.addEventListener('click', recomendacion);
    });
})();
