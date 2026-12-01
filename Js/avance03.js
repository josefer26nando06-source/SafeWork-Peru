/* SafeWork Perú - Tercera entrega: JS externo, DOM, navegación y estructuras. */
(function () {
  'use strict';
  // Los presupuestos utilizan el catálogo del avance 04.
  const tablaCategorias = [['P001','Cabeza'],['P002','Incendio'],['P003','Incendio'],['P004','Cuerpo'],['P005','Alturas'],['P006','Visibilidad'],['P007','Audición'],['P008','Bloqueo']];
  function encontrarProducto(id) { return window.SafeWorkInventario.inventario.obtener(id); }
  function categoria(id) { let i=0; while (i<tablaCategorias.length) { if(tablaCategorias[i][0]===id)return tablaCategorias[i][1]; i++; } return 'General'; }
  function clasificar(n) { if(n===1)return 'Pedido individual'; else if(n<=10)return 'Pedido pequeño'; else return 'Pedido mayor'; }
  function calcular() {
    const cantidad = Number(document.getElementById('cantidadDemo').value);
    const producto = encontrarProducto(document.getElementById('tipoDemo').value);
    const salida = document.getElementById('salidaDemo');
    if (!Number.isInteger(cantidad) || cantidad<1 || cantidad>100 || !producto) { salida.textContent='Ingresa una cantidad entera de 1 a 100.';return; }
    const {subtotal, igv: impuesto, total} = producto.calcularPedido(cantidad);
    let mensaje='';
    switch(producto.codigo){case 'P001':mensaje='Revisa la certificación y el ajuste.';break;case 'P005':mensaje='Requiere evaluación y capacitación para trabajo en alturas.';break;default:mensaje='Verifica que sea adecuado a la tarea.';}
    const detalle=[['Producto',producto.nombre],['Categoría',categoria(producto.codigo)],['Tipo de pedido',clasificar(cantidad)],['Subtotal','S/ '+subtotal.toFixed(2)],['IGV (18 %)','S/ '+impuesto.toFixed(2)],['Total referencial','S/ '+total.toFixed(2)],['Recomendación',mensaje]];
    salida.replaceChildren();
    detalle.forEach(function(fila){const p=document.createElement('p');const b=document.createElement('strong');b.textContent=fila[0]+': ';p.append(b,document.createTextNode(fila[1]));salida.append(p);});
  }
  function ventana(titulo,contenido) {
    const fondo=document.createElement('div');fondo.className='avance03-modal';fondo.setAttribute('role','presentation');
    const panel=document.createElement('section');panel.className='avance03-dialogo';panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');panel.setAttribute('aria-label',titulo);
    const h=document.createElement('h2');h.textContent=titulo;const p=document.createElement('p');p.textContent=contenido;
    const cerrar=document.createElement('button');cerrar.type='button';cerrar.textContent='Cerrar';cerrar.addEventListener('click',()=>fondo.remove());
    panel.append(h,p,cerrar);fondo.append(panel);document.body.append(fondo);cerrar.focus();
    fondo.addEventListener('click',e=>{if(e.target===fondo)fondo.remove();});
    fondo.addEventListener('keydown',e=>{if(e.key==='Escape')fondo.remove();});
  }
  function recomendacion() {
    const id=document.getElementById('temaConsulta').value;
    let respuesta='';
    switch(id){case 'cabeza':respuesta='Selecciona el casco según los riesgos identificados.';break;case 'altura':respuesta='Solicita evaluación de riesgos y formación especializada.';break;default:respuesta='Conoce las rutas de evacuación y los procedimientos del centro de trabajo.';}
    document.getElementById('resultadoTema').textContent=respuesta;
  }
  // Menú móvil compartido: evita duplicarlo en Principal y Preguntas frecuentes.
  function iniciarMenuMovil() {
    const nav=document.querySelector('header nav');
    if (!nav || !nav.parentNode || document.querySelector('header .menu-btn')) return;
    // El menú puede estar dentro de .contenedor o ser hijo directo de header.
    const contenedor=nav.parentNode;
    const boton=document.createElement('button');
    boton.type='button';boton.className='menu-btn';boton.textContent='☰';
    boton.setAttribute('aria-label','Abrir menú');boton.setAttribute('aria-expanded','false');
    contenedor.insertBefore(boton,nav);
    function cerrar(){nav.classList.remove('abierto');boton.textContent='☰';boton.setAttribute('aria-expanded','false');boton.setAttribute('aria-label','Abrir menú');}
    boton.addEventListener('click',function(){
      const abierto=nav.classList.toggle('abierto');
      boton.textContent=abierto?'✕':'☰';boton.setAttribute('aria-expanded',String(abierto));
      boton.setAttribute('aria-label',abierto?'Cerrar menú':'Abrir menú');
    });
    nav.addEventListener('click',function(e){if(e.target.closest('a'))cerrar();});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')cerrar();});
    window.addEventListener('resize',function(){if(window.innerWidth>900)cerrar();});
  }
  // Propiedades de navegación: consulta de la página actual sin servicios externos.
  function iniciarDatosNavegador(){
    const boton=document.getElementById('verNavegador');
    const salida=document.getElementById('datosNavegador');
    if(!boton||!salida)return;
    boton.addEventListener('click',function(){
      const datos=[['Página',document.title],['Ruta',window.location.pathname.split('/').pop()||'principal.html'],
        ['Idioma',navigator.language||'No disponible'],['Ancho de ventana',String(window.innerWidth)+' px']];
      salida.replaceChildren();
      datos.forEach(function(fila){const p=document.createElement('p');const b=document.createElement('strong');b.textContent=fila[0]+': ';p.append(b,document.createTextNode(fila[1]));salida.append(p);});
    });
  }
  document.addEventListener('DOMContentLoaded',function(){
    iniciarMenuMovil();iniciarDatosNavegador();
    const calcularBtn=document.getElementById('calcularDemo');
    if(calcularBtn && window.SafeWorkInventario){
      const select=document.getElementById('tipoDemo');
      select.replaceChildren(new Option('Seleccione un producto',''));
      window.SafeWorkInventario.inventario.mostrar().forEach(p=>select.add(new Option(p.nombre,p.codigo)));
      calcularBtn.addEventListener('click',calcular);
    }
    const ayuda=document.getElementById('ayudaDemo');if(ayuda)ayuda.addEventListener('click',()=>ventana('Ayuda para el cálculo','Los precios son demostrativos, no constituyen una cotización comercial.'));
    const tema=document.getElementById('consultarTema');if(tema)tema.addEventListener('click',recomendacion);
  });
})();
