{
const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const quieto = matchMedia("(prefers-reduced-motion:reduce)").matches;
/* Club del Augurey: cada aventura es un nido según su estado */
const TIPOS = [["r","rápidos","flor"],["n","normales","capullo"],["l","lentos","brote"],["s","sin desglose","planta"],["f","faltas","hoyo"]];
const UNO = {r:"rápido",n:"normal",l:"lento",f:"falta"};
const pct = (a,b) => (100*a/b).toLocaleString("es-AR",{maximumFractionDigits:1}) + " %";
const suma = avs => avs.reduce((t,a) => { TIPOS.forEach(([k]) => t[k] += a[k]||0); return t; }, {r:0,n:0,l:0,s:0,f:0});
const total = c => TIPOS.reduce((t,[k]) => t + (c[k]||0), 0);
const cerradas = p => p.aventuras.filter(a => a.estado !== "En curso");
const frase = c => TIPOS.filter(([k]) => c[k]).map(([k,n]) => k === "s" ? c[k] + " jugados, sin desglose" : c[k] === 1 ? "1 " + UNO[k] : c[k] + " " + n).join(", ");
const matas = (p,n,d=0) => Array.from({length:n}, (_,i) => `<i class="p ${p}" style="--i:${d+i}"></i>`).join("");
const habs = datos => datos.map(([a,b,i="estrella"]) => `<li><img src="img/${i}.webp" alt=""><h3>${esc(a)}</h3><p>${esc(b)}</p></li>`).join("");
const marco = (id,c) => `<div class="retrato" style="--c:${c}"><div><img src="img/${id}_4.webp" alt=""></div><img src="img/marco.webp" alt=""></div>`;

/* Si una imagen falla por mala señal, la vuelve a pedir hasta cuatro veces */
const otra = i => {
  const n = +(i.dataset.intento || 0); if (n >= 4 || !i.getAttribute("src")) return;
  i.dataset.intento = n+1;
  setTimeout(() => {
    const u = t => t.split("?")[0] + "?r=" + (n+1), f = i.closest("picture")?.querySelector("source");
    if (f) f.srcset = u(f.getAttribute("srcset"));
    i.src = u(i.getAttribute("src"));
  }, 700 * 2**n);
};
addEventListener("error", e => { if (e.target instanceof HTMLImageElement) { e.target.style.visibility = "hidden"; otra(e.target); } }, true);
addEventListener("load", e => { if (e.target instanceof HTMLImageElement) e.target.style.visibility = ""; }, true);
document.querySelectorAll("img[src]").forEach(i => { if (i.complete && !i.naturalWidth) { i.style.visibility = "hidden"; otra(i); } });

/* Título: flechas para moverse por el menú y un miembro distinto en el sendero cada vez */
if ($(".inicio")) {
  const ops = [...document.querySelectorAll(".menu nav a")];
  addEventListener("keydown", e => {
    const d = {ArrowDown:1,ArrowUp:-1}[e.key]; if (!d) return;
    e.preventDefault();
    const i = ops.indexOf(document.activeElement);
    ops[i < 0 ? (d > 0 ? 0 : ops.length-1) : (i+d+ops.length) % ops.length].focus();
  });
  const m = MIEMBROS[Math.floor(Math.random() * MIEMBROS.length)], s = $(".hana");
  s.querySelector("img").src = `img/${m.id}_1.webp`; s.querySelector("img").alt = `${m.nombre}, de pie en el sendero`;
  s.querySelector(".parpadeo img").src = `img/${m.id}_2.webp`;
}

/* Datos comunes */
const NIDO = {Finalizado: "flor", Abierto: "capullo", Inactivo: "brote"};
const ESTADOS = [["Finalizado", "con pichón: finalizadas"], ["Abierto", "con huevo: abiertas"], ["Inactivo", "vacíos: inactivas"]];
const quien = id => MIEMBROS.find(m => m.id === id);
const caras = a => `<div class="caras">${a.con.map(id => { const m = quien(id); return `<img src="img/cara_${id}.webp" alt="${esc(m.nombre)}" title="${esc(m.nombre)}" style="--c:${m.color}">`; }).join("")}${a.otros ? `<span class="meta">con ${esc(a.otros.join(", "))}</span>` : ""}</div>`;
const enlace = (a, cls = "") => a.tema ? `<a class="${cls}" href="${FORO + esc(a.tema)}" target="_blank" rel="noopener">Leer en el foro</a>` : "";
const nidito = a => `<i class="p ${NIDO[a.estado]}" title="${esc(a.estado)}"></i>`;

/* Nosotros */
if ($("#nido")) {
  $("#retrato").innerHTML = marco("augurey", "#1f3a33");
  const n = e => AVENTURAS.filter(a => a.estado === e).length;
  $("#datos").innerHTML = [["Miembros", MIEMBROS.length], ["Aventuras", AVENTURAS.length], ["Finalizadas", n("Finalizado")], ["Abiertas", n("Abierto")]].map(([a,b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("");
  let d = 0;
  $("#nido").innerHTML = ESTADOS.filter(([e]) => n(e)).map(([e, t]) => { const avs = AVENTURAS.filter(a => a.estado === e); const h = `<div class="cantero"><h3><b>${avs.length}</b>${t}</h3><div class="surco">${avs.map(a => `<i class="p ${NIDO[e]}" style="--i:${d++}" title="${esc(a.nombre)}"></i>`).join("")}</div></div>`; return h; }).join("");
  $("#llover").addEventListener("click", () => { const h = $("#nido"); h.classList.remove("regando"); void h.offsetWidth; h.classList.add("regando"); });
  $("#socios").innerHTML = MIEMBROS.map(m => `<a href="jugadora.html#${m.id}" style="--c:${m.color}"><img src="img/cara_${m.id}.webp" alt=""><span>${esc(m.corto || m.nombre.split(" ")[0])}</span></a>`).join("");
  const caja = $("#frase"); let i = 0, reloj = 0;
  const escribe = () => {
    const txt = DIALOGO[i]; let k = 0; clearInterval(reloj);
    if (quieto) { caja.textContent = txt; reloj = 0; return; }
    caja.textContent = "";
    reloj = setInterval(() => { caja.textContent = txt.slice(0, ++k); if (k >= txt.length) { clearInterval(reloj); reloj = 0; } }, 22);
  };
  $("#seguir").addEventListener("click", () => {
    if (reloj) { clearInterval(reloj); reloj = 0; caja.textContent = DIALOGO[i]; return; }
    i = (i+1) % DIALOGO.length; escribe();
  });
  escribe();
}

/* Miembros */
if ($("#elige")) {
  const el = $("#elige");
  el.innerHTML = MIEMBROS.map(p => `<button type="button" role="tab" data-id="${p.id}" aria-controls="detalle"><span class="mono"><img src="img/${p.id}_1.webp" alt=""><span class="parpadeo"><img src="img/${p.id}_2.webp" alt=""></span></span>${esc(p.corto || p.nombre.split(" ")[0])}</button>`).join("");
  const abre = id => {
    const p = quien(id) || MIEMBROS[0], avs = AVENTURAS.filter(a => a.con.includes(p.id));
    el.querySelectorAll("button").forEach(b => {
      const si = b.dataset.id === p.id; b.setAttribute("aria-selected", si); b.tabIndex = si ? 0 : -1;
      b.querySelector(".mono>img").src = `img/${b.dataset.id}_${si && !quien(b.dataset.id).sinSaludo ? 3 : 1}.webp`;
      b.querySelector(".parpadeo").hidden = si && !p.sinSaludo;
    });
    const cuenta = ESTADOS.map(([e]) => [e, avs.filter(a => a.estado === e).length]).filter(x => x[1]);
    $("#detalle").innerHTML = `<div class="ficha" style="--c:${p.color}"><div>${marco(p.id, `color-mix(in srgb,${p.color} 45%,#a7c4a0)`)}<div class="cinta"><h2>${esc(p.nombre)}</h2></div></div>
      <div><p>${esc(p.linea)}</p><dl class="datos">${[["Aventuras con el club", avs.length], ...cuenta.map(([e, c]) => [e === "Finalizado" ? "Finalizadas" : e === "Abierto" ? "Abiertas" : "Inactivas", c])].map(([a,b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>
      <div class="nidos">${avs.map(nidito).join("")}</div>${p.ficha ? `<a class="btn m" style="margin-top:16px" href="${FORO + esc(p.ficha)}" target="_blank" rel="noopener">Ver su ficha</a>` : ""}</div></div>`;
    $("#misiones").innerHTML = avs.map(a => `<article class="mision"><div><h3>${esc(a.nombre)} <span class="estado">${esc(a.estado)}</span></h3><p class="meta">${esc(a.tipo)}, ${esc(a.cuando)} · ${esc(a.lugar)}</p><p>${esc(a.trama)}</p>${enlace(a)}</div>
      <div>${caras(a)}</div></article>`).join("") || `<p>Todavía no tiene aventuras en la cronología.</p>`;
  };
  el.addEventListener("click", e => { const b = e.target.closest("button"); if (b) { abre(b.dataset.id); try { history.replaceState(null, "", "#" + b.dataset.id); } catch {} } });
  el.addEventListener("keydown", e => {
    const d = {ArrowRight:1,ArrowLeft:-1}[e.key]; if (!d) return;
    const bs = [...el.children], b = bs[(bs.indexOf(document.activeElement)+d+bs.length) % bs.length]; b.focus(); b.click();
  });
  addEventListener("hashchange", () => abre(location.hash.slice(1)));
  abre(location.hash.slice(1));
}

/* Cronología */
if ($("#cronologia")) {
  const anio = a => (a.cuando.match(/20\d\d/) || ["Sin fecha"])[0];
  const grupos = [...new Set(AVENTURAS.map(anio))];
  $("#cronologia").innerHTML = grupos.map((g, k) => `<section class="${k%2 ? "panel2" : "panel"}"><h2>${g}</h2><ol class="linea">${AVENTURAS.filter(a => anio(a) === g).map(a => `<li>${nidito(a)}<article><p class="meta">${esc(a.cuando)} · ${esc(a.lugar)}</p><h3>${esc(a.nombre)} <span class="estado">${esc(a.estado)}</span></h3><p class="meta">${esc(a.tipo)}</p><p>${esc(a.trama)}</p>${caras(a)}${enlace(a)}</article></li>`).join("")}</ol></section>`).join("");
}
}

/* Mapa */
if (document.querySelector("#mapa")) {
  const $ = s => document.querySelector(s);
  const esc = t => String(t).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const quieto = matchMedia("(prefers-reduced-motion:reduce)").matches;
  /* Busca la aventura por nombre entre los personajes y las de máster */
  const todas = AVENTURAS.map(a => ({a, p: MIEMBROS.find(m => m.id === a.con[0])}));
  const busca = n => todas.find(x => x.a.nombre.toLowerCase() === n.toLowerCase());
  const pinDe = p => p ? `pin_${p.id}` : "pin_estrella";
  const ubicadas = new Set(Object.values(MAPA).flatMap(n => n.pines.map(x => x[0].toLowerCase())));
  const cuenta = id => MAPA[id].pines.length + MAPA[id].zonas.reduce((t, z) => t + cuenta(z[0]), 0);
  let nivel = "mundo", sel = null;

  const dibuja = () => {
    const n = MAPA[nivel], cadena = [];
    for (let k = nivel; k; k = MAPA[k].padre) cadena.unshift(MAPA[k].nombre);
    $("#ruta").innerHTML = cadena.map((t, i) => i === cadena.length-1 ? `<b>${esc(t)}</b>` : esc(t)).join(" › ");
    $("#volver").hidden = !n.padre;
    $("#fondo").srcset = `img/${n.img}-chico.webp 836w, img/${n.img}.webp 1672w`;
    $("#fondo").src = `img/${n.img}.webp`;
    $("#fondo").alt = `Mapa pixel art: ${n.nombre}`;
    $("#pines").innerHTML =
      n.zonas.map(([id, t, x, y]) => `<button type="button" class="pin zona" data-zona="${id}" style="left:${x}%;top:${y}%" aria-label="Acercarse a ${esc(t)}, ${cuenta(id)} aventuras"><img src="img/lupa.webp" alt=""><b>${cuenta(id)}</b><span>${esc(t)}</span></button>`).join("") +
      n.pines.map(([nom, x, y], i) => { const f = busca(nom); return `<button type="button" class="pin${x < 22 ? " izq" : x > 78 ? " der" : ""}" data-av="${esc(nom)}" style="left:${x}%;top:${y}%;--d:-${i*.4}s" aria-pressed="${sel === nom}" aria-label="${esc(nom)}"><img src="img/${pinDe(f && f.p)}.webp" alt=""><span>${esc(nom)}</span></button>`; }).join("");
  };
  const ficha = (nom, lugar) => {
    const f = busca(nom); if (!f) return;
    const {a, p} = f, c = p ? p.color : "#C98FA8";
    sel = nom;
    document.querySelectorAll(".pin[data-av]").forEach(b => b.setAttribute("aria-pressed", b.dataset.av === nom));
    $("#ficha-mapa").innerHTML = `<div class="quien" style="--c:${c}">${p ? `<img src="img/cara_${p.id}.webp" alt="">` : `<img src="img/pin_estrella.webp" alt="" style="object-fit:contain;box-shadow:none">`}<div><p class="meta">${esc(a.con.map(id => (x => x.corto || x.nombre.split(" ")[0])(MIEMBROS.find(m => m.id === id))).join(", "))}</p><h2>${esc(a.nombre)} <span class="estado">${esc(a.estado)}</span></h2></div></div>
      <p class="lugar"><img src="img/${lugar ? "pin_bandera" : "cofre"}.webp" alt="">${lugar ? esc(lugar) : "Todavía sin pin en el mapa"}</p>
      <p class="meta">${esc(a.tipo)}, ${esc(a.cuando)}</p><p>${esc(a.trama)}</p>
      ${a.tema ? `<a class="btn" style="margin-top:14px" href="${FORO + esc(a.tema)}" target="_blank" rel="noopener">Leer en el foro</a>` : ""}`;
  };
  const ir = (id, desde) => {
    if (!MAPA[id] || id === nivel) return;
    sel = null; $("#ficha-mapa").innerHTML = "";
    const m = $("#mapa"), img = $("#fondo");
    if (quieto) { nivel = id; dibuja(); return; }
    /* Acerca la vista al punto tocado, cambia de dibujo y aparece el nuevo */
    img.style.transformOrigin = desde ? `${desde[0]}% ${desde[1]}%` : "50% 50%";
    img.style.transform = desde ? "scale(2.6)" : "scale(.85)";
    m.classList.add("sale");
    setTimeout(() => {
      nivel = id; img.style.transform = ""; m.classList.remove("sale"); m.classList.add("entra");
      dibuja();
      const listo = () => requestAnimationFrame(() => requestAnimationFrame(() => m.classList.remove("entra")));
      img.complete ? listo() : (img.onload = listo, setTimeout(listo, 1500));
    }, 450);
    try { history.replaceState(null, "", "#" + id); } catch {}
  };
  $("#pines").addEventListener("click", e => {
    const b = e.target.closest(".pin"); if (!b) return;
    if (b.dataset.zona) { const z = MAPA[nivel].zonas.find(z => z[0] === b.dataset.zona); ir(z[0], [z[2], z[3]]); }
    else { const p = MAPA[nivel].pines.find(p => p[0] === b.dataset.av); ficha(p[0], p[3]); $("#ficha-mapa").scrollIntoView({behavior: quieto ? "auto" : "smooth", block: "nearest"}); }
  });
  $("#volver").addEventListener("click", () => ir(MAPA[nivel].padre));
  $("#ley").innerHTML = [...MIEMBROS.map(p => [pinDe(p), p.corto || p.nombre.split(" ")[0]]), ["lupa", "Acercarse"]].map(([i, t]) => `<span><img src="img/${i}.webp" alt="">${esc(t)}</span>`).join("");
  $("#cofre").innerHTML = todas.filter(x => !ubicadas.has(x.a.nombre.toLowerCase())).map(({a, p}) => `<button type="button" data-av="${esc(a.nombre)}" style="--c:${p ? p.color : "#C98FA8"}"><img src="img/${pinDe(p)}.webp" alt="">${esc(a.nombre)}</button>`).join("");
  $("#cofre").closest("section").hidden = !$("#cofre").children.length;
  $("#cofre").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { ficha(b.dataset.av, null); $("#ficha-mapa").scrollIntoView({behavior: quieto ? "auto" : "smooth", block: "nearest"}); } });
  const h = location.hash.slice(1); nivel = MAPA[h] ? h : "mundo";
  dibuja();
}
