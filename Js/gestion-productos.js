/* AVANCE 04: conexión del formulario y la tabla con las clases del inventario. */
(function () {
    'use strict';
    const {Producto, inventario, dinero} = window.SafeWorkInventario;
    const el = id => document.getElementById(id);
    const form = el('formInventario');
    const campos = ['codigo','nombre','descripcion','presentacion','precio','stock'];
    let codigoEdicion = null;
    let filtro = '', campoOrden = 'codigo', asc = true;
    function mensaje(texto, error = false) {
        el('mensajeInventario').textContent = texto + (inventario.persistente ? '' : ' Almacenamiento local no disponible: cambios solo durante esta sesión.');
        el('mensajeInventario').classList.toggle('gestion-error', error);
    }
    function limpiar() {
        form.reset(); codigoEdicion = null;
        el('codigoProducto').readOnly = false;
        el('tituloFormulario').textContent = 'Registrar producto';
        el('guardarProducto').textContent = 'Insertar producto';
    }
    function iniciarEdicion(codigo) {
        const p = inventario.obtener(codigo);
        if (!p) return;
        codigoEdicion = codigo;
        campos.forEach(c => el(c + 'Producto').value = p[c]);
        el('codigoProducto').readOnly = true;
        el('tituloFormulario').textContent = 'Editar producto ' + codigo;
        el('guardarProducto').textContent = 'Guardar cambios';
        el('nombreProducto').focus();
        mensaje('Editando ' + p.nombre + '.');
    }
    function eliminar(codigo) {
        const p = inventario.obtener(codigo);
        if (!p || !confirm('¿Eliminar ' + p.nombre + ' del inventario?')) return;
        try {
            inventario.eliminar(codigo);
            if (codigoEdicion === codigo) limpiar();
            mostrar(); mensaje('Producto eliminado correctamente.');
        } catch (error) { mensaje(error.message, true); }
    }
    function boton(texto, accion, clase) {
        const b = document.createElement('button');
        b.type = 'button'; b.textContent = texto; b.className = clase;
        b.addEventListener('click', accion); return b;
    }
    function mostrar() {
        const lista = inventario.ordenar(campoOrden, asc, inventario.buscar(filtro));
        const matriz = inventario.matriz(lista);
        const cuerpo = el('tablaInventario'); cuerpo.replaceChildren();
        for (const fila of matriz) {
            const tr = document.createElement('tr');
            fila.forEach((valor,i) => {
                const td = document.createElement('td');
                td.textContent = i === 4 || i === 6 ? dinero(valor) : valor;
                tr.append(td);
            });
            const acciones = document.createElement('td');
            acciones.className = 'gestion-acciones';
            acciones.append(boton('Editar', () => iniciarEdicion(fila[0]), 'gestion-secundario'), boton('Eliminar', () => eliminar(fila[0]), 'gestion-eliminar'));
            tr.append(acciones); cuerpo.append(tr);
        }
        if (!matriz.length) {
            const tr = cuerpo.insertRow(), td = tr.insertCell();
            td.colSpan = 8; td.textContent = 'No se encontraron productos.';
        }
        const r = inventario.resumen();
        el('totalProductos').textContent = r.productos;
        el('totalUnidades').textContent = r.unidades;
        el('valorInventario').textContent = dinero(r.valor);
        el('cantidadResultados').textContent = 'Mostrando ' + lista.length + ' de ' + r.productos + ' productos.';
    }
    form.addEventListener('submit', e => {
        e.preventDefault();
        try {
            const producto = new Producto(...campos.map(c => el(c + 'Producto').value));
            const editando = codigoEdicion !== null;
            if (editando) inventario.editar(codigoEdicion, producto); else inventario.insertar(producto);
            limpiar(); filtro = ''; el('buscarProducto').value = ''; mostrar();
            mensaje(editando ? 'Producto actualizado correctamente.' : 'Producto insertado correctamente.');
        } catch (error) { mensaje(error.message, true); }
    });
    el('cancelarEdicion').addEventListener('click', () => { limpiar(); mensaje('Formulario limpio.'); });
    function buscar() { filtro = el('buscarProducto').value; mostrar(); }
    el('buscarProducto').addEventListener('input', buscar);
    el('btnBuscarProducto').addEventListener('click', buscar);
    el('btnOrdenarProducto').addEventListener('click', () => { campoOrden = el('ordenProducto').value; asc = el('direccionOrden').value === 'asc'; mostrar(); });
    el('btnMostrarProductos').addEventListener('click', () => { filtro = ''; el('buscarProducto').value = ''; mostrar(); });
    mostrar();
    if (!inventario.persistente) mensaje('No se pudo leer el almacenamiento local.', true);
})();
