/*
 * CUARTA ENTREGA - CLASES Y GESTIÓN DEL INVENTARIO
 * Archivo: inventario.js
 * HTML: gestion-productos.html.
 * JavaScript relacionado: gestion-productos.js.
 *
 * Inciso p: Ampliación e integración del proyecto web.
 * Inciso q: Clases, objetos, vectores, operaciones y cálculos.
 * Inciso r: Insertar, buscar, editar, eliminar, mostrar y ordenar.
 *
 * También integra requisitos de la tercera entrega:
 * Inciso k: JavaScript externo.
 * Inciso l: Variables, constantes, arreglos y operadores.
 * Inciso m: Estructuras de control, ciclos y funciones.
 * Inciso n: Propiedades de navegación.
 */

// Inciso m: Función de ejecución inmediata que encapsula el código.
(function () {
    'use strict';

    // Inciso l: Constante de tipo cadena de texto.
    // Identifica los datos del inventario en el almacenamiento local.
    const CLAVE = 'safework.inventario.v1';

    // Incisos l y q: Vector bidimensional o matriz.
    // HTML: gestion-productos.html.
    // Almacena los datos iniciales de los ocho productos.
    // Columnas: código, nombre, descripción, presentación, precio y stock.
    const MATRIZ_INICIAL = [
        [
            "P001",
            "Casco de seguridad",
            "Casco dielesctrico con ajuste de ratchet y suspencion textil.",
            "Unidad",
            25.0,
            40
        ],
        [
            "P002",
            "Extintor PQS 6kg",
            "Polvo quimico seco ABC, presion permanente, para fuegos A, B y C.",
            "Unidad",
            120.0,
            18
        ],
        [
            "P003",
            "Extintor CO2 5kg",
            "Dioxido de carbono para fuegos de equipos electricos (clase C).",
            "Unidad",
            185.0,
            12
        ],
        [
            "P004",
            "Traje especializado",
            "Traje de trabajo resistente a llamas y salpicaduras quimicas.",
            "Unidad",
            350.0,
            10
        ],
        [
            "P005",
            "Arnés de seguridad",
            "Arnés anticaidas con doble linea de vida y ganchos de acero.",
            "Unidad",
            95.0,
            25
        ],
        [
            "P006",
            "Proteccion visual",
            "Lentes de seguridad con antiempañante y proteccion UV.",
            "Unidad",
            15.0,
            60
        ],
        [
            "P007",
            "Proteccion auditiva",
            "Orejeras con reduccion de ruido hasta 32 dB.",
            "Unidad",
            45.0,
            35
        ],
        [
            "P008",
            "Kit de bloqueo LOTO",
            "Sistema de candados y etiquetas para bloqueo y etiquetado.",
            "Caja x 10 pzas",
            210.0,
            15
        ]
    ];

    // Incisos l y m: Función flecha y métodos de cadenas.
    // Elimina tildes, convierte a minúsculas y elimina espacios externos.
    // Inciso r: Facilita la búsqueda y comparación de productos.
    const normalizar = texto => String(texto).normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .trim();

    // Incisos l y m: Función flecha y concatenación de cadenas.
    // HTML: gestion-productos.html.
    // Convierte los valores numéricos al formato monetario peruano.
    const dinero = n => 'S/ ' + n.toFixed(2);

    /*
     * Inciso q: Programación orientada a objetos.
     * HTML: gestion-productos.html.
     * Clase Producto: representa los productos del inventario.
     * Contiene atributos, constructor, métodos y cálculos.
     */

    class Producto {

        // Inciso q: Constructor de la clase Producto.
        // Inicializa los atributos de cada objeto creado.
        constructor(codigo, nombre, descripcion, presentacion, precio, stock) {

            // Incisos l y q: Atributos de tipo cadena de texto.
            // this hace referencia al objeto actual.
            this.codigo = String(codigo).trim().toUpperCase();
            this.nombre = String(nombre).trim();
            this.descripcion = String(descripcion).trim();
            this.presentacion = String(presentacion).trim();

            // Incisos l y q: Atributos de tipo numérico.
            this.precio = Number(precio);
            this.stock = Number(stock);
        }

        // Inciso q: Método de cálculo de la clase Producto.
        // Inciso l: Operadores aritméticos de multiplicación y división.
        // HTML: gestion-productos.html.
        // Calcula el valor total de las existencias de un producto.
        valorInventario() {
            return Math.round(this.precio * 100) * this.stock / 100;
        }

        // Inciso q: Método con parámetro que realiza cálculos.
        // Calcula el subtotal, IGV y total de un pedido.
        calcularPedido(cantidad) {

            // Inciso m: Estructura condicional IF.
            // Inciso l: Operadores lógicos y relacionales.
            // Valida que la cantidad sea un número entero permitido.
            if (!Number.isSafeInteger(cantidad) || cantidad < 1 || cantidad > 100000)
                throw new Error('Ingrese una cantidad entera entre 1 y 100 000.');

            // Incisos l y q: Operaciones aritméticas dentro de la clase.
            // Calcula el subtotal del pedido.
            const subtotal = Math.round(this.precio * 100) * cantidad / 100;

            // Inciso q: Cálculo del IGV del 18 %.
            const igv = Math.round(Math.round(subtotal * 100) * 18 / 100) / 100;

            // Inciso q: Retorna un objeto con los resultados del cálculo.
            return {
                subtotal,
                igv,
                total: Math.round((subtotal + igv) * 100) / 100
            };
        }

        // Inciso q: Método de validación de los atributos del producto.
        // HTML: gestion-productos.html.
        // Comprueba los datos antes de insertar o editar un producto.
        validar() {

            // Incisos l y m: Operadores lógicos y estructura IF.
            // Expresión regular para validar el código y los campos de texto.
            if (!/^[A-Z0-9-]{1,15}$/.test(this.codigo) ||
                    !this.nombre ||
                    this.nombre.length > 80 ||
                    !this.descripcion ||
                    this.descripcion.length > 180 ||
                    !this.presentacion ||
                    this.presentacion.length > 40)

                throw new Error('Complete los campos y revise sus longitudes. Código: letras, números y guiones.');

            // Incisos l y m: Operadores aritméticos, lógicos y relacionales.
            // Verifica el precio, los decimales y la cantidad de existencias.
            if (!Number.isFinite(this.precio) ||
                    this.precio <= 0 ||
                    this.precio > 100000 ||
                    Math.abs(this.precio * 100 - Math.round(this.precio * 100)) > 0.000001 ||
                    !Number.isSafeInteger(this.stock) ||
                    this.stock < 0 ||
                    this.stock > 100000)

                throw new Error('Precio positivo con hasta dos decimales y stock entero entre 0 y 100 000.');
        }
    }

    /*
     * Inciso q: Clase Inventario.
     * HTML: gestion-productos.html.
     * Administra un vector unidimensional de objetos Producto.
     *
     * Inciso r: Implementa las seis operaciones solicitadas:
     * insertar, buscar, editar, eliminar, mostrar y ordenar.
     */

    class Inventario {

        // Inciso q: Constructor de la clase Inventario.
        constructor() {

            // Inciso q: Vector unidimensional de objetos Producto.
            // Método map: transforma cada fila de la matriz en un objeto.
            // Operador spread (...): distribuye los valores al constructor.
            this.productos = MATRIZ_INICIAL.map(fila => new Producto(...fila));

            // Inciso l: Atributo de tipo booleano.
            // Indica la disponibilidad del almacenamiento local.
            this.persistente = true;

            // Inciso q: Invocación de un método de la clase.
            this.cargar();
        }

        // Incisos p y q: Método de recuperación de los datos del inventario.
        // HTML: gestion-productos.html.
        // Recupera los productos almacenados en el navegador.
        cargar() {

            // Control de excepciones mediante TRY-CATCH.
            try {

                // localStorage permite recuperar información almacenada.
                const guardado = localStorage.getItem(CLAVE);

                // Inciso m: Estructura condicional IF.
                if (guardado !== null) {

                    // Convierte una cadena JSON en datos de JavaScript.
                    const datos = JSON.parse(guardado);

                    // Inciso q: Validación de la estructura de datos.
                    if (!Array.isArray(datos))
                        throw new Error('Datos inválidos');

                    // Inciso q: Creación de objetos de la clase Producto.
                    // Método map para recorrer el arreglo almacenado.
                    const productos = datos.map(p => new Producto(
                            p.codigo,
                            p.nombre,
                            p.descripcion,
                            p.presentacion,
                            p.precio,
                            p.stock
                    ));

                    // Inciso m: Método repetitivo FOREACH.
                    // Inciso q: Valida cada objeto del inventario.
                    productos.forEach(p => p.validar());

                    // Inciso q: Estructura de datos Set.
                    // Comprueba que no existan códigos repetidos.
                    if (new Set(productos.map(p => p.codigo)).size !== productos.length)
                        throw new Error('Códigos repetidos');

                    // Inciso q: Actualización del vector de objetos.
                    this.productos = productos;
                }

            } catch (error) {

                // Inciso l: Asignación de un valor booleano.
                this.persistente = false;
            }
        }

        // Incisos p y q: Método de almacenamiento del inventario.
        // HTML: gestion-productos.html.
        // Guarda los productos después de insertar, editar o eliminar.
        guardar() {

            try {

                // JSON.stringify convierte el arreglo de objetos en texto.
                // localStorage conserva los datos en el navegador.
                localStorage.setItem(CLAVE, JSON.stringify(this.productos));

                this.persistente = true;

            } catch (error) {
                this.persistente = false;
            }
        }

        // Inciso r: OPERACIÓN INSERTAR.
        // HTML: gestion-productos.html.
        // Registra un nuevo objeto Producto en el inventario.
        insertar(producto) {

            // Inciso q: Invocación del método validar de la clase Producto.
            producto.validar();

            // Inciso m: Estructura condicional IF.
            // Verifica que el código del producto no exista.
            if (this.obtener(producto.codigo))
                throw new Error('El código ya existe.');

            // Inciso q: Método some para comprobar elementos del arreglo.
            // Evita registrar productos con nombres duplicados.
            if (this.productos.some(p => normalizar(p.nombre) === normalizar(producto.nombre)))
                throw new Error('El nombre del producto ya existe.');

            // Incisos q y r: Método push.
            // Inserta un nuevo objeto en el vector unidimensional.
            this.productos.push(producto);

            // Guarda los cambios realizados en el inventario.
            this.guardar();
        }

        // Incisos q y r: Método de consulta de un producto.
        // HTML: gestion-productos.html.
        // Método find: encuentra un objeto mediante su código.
        obtener(codigo) {
            return this.productos.find(p => p.codigo === codigo);
        }

        // Inciso r: OPERACIÓN BUSCAR.
        // HTML: gestion-productos.html.
        // Busca productos por código, nombre, descripción o presentación.
        buscar(texto) {

            // Inciso m: Invocación de una función.
            const clave = normalizar(texto);

            // Inciso q: Método filter del arreglo unidimensional.
            // Retorna los objetos que coinciden con el texto ingresado.
            return this.productos.filter(p =>
                normalizar(
                        p.codigo + ' ' +
                        p.nombre + ' ' +
                        p.descripcion + ' ' +
                        p.presentacion
                ).includes(clave)
            );
        }

        // Inciso r: OPERACIÓN EDITAR.
        // HTML: gestion-productos.html.
        // Actualiza los datos de un producto existente.
        editar(codigo, producto) {

            // Inciso q: Validación del objeto Producto.
            producto.validar();

            // Inciso q: Método findIndex.
            // Obtiene la posición del producto dentro del vector.
            const i = this.productos.findIndex(p => p.codigo === codigo);

            // Incisos l y m: Operador relacional y estructura IF.
            // Comprueba que el producto exista.
            if (i < 0)
                throw new Error('Producto no encontrado.');

            // Inciso m: Estructura condicional IF.
            // Evita modificar el código identificador del producto.
            if (producto.codigo !== codigo)
                throw new Error('El código no se puede cambiar.');

            // Inciso l: Operador lógico AND (&&).
            // Inciso q: Método some para evitar nombres duplicados.
            if (this.productos.some(p =>
                p.codigo !== codigo &&
                normalizar(p.nombre) === normalizar(producto.nombre)))

                throw new Error('El nombre del producto ya existe.');

            // Incisos q y r: Actualización de un objeto mediante su índice.
            this.productos[i] = producto;

            // Guarda los cambios realizados.
            this.guardar();
        }

        // Inciso r: OPERACIÓN ELIMINAR.
        // HTML: gestion-productos.html.
        // Elimina un producto mediante su código.
        eliminar(codigo) {

            // Inciso q: Método findIndex.
            // Localiza la posición del producto dentro del arreglo.
            const i = this.productos.findIndex(p => p.codigo === codigo);

            // Inciso m: Estructura condicional IF.
            if (i < 0)
                throw new Error('Producto no encontrado.');

            // Incisos q y r: Método splice.
            // Elimina un elemento del vector unidimensional.
            this.productos.splice(i, 1);

            // Guarda el inventario actualizado.
            this.guardar();
        }

        // Inciso r: OPERACIÓN MOSTRAR.
        // HTML: gestion-productos.html.
        // Retorna una copia del arreglo con los productos registrados.
        mostrar() {

            // Inciso q: Método slice del arreglo unidimensional.
            return this.productos.slice();
        }

        // Inciso r: OPERACIÓN ORDENAR.
        // HTML: gestion-productos.html.
        // Ordena los productos por el campo seleccionado.
        // Permite orden ascendente o descendente.
        ordenar(campo, ascendente = true, lista = this.mostrar()) {

            // Inciso q: Métodos slice y sort de los arreglos.
            // Crea una copia de la lista y ordena sus objetos.
            return lista.slice().sort((a, b) => {

                // Inciso l: Operador typeof para identificar tipos de datos.
                // Operador ternario para comparar números o cadenas.
                const orden = typeof a[campo] === 'number' ?
                        a[campo] - b[campo] :
                        String(a[campo]).localeCompare(String(b[campo]), 'es');

                // Inciso l: Operador ternario.
                // Determina el orden ascendente o descendente.
                return ascendente ? orden : -orden;
            });
        }

        // Inciso q: Método que genera un vector bidimensional.
        // HTML: gestion-productos.html.
        // Inciso r: Facilita la visualización de los productos en la tabla.
        matriz(lista = this.mostrar()) {

            // Método map que convierte los objetos en filas y columnas.
            return lista.map(p => [
                p.codigo,
                p.nombre,
                p.descripcion,
                p.presentacion,
                p.precio,
                p.stock,
                p.valorInventario()
            ]);
        }

        // Inciso q: Método de cálculo y resumen del inventario.
        // HTML: gestion-productos.html.
        // Calcula la cantidad de productos, unidades y valor económico.
        resumen() {

            // Inciso l: Variables numéricas acumuladoras.
            let unidades = 0,
                valor = 0;

            // Inciso m: Estructura repetitiva FOR...OF.
            // Inciso q: Recorrido del vector unidimensional de objetos.
            for (const p of this.productos) {

                // Inciso l: Operadores aritméticos de acumulación.
                unidades += p.stock;

                // Inciso q: Invocación del método de cálculo de Producto.
                valor += p.valorInventario();
            }

            // Inciso q: Retorna un objeto con los resultados obtenidos.
            return {
                productos: this.productos.length,
                unidades,
                valor: Math.round(valor * 100) / 100
            };
        }
    }

    // Incisos p y q: Integración de clases y objetos con el proyecto.
    // HTML: gestion-productos.html.
    // Permite que gestion-productos.js utilice las clases y métodos.
    // new Inventario(): creación de una instancia de la clase Inventario.
    window.SafeWorkInventario = {
        Producto,
        Inventario,
        dinero,
        inventario: new Inventario()
    };

    // Incisos l y m: Operador typeof y estructura condicional IF.
    // Verifica la disponibilidad del método addEventListener.
    if (typeof window.addEventListener === 'function') {

        // Inciso n: Evento de navegación pageshow.
        // Comprueba los datos cuando se regresa a una página almacenada en caché.
        window.addEventListener('pageshow', event => {

            // Incisos l y m: Operador lógico NOT y estructura IF.
            if (!event.persisted)
                return;

            try {

                // Recupera los datos del almacenamiento local.
                const guardado = localStorage.getItem(CLAVE);

                // Inciso l: Operadores lógicos y relacionales.
                // Comprueba si los datos del inventario han cambiado.
                if (guardado !== null &&
                        guardado !== JSON.stringify(window.SafeWorkInventario.inventario.productos))

                    // Inciso n: Método de navegación window.location.reload.
                    // Recarga la página para visualizar los datos actualizados.
                    window.location.reload();

            } catch (error) {

                // Control de excepciones.
                // Permite mantener el sitio disponible sin almacenamiento local.
            }
        });
    }
})();
