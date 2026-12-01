/* AVANCE 04: clases, objetos, vectores, operaciones y cálculos. Sin dependencias. */
(function () {
    'use strict';
    const CLAVE = 'safework.inventario.v1';
    // Matriz inicial: código, nombre, descripción, presentación, precio, stock.
    // Precios del avance 03; existencias de demostración.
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
    const normalizar = texto => String(texto).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    const dinero = n => 'S/ ' + n.toFixed(2);
    class Producto {
        constructor(codigo, nombre, descripcion, presentacion, precio, stock) {
            this.codigo = String(codigo).trim().toUpperCase();
            this.nombre = String(nombre).trim();
            this.descripcion = String(descripcion).trim();
            this.presentacion = String(presentacion).trim();
            this.precio = Number(precio);
            this.stock = Number(stock);
        }
        valorInventario() { return Math.round(this.precio * 100) * this.stock / 100; }
        calcularPedido(cantidad) {
            if (!Number.isSafeInteger(cantidad) || cantidad < 1 || cantidad > 100000) throw new Error('Ingrese una cantidad entera entre 1 y 100 000.');
            const subtotal = Math.round(this.precio * 100) * cantidad / 100;
            const igv = Math.round(Math.round(subtotal * 100) * 18 / 100) / 100;
            return {subtotal, igv, total: Math.round((subtotal + igv) * 100) / 100};
        }
        validar() {
            if (!/^[A-Z0-9-]{1,15}$/.test(this.codigo) || !this.nombre || this.nombre.length > 80 || !this.descripcion || this.descripcion.length > 180 || !this.presentacion || this.presentacion.length > 40) throw new Error('Complete los campos y revise sus longitudes. Código: letras, números y guiones.');
            if (!Number.isFinite(this.precio) || this.precio <= 0 || this.precio > 100000 || Math.abs(this.precio * 100 - Math.round(this.precio * 100)) > 0.000001 || !Number.isSafeInteger(this.stock) || this.stock < 0 || this.stock > 100000) throw new Error('Precio positivo con hasta dos decimales y stock entero entre 0 y 100 000.');
        }
    }
    class Inventario {
        constructor() {
            // Vector unidimensional de objetos Producto.
            this.productos = MATRIZ_INICIAL.map(fila => new Producto(...fila));
            this.persistente = true;
            this.cargar();
        }
        cargar() {
            try {
                const guardado = localStorage.getItem(CLAVE);
                if (guardado !== null) {
                    const datos = JSON.parse(guardado);
                    if (!Array.isArray(datos)) throw new Error('Datos inválidos');
                    const productos = datos.map(p => new Producto(p.codigo,p.nombre,p.descripcion,p.presentacion,p.precio,p.stock));
                    productos.forEach(p => p.validar());
                    if (new Set(productos.map(p => p.codigo)).size !== productos.length) throw new Error('Códigos repetidos');
                    this.productos = productos;
                }
            } catch (error) { this.persistente = false; }
        }
        guardar() {
            try { localStorage.setItem(CLAVE, JSON.stringify(this.productos)); this.persistente = true; }
            catch (error) { this.persistente = false; }
        }
        insertar(producto) {
            producto.validar();
            if (this.obtener(producto.codigo)) throw new Error('El código ya existe.');
            if (this.productos.some(p => normalizar(p.nombre) === normalizar(producto.nombre))) throw new Error('El nombre del producto ya existe.');
            this.productos.push(producto); this.guardar();
        }
        obtener(codigo) { return this.productos.find(p => p.codigo === codigo); }
        buscar(texto) {
            const clave = normalizar(texto);
            return this.productos.filter(p => normalizar(p.codigo + ' ' + p.nombre + ' ' + p.descripcion + ' ' + p.presentacion).includes(clave));
        }
        editar(codigo, producto) {
            producto.validar();
            const i = this.productos.findIndex(p => p.codigo === codigo);
            if (i < 0) throw new Error('Producto no encontrado.');
            if (producto.codigo !== codigo) throw new Error('El código no se puede cambiar.');
            if (this.productos.some(p => p.codigo !== codigo && normalizar(p.nombre) === normalizar(producto.nombre))) throw new Error('El nombre del producto ya existe.');
            this.productos[i] = producto; this.guardar();
        }
        eliminar(codigo) {
            const i = this.productos.findIndex(p => p.codigo === codigo);
            if (i < 0) throw new Error('Producto no encontrado.');
            this.productos.splice(i, 1); this.guardar();
        }
        mostrar() { return this.productos.slice(); }
        ordenar(campo, ascendente = true, lista = this.mostrar()) {
            return lista.slice().sort((a,b) => {
                const orden = typeof a[campo] === 'number' ? a[campo] - b[campo] : String(a[campo]).localeCompare(String(b[campo]), 'es');
                return ascendente ? orden : -orden;
            });
        }
        // Vector bidimensional para representar filas y columnas de la tabla.
        matriz(lista = this.mostrar()) {
            return lista.map(p => [p.codigo,p.nombre,p.descripcion,p.presentacion,p.precio,p.stock,p.valorInventario()]);
        }
        resumen() {
            let unidades = 0, valor = 0;
            for (const p of this.productos) { unidades += p.stock; valor += p.valorInventario(); }
            return {productos:this.productos.length, unidades, valor: Math.round(valor * 100) / 100};
        }
    }
    window.SafeWorkInventario = {Producto, Inventario, dinero, inventario: new Inventario()};
    // Al volver con el botón Atrás, recargar si el catálogo almacenado cambió.
    if (typeof window.addEventListener === 'function') {
        window.addEventListener('pageshow', event => {
            if (!event.persisted) return;
            try {
                const guardado = localStorage.getItem(CLAVE);
                if (guardado !== null && guardado !== JSON.stringify(window.SafeWorkInventario.inventario.productos)) window.location.reload();
            } catch (error) { /* El sitio sigue disponible sin almacenamiento. */ }
        });
    }
})();
