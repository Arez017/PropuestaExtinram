/* EXTINRAM: funciones de la página. Los datos están en datos.js */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const wa = t => `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(t)}`;
const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- datos del negocio en toda la página ---------- */
document.body.classList.toggle("propuesta", NEGOCIO.propuesta);
$$("[data-wa]").forEach(a => { a.href = wa(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
$$("[data-tel]").forEach(a => { a.href = "tel:+" + NEGOCIO.whatsapp; a.textContent = NEGOCIO.telefono; });
$$("[data-correo]").forEach(a => { a.href = "mailto:" + NEGOCIO.correo; a.textContent = NEGOCIO.correo; });
$$("[data-fb]").forEach(a => a.href = NEGOCIO.facebook);
$$("[data-horario]").forEach(e => e.textContent = NEGOCIO.horario);
$("#l-suc").innerHTML = NEGOCIO.sucursales.map(s => `<article class="suc"><h3>${esc(s.nombre)}</h3><p>${esc(s.direccion)}<br>${esc(s.ciudad)}, Bolivia</p>
  <a class="btn azul" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.mapa)}">Buscar en Google Maps</a></article>`).join("");

/* ---------- menú en celular ---------- */
const menu = $(".menu"), nav = $("#nav");
const abrir = v => { nav.classList.toggle("ver", v); menu.setAttribute("aria-expanded", v); menu.textContent = v ? "Cerrar" : "Menú"; };
menu.onclick = () => abrir(!nav.classList.contains("ver"));
nav.onclick = e => { if (e.target.closest("a")) abrir(false); };
addEventListener("keydown", e => { if (e.key === "Escape") abrir(false); });

/* ---------- botón flotante: aparece al pasar la portada ---------- */
new IntersectionObserver(([e]) => $(".flota").classList.toggle("ver", !e.isIntersecting)).observe($(".portada"));

/* ---------- portada: presionar la palanca vacía el extintor ---------- */
const eq = $("#equipo"), portada = $(".portada"), lienzo = $("#polvo"), cx = lienzo.getContext("2d");
let puffs = [], hasta = 0, corre = false, previo = 0;
const TARJETA = {
  lleno: ["Cargado", "Aguja en verde: listo para usarse.", "Presiona la palanca"],
  vaciando: ["Descargando", "La aguja baja mientras sale el polvo.", "Descargando"],
  vacio: ["Vacío", "Usado una vez, aunque sea un segundo, toca recargarlo.", "Recargarlo"]
};
function poner(e) {
  eq.dataset.estado = e; portada.classList.toggle("vaciando", e === "vaciando"); portada.classList.toggle("vacio", e === "vacio");
  [$("#t-estado").textContent, $("#t-texto").textContent, $("#t-boton").textContent] = TARJETA[e];
  $("#t-boton").setAttribute("aria-disabled", e === "vaciando");
}
function cuadro(t) {
  const dt = Math.min(.04, (t - previo) / 1000); previo = t;
  const r = portada.getBoundingClientRect(), s = $("svg", eq).getBoundingClientRect(), k = s.width / 560;
  const bx = s.left - r.left + 6 * k, by = s.top - r.top + 609 * k, piso = r.height;
  if (t < hasta) for (let i = 0; i < 5; i++) puffs.push({ x: bx, y: by + (Math.random() - .5) * 18 * k, vx: -(330 + Math.random() * 520) * Math.max(.55, k), vy: (Math.random() - .42) * 95, r: 5 + Math.random() * 7, v: 1 });
  cx.clearRect(0, 0, r.width, r.height); cx.fillStyle = "#fff";
  puffs = puffs.filter(p => {
    p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 1 - 1.5 * dt; p.vy += 34 * dt; p.r += 26 * dt; p.v -= .36 * dt;
    if (p.y > piso - 24) { p.y = piso - 24; p.vy = 0; }
    if (p.x < p.r) { p.x = p.r; p.vx *= -.25; }
    if (p.v <= 0) return false;
    cx.globalAlpha = Math.min(.5, p.v * .55); cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 7); cx.fill(); return true;
  });
  cx.globalAlpha = 1;
  if (puffs.length || t < hasta) requestAnimationFrame(cuadro); else corre = false;
}
$("#t-boton").onclick = () => {
  const e = eq.dataset.estado;
  if (e === "vaciando") return;
  if (e === "vacio") return poner("lleno");
  if (quieto) return poner("vacio");
  poner("vaciando");
  const d = Math.min(2, devicePixelRatio || 1); lienzo.width = portada.clientWidth * d; lienzo.height = portada.clientHeight * d; cx.setTransform(d, 0, 0, d, 0, 0);
  previo = performance.now(); hasta = previo + 2300;
  if (!corre) { corre = true; requestAnimationFrame(cuadro); }
  setTimeout(() => poner("vacio"), 2500);
};

/* ---------- ¿qué quieres proteger? ---------- */
const FORMA = {
  A: ["#17803d", '<path d="M23 2L45 43H1Z"/>', 38, "Madera, papel, tela, cartón"], B: ["#cf1420", '<path d="M3 3h40v40H3z"/>', 32, "Gasolina, aceites, pintura, gas"],
  C: ["#1c5cb0", '<circle cx="23" cy="23" r="21"/>', 32, "Equipos eléctricos conectados"], K: ["#151515", '<path d="M12 3h22l11 20-11 20H12L1 23z"/>', 32, "Aceite y grasa de cocina"]
};
const simbolo = c => `<svg viewBox="0 0 46 46" role="img" aria-label="Clase ${c}"><g fill="${FORMA[c][0]}">${FORMA[c][1]}</g><text x="23" y="${FORMA[c][2]}" fill="#fff" font-family="Fira,sans-serif" font-weight="800" font-size="${c === "A" ? 22 : 26}" text-anchor="middle">${c}</text></svg>`;
const dibujo = l => {
  const co2 = l.id === "tablero";
  return `<svg viewBox="0 0 130 310" aria-hidden="true"><path d="M36 310V104q0-26 24-32h18q24 6 24 32v206z" fill="#cf1420"/><path d="M46 104q0-18 10-26v232H46z" fill="#ef5057"/><path d="M36 140h66v92H36z" fill="#fff"/><path d="M36 140h66v26H36z" fill="${l.franja}"/><path d="M44 178h40v7H44zM44 193h50v5H44zM44 205h44v5H44z" fill="#28346f"/><path d="M36 298h66v12H36z" fill="#151a36"/>
  <path d="M58 46h22v28H58z" fill="#9aa0a8"/><path d="M58 44l58-22 4 8-50 26z" fill="#28346f"/>${co2 ? "" : '<circle cx="69" cy="60" r="11" fill="#fff" stroke="#28346f" stroke-width="3"/><path d="M69 61v-7" stroke="#17803d" stroke-width="3"/>'}
  <path d="M58 56Q12 50 18 120v${co2 ? 60 : 96}" fill="none" stroke="#151a36" stroke-width="9"/>${co2 ? '<path d="M11 176h14l9 74H2z" fill="#151a36"/>' : '<path d="M11 212h14l3 28H8z" fill="#151a36"/>'}</svg>`;
};
const elegir = id => {
  const l = LUGARES.find(x => x.id === id);
  $$("#lugares button").forEach(b => b.setAttribute("aria-pressed", b.dataset.id === id));
  $("#ficha").innerHTML = `${dibujo(l)}<div><h3>${esc(l.tipo)}</h3><span class="sim">${l.clases.map(simbolo).join("")}</span><p>${esc(l.porque)}</p><p class="ojo"><b>Ojo:</b> ${esc(l.ojo)}</p>
    <a class="btn rojo" target="_blank" rel="noopener" href="${wa(`Hola EXTINRAM, busco un extintor para: ${l.nombre}. ¿Qué tamaño me recomiendan y cuánto cuesta?`)}">Preguntar tamaño y precio</a></div>`;
};
$("#lugares").innerHTML = LUGARES.map(l => `<button data-id="${l.id}">${esc(l.nombre)}</button>`).join("");
$("#lugares").onclick = e => { const b = e.target.closest("button"); if (b) elegir(b.dataset.id); };
$("#clases").innerHTML = Object.keys(FORMA).map(c => `<div><dt>${simbolo(c)}</dt><dd>${FORMA[c][3]}</dd></div>`).join("");
elegir("restaurante");

/* ---------- manómetro ---------- */
const pres = $("#presion");
const leer = () => {
  const g = +pres.value, l = $("#lectura"), bien = Math.abs(g) <= 28;
  $("#aguja2").style.transform = `rotate(${g}deg)`;
  l.className = bien ? "bien" : "mal";
  l.textContent = bien ? "Presión correcta. Revisa también la fecha de la tarjeta." : g < 0 ? "Le falta presión: puede no llegar al fuego. Hay que recargarlo." : "Tiene presión de más. No lo golpees ni lo dejes al sol, y tráelo a revisión.";
  pres.setAttribute("aria-valuetext", bien ? "Presión correcta" : g < 0 ? "Falta presión" : "Exceso de presión");
};
pres.oninput = leer; leer();

/* ---------- próxima recarga (12 meses) ---------- */
const mes = $("#mes"), hoy = new Date(), dos = n => String(n).padStart(2, "0");
mes.max = `${hoy.getFullYear()}-${dos(hoy.getMonth() + 1)}`;
const hace = new Date(hoy.getFullYear(), hoy.getMonth() - 10, 1); mes.value = `${hace.getFullYear()}-${dos(hace.getMonth() + 1)}`;
const MESES = "enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre".split(" ");
const calcular = () => {
  const m = /^(\d{4})-(\d{1,2})$/.exec(mes.value.trim()), p = $("#proxima"), cal = $("#ag-cal");
  if (!m || +m[2] < 1 || +m[2] > 12) { p.textContent = "Elige el mes y el año que dice la tarjeta."; cal.hidden = true; $("#ag-wa").href = wa("Hola EXTINRAM, quiero recargar mi extintor."); return; }
  const a = +m[1] + 1, i = +m[2] - 1, faltan = (a - hoy.getFullYear()) * 12 + i - hoy.getMonth(), cuando = `${MESES[i]} de ${a}`;
  p.innerHTML = faltan < 0 ? `<b>Ya pasó un año:</b> le tocaba en ${cuando}.` : faltan === 0 ? "<b>Le toca este mes.</b>" : `Le toca en <b>${cuando}</b>, ${faltan === 1 ? "falta 1 mes" : `faltan ${faltan} meses`}.`;
  cal.hidden = faltan <= 0;
  const f = `${a}${dos(i + 1)}`;
  cal.href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent("Recargar extintor (EXTINRAM)")}&dates=${f}01/${f}02&details=${encodeURIComponent("WhatsApp EXTINRAM: " + NEGOCIO.telefono)}`;
  $("#ag-wa").href = wa(`Hola EXTINRAM, quiero recargar mi extintor. La última recarga fue en ${MESES[i]} de ${m[1]}.`);
};
mes.oninput = calcular; $("#f-fecha").onsubmit = e => e.preventDefault(); calcular();

/* ---------- cotización ---------- */
const v = id => $("#" + id).value.trim();
const armar = () => {
  const t = ["Hola EXTINRAM, quiero una cotización.", `Necesito: ${v("c-serv")}`, `Cantidad: ${Math.max(1, parseInt(v("c-cant")) || 1)}`,
    v("c-zona") && `Zona: ${v("c-zona")}`, v("c-det") && `Detalle: ${v("c-det")}`, v("c-nombre") && `Soy: ${v("c-nombre")}`].filter(Boolean).join("\n");
  $("#c-msj").textContent = t; $("#c-enviar").href = wa(t);
};
const cot = $("#f-cotiza"); cot.oninput = armar; cot.onsubmit = e => { e.preventDefault(); $("#c-enviar").click(); };
$$("[data-serv]").forEach(a => a.addEventListener("click", () => { $("#c-serv").value = a.dataset.serv; armar(); }));
armar();
}
