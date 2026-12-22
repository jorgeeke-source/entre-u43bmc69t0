(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function safe(fn) { try { fn(); } catch (e) { if (window.console) console.warn(e); } }
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }

  window.__BRAND__ = {
    phs: [
      { id: "quatrium", n: 1, name: "PH Quatrium", zone: "Vía Porras, San Francisco", lat: 8.9965, lng: -79.5062, img: "assets/img/ph-quatrium.webp",
        txt: "Edificio residencial con lobby y zona de coworking, gimnasio, cine, salón de juegos y terraza con piscina." },
      { id: "asia", n: 2, name: "PH Asia Costa del Mar", zone: "Costa del Este", lat: 9.0112, lng: -79.4672, img: "assets/img/ph-asia.webp",
        txt: "Edificio residencial con piscina, gimnasio, canchas deportivas, salón de eventos y seguridad 24/7." },
      { id: "lumiere", n: 3, name: "PH Lumiere", zone: "Costa del Este", lat: 9.0152, lng: -79.4608, img: "assets/img/ph-lumiere.webp",
        txt: "Complejo de 2 torres con piscinas, gimnasio, cancha de squash, parque infantil y salón de eventos." },
      { id: "vivendi", n: 4, name: "PH Vivendi Green", zone: "Bella Vista", lat: 9.0242, lng: -79.5248, img: "assets/img/ph-vivendi.webp",
        txt: "Complejo de 2 torres con dos áreas comunes, piscinas, jacuzzis, sauna, gimnasio y rooftop." },
      { id: "element", n: 5, name: "PH Element Tower", zone: "Av. Balboa", lat: 8.9802, lng: -79.5284, img: "assets/img/ph-element.webp",
        txt: "Complejo residencial con piscina, terraza, sala de eventos, squash, sauna, jacuzzi y rooftop." },
      // Sin descripción confirmada: solo nombre y zona (con foto)
      { id: "aqualina", n: 6, name: "PH Aqualina", zone: "Punta Pacífica", lat: 8.97626, lng: -79.50869, img: "assets/img/ph-aqualina.webp" },
      { id: "yacht", n: 7, name: "PH Yacht Club", zone: "Av. Balboa, Bella Vista", lat: 8.9724, lng: -79.5285, img: "assets/img/ph-yacht.webp" },
      { id: "marina", n: 8, name: "PH Marina Park", zone: "Av. Balboa, Bella Vista", lat: 8.9745, lng: -79.5262, img: "assets/img/ph-marina.webp" },
      { id: "coco", n: 9, name: "PH Coco Place", zone: "Coco del Mar", lat: 8.9959, lng: -79.4966, img: "assets/img/ph-coco.webp" },
      { id: "versalle", n: 10, name: "PH Parque de Versalles", zone: "Versalles, Juan Díaz", lat: 9.0395, lng: -79.4206, img: "assets/img/ph-versalle.webp" }
    ],
    // Casos tomados del texto del informe de gestión operativa (enero 2026)
    cases: [
      { k: "baldosas", bt: "Piso con baldosas sueltas", b: "Cuatro baldosas presentaban desprendimiento y levantamiento del piso.",
        at: "Baldosas reparadas", a: "Se realizó la reparación de las cuatro (4) baldosas afectadas.",
        ab: "Antes: baldosas levantadas y área acordonada", aa: "Después: baldosas del lobby reparadas" },
      { k: "fisura", bt: "Fisuras y zonas deterioradas", b: "Pared con fisuras y desprendimientos sobre el zócalo.",
        at: "Pared saneada y con acabado restituido", a: "Resane con material compatible, nivelación del sustrato y acabado final con continuidad estética.",
        ab: "Antes: pared con fisura sobre el zócalo", aa: "Después: pared reparada y pintada" },
      { k: "pluma", bt: "Pluma de agua con fuga", b: "La pluma de agua del estacionamiento E2 no controlaba el suministro.",
        at: "Pluma reemplazada", a: "Reemplazo de la pluma de agua, garantizando la correcta operación y control del suministro.",
        ab: "Antes: pluma de agua con fuga", aa: "Después: pluma de agua nueva instalada" },
      { k: "luminaria", bt: "Luminarias defectuosas", b: "Dos luminarias sin funcionar entre el lobby principal y el lobby de ascensores.",
        at: "Luminarias reemplazadas", a: "Se realizó el reemplazo de las dos (2) luminarias defectuosas.",
        ab: "Antes: luminaria apagada en el techo", aa: "Después: luminaria nueva encendida" },
      { k: "gas", bt: "Tanques de gas por mantener", b: "Superficie exterior de los tanques con suciedad y residuos; señalización por renovar.",
        at: "Tanques protegidos y señalizados", a: "Limpieza técnica, pintura protectora anticorrosiva y reemplazo de letreros de seguridad.",
        ab: "Antes: trabajos de limpieza en el cuarto de tanques", aa: "Después: tanques limpios y pintados" }
    ],
    services: {
      adm: ["Administrativo", "Recursos humanos, informes y comunicación."],
      ope: ["Operativo", "Planificación, ejecución y seguimiento de los trabajos proyectados."],
      leg: ["Legal", "Asesoramiento en derecho laboral, comercial y fiscal."],
      con: ["Contable", "Recaudación de cuotas, control de gastos y optimización de costos."],
      inf: ["Informes a la Junta", "Informes periódicos detallados para la Junta Directiva."],
      ana: ["Análisis operativo", "Auditoría de la propiedad y mejoras de sistemas y equipos del PH."]
    }
  };
  var B = window.__BRAND__;

  /* Menú móvil y encabezado */
  safe(function () {
    var btn = $("#menuBtn"), nav = $("#nav"), header = $(".site-header");
    function close() { nav.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); document.body.style.overflow = ""; }
    btn.addEventListener("click", function () {
      var open = !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });
    $$("a", nav).forEach(function (a) { a.addEventListener("click", close); });
    window.addEventListener("scroll", function () { header.classList.toggle("is-scrolled", window.scrollY > 10); }, { passive: true });
  });

  /* Hero: secuencia de fotos en fundido (no corre con movimiento reducido) */
  safe(function () {
    var film = $("#heroFilm");
    if (!film) return;
    var slides = $$(".hero-slide", film);
    var bars = $$("#heroProgress > span");
    var label = $("#heroLabel");
    if (reduced || slides.length < 2) return;
    var idx = 0, timer = null, loaded = false, visible = true;
    var STEP = 7000;

    // Las fotos 2 en adelante se cargan después de la página, para no retrasar la primera
    function loadRest() {
      if (loaded) return;
      loaded = true;
      slides.slice(1).forEach(function (p) {
        $$("source", p).forEach(function (s) { s.srcset = s.getAttribute("data-srcset"); });
        var im = $("img", p);
        im.src = im.getAttribute("data-src");
      });
    }

    function go(n) {
      var next = n % slides.length;
      slides[idx].classList.remove("is-on");
      slides[next].classList.add("is-on");
      bars.forEach(function (b, k) {
        b.classList.toggle("is-on", k === next);
        b.classList.toggle("is-done", k < next);
      });
      label.classList.add("is-fading");
      setTimeout(function () {
        label.textContent = slides[next].getAttribute("data-label");
        label.classList.remove("is-fading");
      }, 500);
      idx = next;
    }
    function schedule() {
      clearTimeout(timer);
      if (!visible || document.hidden || document.documentElement.classList.contains("lb-open")) return;
      timer = setTimeout(function () { go(idx + 1); schedule(); }, STEP);
    }
    function pause(p) {
      film.classList.toggle("is-paused", p);
      if (p) clearTimeout(timer); else schedule();
    }

    if (document.readyState === "complete") setTimeout(loadRest, 800);
    else window.addEventListener("load", function () { setTimeout(loadRest, 800); });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) {
        visible = en[0].isIntersecting;
        pause(!visible);
      }, { threshold: 0.2 }).observe(film);
    }
    document.addEventListener("visibilitychange", function () { pause(document.hidden || !visible); });
    window.addEventListener("lb:open", function () { pause(true); });
    window.addEventListener("lb:close", function () { pause(document.hidden || !visible); });
    schedule();
  });

  /* Aparición al hacer scroll */
  safe(function () {
    var els = $$(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("is-in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.05, rootMargin: "0px 0px -6% 0px" });
    els.forEach(function (e, i) {
      e.style.transitionDelay = ((i % 4) * 70) + "ms";
      io.observe(e);
    });
    // Red de seguridad: nada queda oculto
    setTimeout(function () { els.forEach(function (e) { e.classList.add("is-in"); }); }, 4500);
  });

  /* Parallax por transform (2-3 capas por escena). Desactivado con movimiento reducido. */
  safe(function () {
    if (reduced) return;
    var layers = $$("[data-depth]");
    var ticking = false;
    function update() {
      var vh = window.innerHeight;
      layers.forEach(function (el) {
        var host = el.closest("section") || el.parentElement;
        var r = host.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        var center = r.top + r.height / 2 - vh / 2;
        var d = (parseFloat(el.getAttribute("data-depth")) || 0) * (window.innerWidth < 860 ? 0.55 : 1);
        el.style.setProperty("--py", (-center * d).toFixed(1) + "px");
      });
      ticking = false;
    }
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  });

  /* Indicador de piso + menú activo */
  safe(function () {
    var floor = $("#floor"), num = $("#floorNum"), name = $("#floorName"), arrow = $("#floorArrow");
    var secs = $$("section[data-floor]");
    var navLinks = $$(".nav a[href^='#']");
    var last = window.scrollY, current = null;
    function tick() {
      var y = window.scrollY, mid = window.innerHeight * 0.4, active = secs[0];
      secs.forEach(function (s) { if (s.getBoundingClientRect().top <= mid) active = s; });
      arrow.classList.toggle("down", y > last);
      last = y;
      floor.classList.toggle("is-on", y > 200);
      if (active !== current) {
        current = active;
        num.textContent = active.getAttribute("data-floor");
        name.textContent = active.getAttribute("data-name");
        navLinks.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("href") === "#" + active.id); });
      }
    }
    window.addEventListener("scroll", function () { requestAnimationFrame(tick); }, { passive: true });
    tick();
  });

  /* Antes y después */
  safe(function () {
    var stage = $("#baStage"), range = $("#baRange");
    var tabs = $$(".ba-tabs button");
    function setPos(v) { stage.style.setProperty("--pos", v + "%"); }
    range.addEventListener("input", function () { setPos(range.value); });
    function show(i) {
      var c = B.cases[i];
      $("#baBeforeT").textContent = c.bt; $("#baBeforeP").textContent = c.b;
      $("#baAfterT").textContent = c.at; $("#baAfter").textContent = c.a;
      var ib = $("#baImgBefore"), ia = $("#baImgAfter");
      ib.src = "assets/img/ba-" + c.k + "-antes.webp"; ib.alt = c.ab;
      ia.src = "assets/img/ba-" + c.k + "-despues.webp"; ia.alt = c.aa;
      tabs.forEach(function (t, k) { t.setAttribute("aria-selected", String(k === i)); });
      // pequeña invitación a deslizar
      if (reduced) { range.value = 50; setPos(50); return; }
      var from = 78, to = 50, t0 = null;
      function anim(ts) {
        if (!t0) t0 = ts;
        var p = Math.min(1, (ts - t0) / 700), e = 1 - Math.pow(1 - p, 3);
        var v = from + (to - from) * e;
        range.value = v; setPos(v);
        if (p < 1) requestAnimationFrame(anim);
      }
      requestAnimationFrame(anim);
    }
    tabs.forEach(function (t, i) { t.addEventListener("click", function () { show(i); }); });
    setPos(50);
    // precargar los pares
    B.cases.forEach(function (c) { ["antes", "despues"].forEach(function (t) { var im = new Image(); im.src = "assets/img/ba-" + c.k + "-" + t + ".webp"; }); });
  });

  /* Galería: filtros, video en bucle y visor ampliado */
  safe(function () {
    var grid = $("#gGrid"), lb = $("#lb");
    if (!grid || !lb) return;
    var items = $$(".g-item", grid);
    var lbImg = $("#lbImg"), lbVideo = $("#lbVideo"), lbCap = $("#lbCap"), lbCount = $("#lbCount");
    var current = 0, visible = items, lastFocus = null;
    var avif = false;
    (function () {
      var t = new Image();
      t.onload = function () { avif = t.width > 0; };
      t.src = "data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAAB0AAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAIAAAACAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQ0MAAAAABNjb2xybmNseAACAAIAAYAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAACVtZGF0EgAKCBgANogQEAwgMg8f8D///8WfhwB8+ErK42A=";
    })();

    // Video de la cuadrícula: solo se reproduce mientras se ve (nunca con movimiento reducido)
    var tileVideo = $(".g-video", grid), tileVisible = false;
    function playTile() {
      if (!tileVideo || reduced || !tileVisible || document.documentElement.classList.contains("lb-open")) return;
      if (tileVideo.preload === "none") { tileVideo.preload = "auto"; tileVideo.load(); }
      var p = tileVideo.play();
      if (p && p.catch) p.catch(function () {});
    }
    if (tileVideo && !reduced && "IntersectionObserver" in window) {
      new IntersectionObserver(function (en) {
        en.forEach(function (e) {
          tileVisible = e.isIntersecting;
          if (tileVisible) playTile(); else tileVideo.pause();
        });
      }, { threshold: 0.25 }).observe(tileVideo);
    }

    function show(idx) {
      current = (idx + visible.length) % visible.length;
      var btn = $(".g-btn", visible[current]);
      var cap = $(".g-cap", btn).textContent;
      lbCap.textContent = cap;
      lbCount.textContent = (current + 1) + " / " + visible.length;
      var vid = btn.getAttribute("data-video");
      if (vid) {
        lbImg.hidden = true;
        lbImg.removeAttribute("src");
        lbVideo.hidden = false;
        lbVideo.textContent = "";
        ["webm", "mp4"].forEach(function (ext) {
          var so = document.createElement("source");
          so.src = vid + "." + ext; so.type = "video/" + ext;
          lbVideo.appendChild(so);
        });
        lbVideo.setAttribute("aria-label", cap);
        lbVideo.load();
        if (!reduced) { var p = lbVideo.play(); if (p && p.catch) p.catch(function () {}); }
      } else {
        lbVideo.pause();
        lbVideo.hidden = true;
        lbVideo.textContent = "";
        lbImg.hidden = false;
        lbImg.classList.add("is-loading");
        lbImg.onload = function () { lbImg.classList.remove("is-loading"); };
        lbImg.width = +btn.getAttribute("data-w");
        lbImg.height = +btn.getAttribute("data-h");
        lbImg.src = btn.getAttribute("data-full") + (avif ? ".avif" : ".webp");
        lbImg.alt = cap;
      }
    }
    function open(idx) {
      lastFocus = document.activeElement;
      if (typeof lb.showModal === "function") lb.showModal(); else lb.setAttribute("open", "");
      document.documentElement.style.overflow = "hidden";
      document.documentElement.classList.add("lb-open");
      var cerrar = $("#lbClose");
      if (cerrar) cerrar.focus();
      if (tileVideo) tileVideo.pause();
      window.dispatchEvent(new Event("lb:open"));
      show(idx);
    }
    function close() {
      lbVideo.pause();
      if (typeof lb.close === "function" && lb.open) lb.close();
      else { lb.removeAttribute("open"); onClosed(); }
    }
    function onClosed() {
      document.documentElement.style.overflow = "";
      document.documentElement.classList.remove("lb-open");
      lbVideo.pause();
      window.dispatchEvent(new Event("lb:close"));
      playTile();
      if (lastFocus) lastFocus.focus();
    }
    lb.addEventListener("close", onClosed);
    lb.addEventListener("cancel", function () { setTimeout(function () { if (!lb.open) onClosed(); }, 0); });

    items.forEach(function (it) {
      $(".g-btn", it).addEventListener("click", function () { open(visible.indexOf(it)); });
    });
    $("#lbClose").addEventListener("click", close);
    $("#lbPrev").addEventListener("click", function () { show(current - 1); });
    $("#lbNext").addEventListener("click", function () { show(current + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target === $("#lbStage")) close(); });
    lb.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); show(current + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); show(current - 1); }
    });

    // Deslizar en móvil
    var x0 = null;
    $("#lbStage").addEventListener("pointerdown", function (e) { x0 = e.clientX; });
    $("#lbStage").addEventListener("pointerup", function (e) {
      if (x0 === null) return;
      var dx = e.clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
    });
  });

  /* Cotizador: abre WhatsApp con el resumen y envía una copia por correo (enviar.php) */
  safe(function () {
    var form = $("#qform"), list = $("#summaryList"), status = $("#formStatus");
    var t = $("#fT");
    if (t) t.value = String(Date.now());

    function renderSummary() {
      var sel = $$("input[name='s[]']:checked", form).map(function (i) { return i.value; });
      list.textContent = "";
      if (!sel.length) {
        var li0 = document.createElement("li");
        li0.className = "muted"; li0.textContent = "Aún no eliges áreas.";
        list.appendChild(li0);
        return;
      }
      sel.forEach(function (k) {
        var s = B.services[k], li = document.createElement("li");
        var st = document.createElement("strong"); st.textContent = s[0];
        li.appendChild(st); li.appendChild(document.createTextNode(s[1]));
        list.appendChild(li);
      });
    }
    $$("input[name='s[]']", form).forEach(function (i) { i.addEventListener("change", renderSummary); });

    function valor(id) { var el = $("#" + id); return el ? String(el.value).trim() : ""; }
    function datos() {
      return {
        ph: valor("fPh"), unidades: valor("fUnits"), zona: valor("fZone"),
        nombre: valor("fName"), contacto: valor("fContact"),
        servicios: $$("input[name='s[]']:checked", form).map(function (i) { return B.services[i.value][0]; })
      };
    }
    function mensajeWhatsApp() {
      var d = datos(), l = ["Hola Entreinmuebles, quiero cotizar la administración de un PH."];
      if (d.ph) l.push("PH: " + d.ph);
      if (d.unidades) l.push("Unidades aproximadas: " + d.unidades);
      if (d.zona) l.push("Ubicación: " + d.zona);
      if (d.servicios.length) l.push("Servicios de interés: " + d.servicios.join(", "));
      if (d.nombre) l.push("Nombre: " + d.nombre);
      if (d.contacto) l.push("Contacto: " + d.contacto);
      return "https://wa.me/" + form.getAttribute("data-wa") + "?text=" + encodeURIComponent(l.join("\n"));
    }
    function abrirWhatsApp() {
      var url = mensajeWhatsApp(), w = window.open(url, "_blank", "noopener");
      // Si el navegador bloquea la pestaña nueva, abre WhatsApp en la misma
      if (!w) location.href = url;
    }

    function mostrar(tipo, texto, conWhatsApp) {
      status.hidden = false;
      status.className = "form-status is-" + tipo;
      status.textContent = "";
      var p = document.createElement("strong"); p.textContent = texto;
      status.appendChild(p);
      if (conWhatsApp) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "form-status-wa"; b.textContent = "Enviar por WhatsApp";
        b.addEventListener("click", abrirWhatsApp);
        status.appendChild(b);
      }
      status.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "nearest" });
    }

    function validar() {
      var bad = null;
      $$("[required]", form).forEach(function (f) {
        var v = String(f.value).trim(), invalid = f.type === "checkbox" ? !f.checked : !v;
        if (!invalid && f.id === "fContact") {
          invalid = !(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || /^[+()0-9\s.-]{7,20}$/.test(v));
        }
        f.classList.toggle("is-invalid", invalid);
        f.setAttribute("aria-invalid", String(invalid));
        if (invalid && !bad) bad = f;
      });
      return bad;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var bad = validar();
      if (bad) {
        mostrar("error", "Revisa los campos marcados.", false);
        bad.focus();
        return;
      }
      var cuerpo = new FormData(form);
      // WhatsApp se abre dentro del mismo clic, sin esperar al correo, para que el navegador no lo bloquee
      abrirWhatsApp();
      // Copia por correo en segundo plano: keepalive la completa aunque se cambie de pestaña
      try {
        fetch(form.getAttribute("action"), {
          method: "POST", body: cuerpo, headers: { Accept: "application/json" }, keepalive: true
        }).catch(function () {});
      } catch (err) {}
      mostrar("ok", "Listo. Se abrió WhatsApp con tu solicitud: solo falta tocar Enviar en el chat.", false);
      form.reset();
      renderSummary();
      if (t) t.value = String(Date.now());
    });
    $$("[required]", form).forEach(function (f) {
      f.addEventListener("input", function () { f.classList.remove("is-invalid"); f.removeAttribute("aria-invalid"); });
      f.addEventListener("change", function () { f.classList.remove("is-invalid"); f.removeAttribute("aria-invalid"); });
    });

    // Resultado cuando el formulario se envió sin JavaScript
    if (/[?&]enviado=1/.test(location.search)) mostrar("ok", "Gracias, te responderemos pronto.", false);
    if (/[?&]error=1/.test(location.search)) mostrar("error", "No pudimos enviar tu solicitud. Puedes enviarla por WhatsApp:", true);
  });

  /* Mapa de PH por zona: imagen estática + puntos interactivos */
  safe(function () {
    // Límites de la imagen en coordenadas de tesela (zoom 14)
    var X0 = 4571.818666666667, Y0 = 7778.539295813657, X1 = 4578.053688888889, Y1 = 7782.317788695588, N = Math.pow(2, 14);
    function pos(lat, lng) {
      var x = (lng + 180) / 360 * N;
      var y = (1 - Math.asinh(Math.tan(lat * Math.PI / 180)) / Math.PI) / 2 * N;
      return [(x - X0) / (X1 - X0) * 100, (y - Y0) / (Y1 - Y0) * 100];
    }
    var pins = $("#mapPins"), card = $("#mapCard"), byId = {};
    B.phs.forEach(function (p) {
      var xy = pos(p.lat, p.lng), b = document.createElement("button");
      b.className = "pin"; b.type = "button"; b.setAttribute("data-n", p.n);
      b.setAttribute("aria-label", p.name + ", " + p.zone);
      if (!reduced) { var pu = document.createElement("span"); pu.className = "pin-pulse"; b.appendChild(pu); }
      b.addEventListener("click", function () { select(p.id); });
      pins.appendChild(b); byId[p.id] = { p: p, el: b, xy: xy };
    });
    // Separa los puntos que quedan encimados (mismo sector) según el ancho real del mapa
    function place() {
      var w = pins.clientWidth, h = pins.clientHeight, min = 30, ids = Object.keys(byId);
      if (!w || !h) return;
      var pt = ids.map(function (k) { return [byId[k].xy[0] / 100 * w, byId[k].xy[1] / 100 * h]; });
      for (var it = 0; it < 40; it++) {
        var moved = false;
        for (var i = 0; i < pt.length; i++) for (var j = i + 1; j < pt.length; j++) {
          var dx = pt[j][0] - pt[i][0], dy = pt[j][1] - pt[i][1], d = Math.sqrt(dx * dx + dy * dy);
          if (d < min) {
            if (d < 0.01) { dx = 1; dy = 0; d = 1; }
            var push = (min - d) / 2;
            pt[i][0] -= dx / d * push; pt[i][1] -= dy / d * push;
            pt[j][0] += dx / d * push; pt[j][1] += dy / d * push;
            moved = true;
          }
        }
        if (!moved) break;
      }
      ids.forEach(function (k, i) {
        var x = Math.min(Math.max(pt[i][0], 18), w - 18), y = Math.min(Math.max(pt[i][1], 18), h - 18);
        byId[k].el.style.left = (x / w * 100) + "%"; byId[k].el.style.top = (y / h * 100) + "%";
      });
    }
    place();
    if (window.ResizeObserver) new ResizeObserver(place).observe(pins);
    else window.addEventListener("resize", place);
    function select(id, scroll) {
      var p = byId[id].p;
      Object.keys(byId).forEach(function (k) { byId[k].el.classList.toggle("is-active", k === id); });
      $$(".ph-card").forEach(function (c) { c.classList.toggle("is-active", c.getAttribute("data-id") === id); });
      card.textContent = "";
      card.classList.toggle("no-img", !p.img);
      if (p.img) {
        var im = document.createElement("img"); im.src = p.img.replace(".webp", "-400.webp"); im.alt = "";
        card.appendChild(im);
      }
      var box = document.createElement("div"), st = document.createElement("strong"), zn = document.createElement("span");
      st.textContent = p.name; zn.textContent = p.zone; box.appendChild(st); box.appendChild(zn);
      if (p.txt) { var tx = document.createElement("p"); tx.textContent = p.txt; box.appendChild(tx); }
      card.appendChild(box);
      card.classList.remove("is-in"); void card.offsetWidth; card.classList.add("is-in");
      if (scroll && window.innerWidth < 860) $("#mapa").scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
    }
    $$(".ph-card").forEach(function (c) { c.addEventListener("click", function () { select(c.getAttribute("data-id"), true); }); });
    select("quatrium");
  });

  /* Afiche de Trivali ampliado */
  safe(function () {
    var btn = $("#flyerOpen"), dlg = $("#lbFlyer"), last = null;
    if (!btn || !dlg) return;
    function done() { document.documentElement.style.overflow = ""; document.documentElement.classList.remove("lb-open"); if (last) last.focus(); }
    btn.addEventListener("click", function () {
      last = document.activeElement;
      if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
      document.documentElement.style.overflow = "hidden";
      document.documentElement.classList.add("lb-open");
      $("#lbFlyerClose").focus();
    });
    function close() { if (typeof dlg.close === "function" && dlg.open) dlg.close(); else { dlg.removeAttribute("open"); done(); } }
    dlg.addEventListener("close", done);
    $("#lbFlyerClose").addEventListener("click", close);
    dlg.addEventListener("click", function (e) { if (e.target === dlg || e.target === $("#lbFlyerStage")) close(); });
  });

  /* Mapa de contacto: al tocarlo, elegir Google Maps o Waze */
  safe(function () {
    var box = $("#mapChoose"), hit = $("#mapHit"), pin = $("#mapPin"), cancel = $("#mapChooseX");
    if (!box || !hit) return;
    var origen = null;
    function abrir(e) { origen = e.currentTarget; box.hidden = false; hit.setAttribute("aria-expanded", "true"); box.querySelector("a").focus(); }
    function cerrar() { box.hidden = true; hit.setAttribute("aria-expanded", "false"); if (origen) origen.focus(); }
    hit.addEventListener("click", abrir);
    if (pin) pin.addEventListener("click", abrir);
    if (cancel) cancel.addEventListener("click", cerrar);
    box.addEventListener("keydown", function (e) { if (e.key === "Escape") cerrar(); });
    $$("#mapChoose a").forEach(function (a) { a.addEventListener("click", function () { box.hidden = true; }); });
  });
})();
