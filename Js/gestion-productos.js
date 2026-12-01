/*
 * CUARTA ENTREGA - GESTIÓN DE PRODUCTOS
 * Archivo: gestion-productos.js
 * HTML: gestion-productos.html.
 * CSS: avance04.css.
 * JavaScript relacionado: inventario.js.
 *
 * Inciso p: Ampliación e integración de HTML, CSS y JavaScript.
 * Inciso q: Clases, objetos, arreglos y estructuras de datos.
 * Inciso r: Insertar, buscar, editar, eliminar, mostrar y ordenar.
 *
 * También integra los requisitos de la tercera entrega:
 * Inciso k: JavaScript externo.
 * Inciso l: Variables, constantes, arreglos y operadores.
 * Inciso m: Estructuras de control, ciclos y funciones.
 * Inciso n: DOM y propiedades de navegación.
 */

// Inciso m: Función de ejecución inmediata que encapsula el código.
(function () {
    'use strict';

    // Incisos p y q: Integración con las clases y objetos de inventario.js.
    // HTML: gestion-productos.html.
    // Obtiene la clase Producto, el objeto inventario y la función dinero.
    const {Producto, inventario, dinero} = window.SafeWorkInventario;

    // Incisos m y n: Función flecha y selección de elementos mediante el DOM.
    const el = id => document.getElementById(id);

    // Incisos p y n: Integración del formulario HTML con JavaScript.
    const form = el('formInventario');

    // Incisos l y q: Arreglo unidimensional.
    // HTML: gestion-productos.html.
    // Almacena los campos necesarios para registrar un producto.
    const campos = [
        'codigo',
        'nombre',
        'descripcion',
        'presentacion',
        'precio',
        'stock'
    ];

    // Inciso l: Variable inicializada con valor null.
    // Almacena el código del producto seleccionado para editar.
    let codigoEdicion = null;

    // Inciso l: Variables de tipo cadena y booleano.
    // Inciso r: Criterios de búsqueda y ordenamiento.
    let filtro = '',
        campoOrden = 'codigo',
        asc = true;

    // Incisos m y n: Función con parámetros y manipulación del DOM.
    // HTML: gestion-productos.html.
    // Muestra mensajes de confirmación, advertencia o error.
    function mensaje(texto, error = false) {

        // Inciso l: Operador ternario y concatenación de cadenas.
        // Verifica si el almacenamiento local está disponible.
        el('mensajeInventario').textContent = texto +
                (inventario.persistente ? '' : ' Almacenamiento local no disponible: cambios solo durante esta sesión.');

        // Inciso p: Integración de JavaScript con las clases CSS.
        // Inciso n: Manipulación de clases mediante classList.
        el('mensajeInventario').classList.toggle('gestion-error', error);
    }

    // Incisos m y n: Función y manipulación del formulario.
    // HTML: gestion-productos.html.
    // Limpia los campos y restablece el modo de registro.
    function limpiar() {
        form.reset();
        codigoEdicion = null;

        // Inciso n: Modificación de la propiedad readOnly.
        el('codigoProducto').readOnly = false;

        // Inciso n: Modificación del contenido HTML mediante textContent.
        el('tituloFormulario').textContent = 'Registrar producto';
        el('guardarProducto').textContent = 'Insertar producto';
    }

    // Inciso r: Operación de edición de productos.
    // HTML: gestion-productos.html.
    // Recupera los datos del producto y los coloca en el formulario.
    function iniciarEdicion(codigo) {

        // Inciso q: Uso de objetos y métodos de la clase del inventario.
        // Inciso r: Recuperación de un producto mediante su código.
        const p = inventario.obtener(codigo);

        // Incisos l y m: Operador lógico NOT y estructura condicional IF.
        if (!p)
            return;

        codigoEdicion = codigo;

        // Inciso m: Método repetitivo FOREACH.
        // Inciso q: Recorrido de un arreglo unidimensional.
        // Inciso n: Carga los valores del objeto en el formulario HTML.
        campos.forEach(c => el(c + 'Producto').value = p[c]);

        // Inciso n: Bloquea el campo código durante la edición.
        el('codigoProducto').readOnly = true;

        // Incisos l y n: Concatenación y actualización del formulario.
        el('tituloFormulario').textContent = 'Editar producto ' + codigo;
        el('guardarProducto').textContent = 'Guardar cambios';

        // Inciso n: Método focus para seleccionar el campo nombre.
        el('nombreProducto').focus();

        mensaje('Editando ' + p.nombre + '.');
    }

    // Inciso r: Operación de eliminación de productos.
    // HTML: gestion-productos.html.
    // Elimina un producto seleccionado del inventario.
    function eliminar(codigo) {

        // Inciso q: Obtención de un objeto mediante un método del inventario.
        const p = inventario.obtener(codigo);

        // Inciso l: Operadores lógicos NOT (!) y OR (||).
        // Inciso m: Estructura IF y método de entrada CONFIRM.
        // Solicita autorización antes de eliminar el producto.
        if (!p || !confirm('¿Eliminar ' + p.nombre + ' del inventario?'))
            return;

        // Control de excepciones mediante TRY-CATCH.
        try {

            // Inciso r: Invocación del método eliminar.
            inventario.eliminar(codigo);

            // Inciso m: Estructura condicional IF.
            // Limpia el formulario si el producto eliminado estaba en edición.
            if (codigoEdicion === codigo)
                limpiar();

            // Inciso r: Actualización del listado de productos.
            mostrar();

            mensaje('Producto eliminado correctamente.');

        } catch (error) {

            // Captura y visualización de errores.
            mensaje(error.message, true);
        }
    }

    // Incisos m y n: Función con parámetros y creación dinámica de elementos.
    // HTML: gestion-productos.html.
    // Genera los botones de edición y eliminación.
    function boton(texto, accion, clase) {

        // Inciso n: Creación de un elemento HTML mediante createElement.
        const b = document.createElement('button');

        b.type = 'button';
        b.textContent = texto;

        // Inciso p: Integración del botón con las clases CSS.
        b.className = clase;

        // Inciso m: Evento click que ejecuta la función recibida.
        b.addEventListener('click', accion);

        return b;
    }

    // Inciso r: Operación de mostrar, buscar y ordenar productos.
    // HTML: gestion-productos.html.
    // Genera dinámicamente el listado del inventario.
    function mostrar() {

        // Inciso q: Uso de métodos y estructuras de datos del inventario.
        // Inciso r: Operaciones de búsqueda y ordenamiento.
        const lista = inventario.ordenar(
                campoOrden,
                asc,
                inventario.buscar(filtro)
        );

        // Inciso q: Arreglo bidimensional o matriz.
        // Convierte los productos en filas y columnas.
        const matriz = inventario.matriz(lista);

        // Inciso n: Obtención y limpieza de la tabla mediante el DOM.
        const cuerpo = el('tablaInventario');
        cuerpo.replaceChildren();

        // Inciso m: Estructura repetitiva FOR...OF.
        // Inciso q: Recorrido de las filas del arreglo bidimensional.
        for (const fila of matriz) {

            // Inciso n: Creación dinámica de una fila HTML.
            const tr = document.createElement('tr');

            // Inciso m: Método repetitivo FOREACH.
            // Inciso q: Recorrido de los valores de cada fila.
            fila.forEach((valor, i) => {

                // Inciso n: Creación dinámica de una celda HTML.
                const td = document.createElement('td');

                // Inciso l: Operadores relacionales, lógicos y ternario.
                // Aplica formato monetario al precio y valor del inventario.
                td.textContent = i === 4 || i === 6 ? dinero(valor) : valor;

                // Inciso n: Inserción de la celda dentro de la fila.
                tr.append(td);
            });

            // Incisos n y p: Creación de una columna y aplicación de CSS.
            const acciones = document.createElement('td');
            acciones.className = 'gestion-acciones';

            // Inciso r: Botones para editar y eliminar productos.
            // Inciso m: Funciones flecha.
            acciones.append(
                    boton('Editar', () => iniciarEdicion(fila[0]), 'gestion-secundario'),
                    boton('Eliminar', () => eliminar(fila[0]), 'gestion-eliminar')
            );

            // Inciso n: Inserción de elementos dentro de la tabla.
            tr.append(acciones);
            cuerpo.append(tr);
        }

        // Inciso m: Estructura condicional IF.
        // Comprueba si existen productos para mostrar.
        if (!matriz.length) {

            // Inciso n: Métodos del DOM para insertar filas y celdas.
            const tr = cuerpo.insertRow(),
                  td = tr.insertCell();

            td.colSpan = 8;
            td.textContent = 'No se encontraron productos.';
        }

        // Inciso q: Uso de un método que obtiene los cálculos del inventario.
        // Recupera un objeto con productos, unidades y valor total.
        const r = inventario.resumen();

        // Inciso n: Visualización de resultados mediante el DOM.
        // Inciso q: Presentación de los cálculos realizados en inventario.js.
        el('totalProductos').textContent = r.productos;
        el('totalUnidades').textContent = r.unidades;
        el('valorInventario').textContent = dinero(r.valor);

        // Inciso l: Concatenación de cadenas y valores numéricos.
        // Inciso r: Muestra la cantidad de productos encontrados.
        el('cantidadResultados').textContent = 'Mostrando ' +
                lista.length + ' de ' + r.productos + ' productos.';
    }

    // Inciso p: Integración del formulario HTML con JavaScript.
    // Inciso r: Operaciones de insertar y editar productos.
    // HTML: gestion-productos.html.
    form.addEventListener('submit', e => {

        // Inciso n: Evita la recarga de la página al enviar el formulario.
        e.preventDefault();

        // Control de excepciones durante el registro y edición.
        try {

            // Inciso q: Instanciación de la clase Producto.
            // Constructor: recibe los datos ingresados en el formulario.
            // Inciso l: Método map y operador de propagación (...).
            const producto = new Producto(
                    ...campos.map(c => el(c + 'Producto').value)
            );

            // Inciso l: Variable booleana y operador de desigualdad estricta.
            const editando = codigoEdicion !== null;

            // Inciso m: Estructura de decisión IF-ELSE.
            // Inciso r: Editar un producto existente o insertar uno nuevo.
            if (editando)
                inventario.editar(codigoEdicion, producto);
            else
                inventario.insertar(producto);

            // Inciso m: Estructura secuencial.
            // Limpia el formulario y restablece los filtros.
            limpiar();
            filtro = '';
            el('buscarProducto').value = '';

            // Inciso r: Operación de mostrar los productos actualizados.
            mostrar();

            // Inciso l: Operador ternario.
            // Muestra el mensaje correspondiente a la operación realizada.
            mensaje(editando ?
                    'Producto actualizado correctamente.' :
                    'Producto insertado correctamente.');

        } catch (error) {

            // Captura y visualización de errores de registro o edición.
            mensaje(error.message, true);
        }
    });

    // Incisos m y n: Evento click y manipulación del formulario.
    // HTML: gestion-productos.html.
    // Cancela la edición y limpia los campos.
    el('cancelarEdicion').addEventListener('click', () => {
        limpiar();
        mensaje('Formulario limpio.');
    });

    // Inciso r: Operación de búsqueda de productos.
    // HTML: gestion-productos.html.
    // Obtiene el texto ingresado y actualiza los resultados.
    function buscar() {

        // Inciso n: Entrada de datos mediante el DOM.
        filtro = el('buscarProducto').value;

        mostrar();
    }

    // Inciso r: Búsqueda dinámica de productos.
    // Inciso m: Evento input que ejecuta la función buscar.
    el('buscarProducto').addEventListener('input', buscar);

    // Inciso r: Búsqueda mediante el botón Buscar.
    el('btnBuscarProducto').addEventListener('click', buscar);

    // Inciso r: Operación de ordenamiento de productos.
    // HTML: gestion-productos.html.
    // Permite ordenar por código, nombre, precio o stock.
    el('btnOrdenarProducto').addEventListener('click', () => {

        // Inciso n: Obtención del criterio seleccionado en el HTML.
        campoOrden = el('ordenProducto').value;

        // Inciso l: Operador relacional de igualdad estricta (===).
        // Determina si el orden es ascendente o descendente.
        asc = el('direccionOrden').value === 'asc';

        // Inciso r: Muestra los productos según el orden seleccionado.
        mostrar();
    });

    // Inciso r: Operación de mostrar todos los productos.
    // HTML: gestion-productos.html.
    // Elimina el filtro de búsqueda y actualiza el listado.
    el('btnMostrarProductos').addEventListener('click', () => {
        filtro = '';
        el('buscarProducto').value = '';
        mostrar();
    });

    // Inciso r: Visualización inicial de los productos registrados.
    mostrar();

    // Incisos l y m: Operador lógico NOT y estructura condicional IF.
    // Verifica la disponibilidad del almacenamiento local.
    if (!inventario.persistente)
        mensaje('No se pudo leer el almacenamiento local.', true);

})();
