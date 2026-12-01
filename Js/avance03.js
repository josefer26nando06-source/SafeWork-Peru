// Inciso m: Función de ejecución inmediata que encapsula el código.
(function () {
    'use strict';

    // Inciso l: Arreglo unidimensional de objetos.
    // HTML: principal.html y capacitaciones.html.
    // Almacena los productos, identificadores y precios referenciales.
    const productos = [
        {id: 'casco', nombre: 'Casco de seguridad', precio: 35},
        {id: 'arnes', nombre: 'Arnés de protección', precio: 120},
        {id: 'chaleco', nombre: 'Chaleco reflectante', precio: 25}
    ];

    // Inciso l: Arreglo bidimensional.
    // HTML: principal.html y capacitaciones.html.
    // Relaciona cada producto con su categoría de protección.
    const tablaCategorias = [
        ['casco', 'Cabeza'],
        ['arnes', 'Alturas'],
        ['chaleco', 'Visibilidad']
    ];

    // Inciso l: Constante de tipo numérico.
    // HTML: principal.html y capacitaciones.html.
    // Almacena el porcentaje del IGV.
    const IGV_DEMO = 0.18;

    // Inciso m: Función con estructura repetitiva for...of.
    // HTML: principal.html y capacitaciones.html.
    // Busca un producto mediante su identificador.
    function encontrarProducto(id) {
        for (const p of productos) {
            if (p.id === id)
                return p;
        }
        return null;
    }

    // Inciso m: Función con estructura repetitiva while.
    // HTML: principal.html y capacitaciones.html.
    // Recorre el arreglo bidimensional para encontrar la categoría.
    function categoria(id) {

        // Inciso l: Declaración de una variable numérica.
        let i = 0;

        while (i < tablaCategorias.length) {
            if (tablaCategorias[i][0] === id)
                return tablaCategorias[i][1];
            i++;
        }

        return 'General';
    }

    // Inciso m: Estructura de decisión if, else if y else.
    // HTML: principal.html y capacitaciones.html.
    // Clasifica el pedido según la cantidad de productos.
    function clasificar(n) {
        if (n === 1)
            return 'Pedido individual';
        else if (n <= 10)
            return 'Pedido pequeño';
        else
            return 'Pedido mayor';
    }

    // Inciso m: Función y estructura secuencial.
    // HTML: principal.html y capacitaciones.html.
    // Procesa los datos y calcula el presupuesto referencial.
    function calcular() {

        // Incisos l y n: Entrada de datos mediante el DOM.
        // Convierte la cantidad ingresada a tipo numérico.
        const cantidad = Number(document.getElementById('cantidadDemo').value);
        const producto = encontrarProducto(document.getElementById('tipoDemo').value);
        const salida = document.getElementById('salidaDemo');

        // Incisos l y m: Operadores lógicos y relacionales.
        // Valida que la cantidad sea un número entero entre 1 y 100.
        if (!Number.isInteger(cantidad) || cantidad < 1 || cantidad > 100 || !producto) {
            salida.textContent = 'Ingresa una cantidad entera de 1 a 100.';
            return;
        }

        // Inciso l: Variables numéricas y operadores aritméticos.
        // Calcula el subtotal, impuesto y total del presupuesto.
        let subtotal = producto.precio * cantidad,
            impuesto = subtotal * IGV_DEMO,
            total = subtotal + impuesto;

        // Inciso l: Variable de tipo cadena de texto.
        let mensaje = '';

        // Inciso m: Estructura de decisión switch-case.
        // Selecciona una recomendación según el producto elegido.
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

        // Inciso l: Arreglo bidimensional.
        // Almacena los resultados obtenidos durante el cálculo.
        const detalle = [
            ['Producto', producto.nombre],
            ['Categoría', categoria(producto.id)],
            ['Tipo de pedido', clasificar(cantidad)],
            ['Subtotal', 'S/ ' + subtotal.toFixed(2)],
            ['IGV (18 %)', 'S/ ' + impuesto.toFixed(2)],
            ['Total referencial', 'S/ ' + total.toFixed(2)],
            ['Recomendación', mensaje]
        ];

        // Inciso n: Manipulación del DOM.
        // Elimina los resultados anteriores.
        salida.replaceChildren();

        // Inciso m: Método repetitivo forEach.
        // Recorre cada fila del arreglo bidimensional.
        detalle.forEach(function (fila) {

            // Inciso n: Creación dinámica de elementos HTML.
            const p = document.createElement('p');
            const b = document.createElement('strong');

            // Inciso l: Concatenación de cadenas de texto.
            b.textContent = fila[0] + ': ';

            // Inciso n: Inserción de elementos mediante el DOM.
            // Visualiza los resultados del presupuesto en el navegador.
            p.append(b, document.createTextNode(fila[1]));
            salida.append(p);
        });
    }

    // Inciso o: Ventana flotante mediante HTML, CSS y JavaScript.
    // HTML: principal.html y capacitaciones.html.
    // Muestra una ventana de ayuda para el cálculo del presupuesto.
    function ventana(titulo, contenido) {

        // Inciso n: Creación del fondo mediante el DOM.
        const fondo = document.createElement('div');
        fondo.className = 'avance03-modal';
        fondo.setAttribute('role', 'presentation');

        // Inciso o: Configuración del panel de la ventana flotante.
        const panel = document.createElement('section');
        panel.className = 'avance03-dialogo';
        panel.setAttribute('role', 'dialog');
        panel.setAttribute('aria-modal', 'true');
        panel.setAttribute('aria-label', titulo);

        // Inciso n: Creación de etiquetas HTML y contenido.
        const h = document.createElement('h2');
        h.textContent = titulo;

        const p = document.createElement('p');
        p.textContent = contenido;

        // Inciso o: Creación del botón para cerrar la ventana.
        const cerrar = document.createElement('button');
        cerrar.type = 'button';
        cerrar.textContent = 'Cerrar';

        // Incisos m y o: Evento click y función flecha.
        // Elimina la ventana emergente al pulsar el botón.
        cerrar.addEventListener('click', () => fondo.remove());

        // Inciso n: Manipulación y organización del DOM.
        // Inserta la ventana flotante en el cuerpo de la página.
        panel.append(h, p, cerrar);
        fondo.append(panel);
        document.body.append(fondo);

        cerrar.focus();

        // Incisos m y o: Evento click con estructura condicional.
        // Cierra la ventana al pulsar fuera del panel.
        fondo.addEventListener('click', e => {
            if (e.target === fondo)
                fondo.remove();
        });

        // Inciso o: Control de la ventana mediante el teclado.
        // Permite cerrar la ventana con la tecla Escape.
        fondo.addEventListener('keydown', e => {
            if (e.key === 'Escape')
                fondo.remove();
        });
    }

    // Inciso m: Función de consulta y recomendación.
    // HTML: blog-seguridad.html y guia-epp.html.
    // Muestra recomendaciones según el tema seleccionado.
    function recomendacion() {

        // Inciso n: Obtención del valor de un selector HTML.
        const id = document.getElementById('temaConsulta').value;

        // Inciso l: Variable de tipo cadena de texto.
        let respuesta = '';

        // Inciso m: Estructura de decisión switch-case.
        // Selecciona la recomendación de seguridad industrial.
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

        // Inciso n: Salida de información mediante el DOM.
        document.getElementById('resultadoTema').textContent = respuesta;
    }

    // Inciso o: Barra de navegación y menú responsivo.
    // HTML: páginas que importan avance03.js y contienen header nav.
    // Principal, Productos, Capacitaciones, Clientes, Cotizar,
    // Contacto, Acerca de Nosotros, Andamios, Protección de caídas,
    // Extintores, Trajes especializados, Preguntas frecuentes,
    // Blog, Guía EPP y Gestión de productos.
    // Crea el menú móvil cuando todavía no existe.
    function iniciarMenuMovil() {

        // Inciso n: Selección de elementos mediante querySelector.
        const nav = document.querySelector('header nav');

        // Incisos l y m: Operadores lógicos y estructura condicional.
        // Verifica que exista el menú y evita crear botones duplicados.
        if (!nav || !nav.parentNode || document.querySelector('header .menu-btn'))
            return;

        // Inciso n: Propiedad de navegación parentNode.
        // Obtiene el elemento padre del menú.
        const contenedor = nav.parentNode;

        // Inciso n: Creación dinámica de elementos HTML.
        const boton = document.createElement('button');

        // Inciso o: Configuración del botón del menú responsivo.
        boton.type = 'button';
        boton.className = 'menu-btn';
        boton.textContent = '☰';

        // Inciso o: Atributos de accesibilidad del menú.
        boton.setAttribute('aria-label', 'Abrir menú');
        boton.setAttribute('aria-expanded', 'false');

        // Inciso n: Inserción de elementos mediante insertBefore.
        contenedor.insertBefore(boton, nav);

        // Incisos m y o: Función que cierra el menú responsivo.
        function cerrar() {

            // Inciso n: Manipulación de clases CSS mediante classList.
            nav.classList.remove('abierto');

            boton.textContent = '☰';
            boton.setAttribute('aria-expanded', 'false');
            boton.setAttribute('aria-label', 'Abrir menú');
        }

        // Inciso o: Evento click para abrir y cerrar el menú.
        boton.addEventListener('click', function () {

            // Inciso l: Constante con valor booleano.
            const abierto = nav.classList.toggle('abierto');

            // Inciso l: Operador ternario.
            // Cambia el icono y los atributos según el estado del menú.
            boton.textContent = abierto ? '✕' : '☰';
            boton.setAttribute('aria-expanded', String(abierto));
            boton.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
        });

        // Incisos n y o: Evento de navegación mediante enlaces.
        // Cierra el menú cuando se selecciona una página.
        nav.addEventListener('click', function (e) {
            if (e.target.closest('a'))
                cerrar();
        });

        // Inciso o: Evento de teclado para cerrar el menú.
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape')
                cerrar();
        });

        // Incisos n y o: Propiedad de navegación window.innerWidth.
        // Adapta el comportamiento del menú al ancho de la ventana.
        window.addEventListener('resize', function () {
            if (window.innerWidth > 900)
                cerrar();
        });
    }

    // Inciso n: DOM y propiedades de navegación.
    // HTML: principal.html y capacitaciones.html.
    // Permite consultar información de la página y del navegador.
    function iniciarDatosNavegador() {

        // Inciso n: Selección de elementos mediante getElementById.
        const boton = document.getElementById('verNavegador');
        const salida = document.getElementById('datosNavegador');

        // Incisos l y m: Operadores lógicos y estructura condicional.
        // Comprueba que los elementos existan en el documento HTML.
        if (!boton || !salida)
            return;

        // Inciso m: Evento click y función anónima.
        boton.addEventListener('click', function () {

            // Inciso l: Arreglo bidimensional.
            // Inciso n: Propiedades del documento y navegador.
            // document.title: obtiene el título de la página.
            // window.location.pathname: obtiene la ruta actual.
            // navigator.language: obtiene el idioma del navegador.
            // window.innerWidth: obtiene el ancho de la ventana.
            const datos = [
                ['Página', document.title],
                ['Ruta', window.location.pathname.split('/').pop() || 'principal.html'],
                ['Idioma', navigator.language || 'No disponible'],
                ['Ancho de ventana', String(window.innerWidth) + ' px']
            ];

            // Inciso n: Limpieza de elementos anteriores del DOM.
            salida.replaceChildren();

            // Inciso m: Método repetitivo forEach.
            // Recorre el arreglo con la información del navegador.
            datos.forEach(function (fila) {

                // Inciso n: Creación dinámica de etiquetas HTML.
                const p = document.createElement('p');
                const b = document.createElement('strong');

                b.textContent = fila[0] + ': ';

                // Inciso n: Inserción y visualización de resultados.
                p.append(b, document.createTextNode(fila[1]));
                salida.append(p);
            });
        });
    }

    // Incisos k, m y n: Integración del JavaScript externo con HTML.
    // Ejecuta las funciones cuando el documento HTML ha sido cargado.
    document.addEventListener('DOMContentLoaded', function () {

        // Inciso o: Inicialización del menú responsivo.
        // HTML: páginas compatibles que importan avance03.js.
        iniciarMenuMovil();

        // Inciso n: Inicialización de las propiedades de navegación.
        // HTML: principal.html y capacitaciones.html.
        iniciarDatosNavegador();

        // Incisos m y n: Evento del botón Calcular presupuesto.
        // HTML: principal.html y capacitaciones.html.
        const calcularBtn = document.getElementById('calcularDemo');

        if (calcularBtn)
            calcularBtn.addEventListener('click', calcular);

        // Inciso o: Evento para abrir la ventana flotante de ayuda.
        // HTML: principal.html y capacitaciones.html.
        const ayuda = document.getElementById('ayudaDemo');

        if (ayuda)
            ayuda.addEventListener('click', () => ventana(
                'Ayuda para el cálculo',
                'Los precios son demostrativos, no constituyen una cotización comercial.'
            ));

        // Incisos m y n: Evento para consultar recomendaciones.
        // HTML: blog-seguridad.html y guia-epp.html.
        const tema = document.getElementById('consultarTema');

        if (tema)
            tema.addEventListener('click', recomendacion);
    });
})();
