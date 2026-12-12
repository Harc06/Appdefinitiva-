// Prototipo visual: solo navegación y datos de ejemplo, sin conexión a ninguna base.
{
  const $ = (s) => document.querySelector(s);
  const mxn = (n) => n.toLocaleString('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 });
  const ini = (n) => n.split(' ').map((p) => p[0]).slice(0, 2).join('');
  const shoe = (c) => `<svg viewBox="0 0 120 90" style="color:${c}"><use href="#shoe"/></svg>`;

  const tabs = [
    { id: 'hoy', t: 'Hoy', i: 'i-home' },
    { id: 'pedidos', t: 'Pedidos', i: 'i-orders' },
    { id: 'inventario', t: 'Inventario', i: 'i-box' },
    { id: 'clientes', t: 'Clientes', i: 'i-people' },
    { id: 'mas', t: 'Más', i: 'i-more' },
  ];

  const pedidos = [
    { folio: '1284', cli: 'Mariana López', lugar: 'Guadalajara', pares: 24, total: 9840, hace: 'hace 12 min', estado: 'Pendiente', cobro: 'Sin cobrar', envio: 'Por enviar', origen: 'Catálogo' },
    { folio: '1283', cli: 'Zapatería Lupita', lugar: 'Morelia', pares: 36, total: 14220, hace: 'hace 48 min', estado: 'Pendiente', cobro: 'Sin cobrar', envio: 'Por enviar', origen: 'Catálogo' },
    { folio: '1282', cli: 'Rosa Elena Díaz', lugar: 'Querétaro', pares: 12, total: 5160, hace: 'hace 2 h', estado: 'Pendiente', cobro: 'Sin cobrar', envio: 'Por enviar', origen: 'Catálogo' },
    { folio: '1279', cli: 'Boutique Andrea', lugar: 'Aguascalientes', pares: 30, total: 12540, hace: 'ayer', estado: 'Apartado', cobro: 'Anticipo $4,000', envio: 'Por enviar', origen: 'Nota' },
    { folio: '1276', cli: 'Calzado Sofi', lugar: 'San Luis Potosí', pares: 18, total: 7380, hace: 'ayer', estado: 'Vendido', cobro: 'Pagado', envio: 'Enviado', origen: 'Nota' },
  ];

  const modelos = [
    { n: 'Botín Lía', cat: 'Botín', c: ['#1f1a1c', '#7a4a2e', '#c8b39b'], stock: 148, ap: 12, p: 410 },
    { n: 'Bota Valeria', cat: 'Bota', c: ['#3a2a22', '#1f1a1c'], stock: 9, ap: 0, p: 560 },
    { n: 'Flat Camila', cat: 'Flats', c: ['#d9466f', '#e9d6c2', '#1f1a1c', '#9a6b4b'], stock: 212, ap: 24, p: 260 },
    { n: 'Mocasín Iris', cat: 'Mocasín', c: ['#8a5a3b', '#1f1a1c'], stock: 6, ap: 6, p: 320 },
    { n: 'Zapatilla Abril', cat: 'Zapatilla', c: ['#c41e4a', '#1f1a1c', '#d8c3a5'], stock: 96, ap: 18, p: 380 },
    { n: 'Huarache Sol', cat: 'Huarache', c: ['#b07a4f', '#efe4d2'], stock: 11, ap: 0, p: 290 },
    { n: 'Botín Renata', cat: 'Botín', c: ['#55606b', '#1f1a1c'], stock: 74, ap: 6, p: 450 },
    { n: 'Pantufla Nube', cat: 'Pantufla', c: ['#f2b6c6', '#b9c7d6'], stock: 120, ap: 0, p: 180 },
  ];

  const clientes = [
    { n: 'Mariana López', lugar: 'Guadalajara', saldo: 12480, dias: 8, esp: 4 },
    { n: 'Zapatería Lupita', lugar: 'Morelia', saldo: 0, dias: 0, esp: 2 },
    { n: 'Boutique Andrea', lugar: 'Aguascalientes', saldo: 8540, dias: 34, esp: 0 },
    { n: 'Rosa Elena Díaz', lugar: 'Querétaro', saldo: 3200, dias: 19, esp: 1 },
    { n: 'Calzado Sofi', lugar: 'San Luis Potosí', saldo: 0, dias: 0, esp: 6 },
    { n: 'Tienda La Moda', lugar: 'Celaya', saldo: 18160, dias: 41, esp: 3 },
  ];

  const masMenu = [
    { g: 'Operación', items: [['PR', 'Proveedores y compras', '11 proveedores'], ['CF', 'Conteo físico', 'Último: hace 9 días'], ['PA', 'Papelera', '2 notas']] },
    { g: 'Negocio', items: [['$', 'Finanzas', 'Diciembre: $214,800'], ['WA', 'Fotos para WhatsApp', 'Estados, collages y videos'], ['CP', 'Catálogo público', 'calzadocarola.com'], ['XL', 'Importar y exportar Excel', '']] },
    { g: 'Cuenta', items: [['EQ', 'Equipo y permisos', 'Dueña · 1 vendedor'], ['SE', 'Seguridad y sesiones', '2 dispositivos', '#acceso'], ['PL', 'Plan', 'Pro']] },
  ];

  const nav = (tag) => tabs.map((t) => `<a href="#${t.id}" data-tab="${t.id}"><svg><use href="#${t.i}"/></svg>${tag ? t.t : `<span>${t.t}</span>`}</a>`).join('');
  $('#tabbar').innerHTML = nav(false);
  $('#sidenav').innerHTML = nav(true);

  $('#quick').innerHTML = [
    ['i-plus', 'Nueva nota', '#', 'sheet'],
    ['i-wa', 'Cobrar', '#clientes'],
    ['i-box', 'Recepción', '#inventario'],
    ['i-search', 'Buscar', '#inventario'],
  ].map(([i, t, h, o]) => `<a href="${h}" ${o ? `data-open="${o}"` : ''}><span class="ic"><svg><use href="#${i}"/></svg></span>${t}</a>`).join('');

  $('#hoy-pedidos').innerHTML = pedidos.filter((p) => p.estado === 'Pendiente').map((p) => `
    <li class="row"><span class="av">${ini(p.cli)}</span>
      <div class="grow"><b>${p.cli}</b><small>${p.pares} pares · ${p.hace}</small></div>
      <div class="num">${mxn(p.total)}</div></li>`).join('');

  $('#hoy-bajos').innerHTML = modelos.filter((m) => m.stock - m.ap < 12).map((m) => `
    <li class="row"><span class="thumb">${shoe(m.c[0])}</span>
      <div class="grow"><b>${m.n}</b><small>${m.cat} · ${m.c.length} colores</small></div>
      <span class="pill warn">${m.stock - m.ap} pares</span></li>`).join('');

  const estadoPill = { Pendiente: 'pink', Apartado: 'warn', Vendido: 'ok' };
  $('#lista-pedidos').innerHTML = pedidos.map((p) => `
    <li class="item">
      <div class="item-top"><span class="av">${ini(p.cli)}</span>
        <div class="grow"><b>${p.cli}</b><small>Folio ${p.folio} · ${p.lugar} · ${p.hace}</small></div>
        <div class="num">${mxn(p.total)}<small class="muted" style="display:block;font-weight:500">${p.pares} pares</small></div>
      </div>
      <div class="tags"><span class="pill ${estadoPill[p.estado]}">${p.estado}</span><span class="pill mute">${p.cobro}</span><span class="pill mute">${p.envio}</span><span class="pill mute">${p.origen}</span></div>
    </li>`).join('');

  const cats = ['Todas', ...new Set(modelos.map((m) => m.cat))];
  $('#inv-cats').innerHTML = cats.map((c, i) => `<button class="chip${i ? '' : ' on'}" type="button">${c}</button>`).join('');
  $('#inv-grid').innerHTML = modelos.map((m) => {
    const disp = m.stock - m.ap;
    return `<article class="prod">
      <div class="pic">${shoe(m.c[0])}</div>
      <div class="info"><b>${m.n}</b>
        <div class="meta"><span class="swatches">${m.c.map((c) => `<i style="background:${c}"></i>`).join('')}</span><span class="price">${mxn(m.p)}</span></div>
        <div class="meta"><span>${disp} disponibles</span>${disp < 12 ? '<span class="pill warn">Bajo</span>' : m.ap ? `<span>${m.ap} apartados</span>` : ''}</div>
      </div></article>`;
  }).join('');

  $('#lista-clientes').innerHTML = clientes.map((c) => `
    <li class="item"><div class="item-top"><span class="av">${ini(c.n)}</span>
      <div class="grow"><b>${c.n}</b><small>${c.lugar}${c.esp ? ` · ${c.esp} precios especiales` : ''}</small></div>
      <div class="num">${c.saldo ? mxn(c.saldo) : '<span class="pill ok">Al corriente</span>'}${c.saldo ? `<small class="muted" style="display:block;font-weight:500">${c.dias} días</small>` : ''}</div>
    </div></li>`).join('');

  $('#menu-mas').innerHTML = masMenu.map((g) => `<div class="menu-g"><h3>${g.g}</h3>${g.items.map(([ic, t, s, h]) => `
    <a href="${h || '#mas'}"><span class="ic">${ic}</span><span>${t}${s ? `<small style="display:block">${s}</small>` : ''}</span><svg><use href="#i-chev"/></svg></a>`).join('')}</div>`).join('');

  $('#nota-lineas').innerHTML = [
    ['Botín Lía', 'Negro', 12, 410, '#1f1a1c'],
    ['Flat Camila', 'Rosa', 12, 260, '#d9466f'],
    ['Zapatilla Abril', 'Rojo', 6, 380, '#c41e4a'],
  ].map(([n, c, q, p, col]) => `<li><span class="thumb">${shoe(col)}</span>
    <div class="grow"><b>${n}</b><small>${c} · ${mxn(p)} c/u</small></div>
    <div class="step"><button type="button" aria-label="Menos">−</button><b>${q}</b><button type="button" aria-label="Más">+</button></div></li>`).join('');

  const f = new Date();
  const fecha = f.toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' });
  $('#hoy-fecha').textContent = fecha[0].toUpperCase() + fecha.slice(1);

  // Navegación entre pantallas
  const ids = [...tabs.map((t) => t.id), 'acceso'];
  const show = () => {
    const id = ids.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'hoy';
    const swap = () => {
      ids.forEach((s) => { document.getElementById(s).hidden = s !== id; });
      document.querySelectorAll('[data-tab]').forEach((a) => (a.dataset.tab === id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
      window.scrollTo(0, 0);
    };
    document.startViewTransition ? document.startViewTransition(swap) : swap();
  };
  addEventListener('hashchange', show);
  show();

  // Hoja inferior "Nueva nota"
  const sheet = $('#sheet');
  document.addEventListener('click', (e) => {
    const o = e.target.closest('[data-open]');
    if (o) { e.preventDefault(); sheet.showModal(); }
    if (e.target.closest('[data-close]') || e.target === sheet) sheet.close();
  });
}
