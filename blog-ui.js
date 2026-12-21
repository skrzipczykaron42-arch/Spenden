/* Gemeinsame Funktionen für Startseite und Tagebuch – hier musst du nichts ändern. */
window.BLOG = (() => {
  const MONATE = ["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];

  const parse = s => { const [y, m, d] = String(s).split("-").map(Number); return new Date(y, (m || 1) - 1, d || 1); };
  const slug = p => (p.datum + "-" + (p.titel || ""))
    .toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const fmt = d => `${d.getDate()}. ${MONATE[d.getMonth()]} ${d.getFullYear()}`;

  // Beiträge sortiert, neueste zuerst
  const posts = () => (Array.isArray(window.BEITRAEGE) ? window.BEITRAEGE : [])
    .filter(p => p && p.datum && p.titel)
    .map(p => ({ ...p, _d: parse(p.datum), _id: slug(p), bilder: Array.isArray(p.bilder) ? p.bilder : [] }))
    .sort((a, b) => b._d - a._d);

  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const meta = p => { const m = el("div", "meta"); m.append(el("span", "", fmt(p._d))); if (p.ort) m.append(el("span", "", p.ort)); return m; };

  // Kurzvorschau als Karten (Startseite)
  function cards(target, limit) {
    const list = posts().slice(0, limit || 3);
    target.textContent = "";
    list.forEach(p => {
      const a = el("a", "pcard"); a.href = "tagebuch.html#" + p._id;
      const ph = el("div", "ph");
      if (p.bilder[0]) { const img = el("img"); img.src = p.bilder[0]; img.alt = p.titel; img.loading = "lazy"; ph.append(img); }
      else ph.append(placeholder());
      const tx = el("div", "tx");
      tx.append(meta(p), el("h3", "", p.titel), el("p", "", String(p.text || "").split(/\n\s*\n/)[0]));
      a.append(ph, tx); target.append(a);
    });
    return list.length;
  }

  function placeholder() {
    const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("viewBox", "0 0 400 300"); s.setAttribute("aria-hidden", "true");
    s.innerHTML = '<rect width="400" height="300" fill="#e9d2a6"/><circle cx="270" cy="150" r="46" fill="#fff2cf"/><path d="M0 190c80-30 160-10 240-24s120-10 160 0v134H0z" fill="#8fa27a"/><path d="M0 230c90-20 180 0 260-14s110-6 140 0v84H0z" fill="#2f5a40"/>';
    return s;
  }

  // Vollständige Beiträge (Tagebuch-Seite)
  function full(target) {
    const list = posts();
    target.textContent = "";
    list.forEach(p => {
      const art = el("article", "entry"); art.id = p._id;
      const side = el("aside");
      side.append(el("div", "d", String(p._d.getDate()).padStart(2, "0")), el("div", "m", MONATE[p._d.getMonth()] + " " + p._d.getFullYear()));
      if (p.ort) side.append(el("div", "o", p.ort));
      const main = el("div");
      main.append(el("h2", "", p.titel));
      const body = el("div", "body");
      String(p.text || "").split(/\n\s*\n/).forEach(t => t.trim() && body.append(el("p", "", t.trim())));
      main.append(body);
      if (p.bilder.length) {
        const g = el("div", "gal" + (p.bilder.length === 1 ? " n1" : p.bilder.length === 2 ? " n2" : ""));
        p.bilder.forEach((src, i) => {
          const b = el("button"); b.type = "button"; b.setAttribute("aria-label", "Foto vergrößern");
          const img = el("img"); img.src = src; img.alt = p.titel + " – Foto " + (i + 1); img.loading = "lazy";
          b.append(img); b.addEventListener("click", () => lightbox(p.bilder, i, p.titel)); g.append(b);
        });
        main.append(g);
      }
      const sh = el("button", "share", "Link zu diesem Beitrag kopieren"); sh.type = "button";
      sh.addEventListener("click", () => copy(location.href.split("#")[0] + "#" + p._id, "Link kopiert"));
      main.append(sh);
      art.append(side, main); target.append(art);
    });
    return list.length;
  }

  // Bildansicht
  let lb;
  function lightbox(srcs, i, title) {
    if (!lb) {
      lb = el("dialog", "lb");
      lb.innerHTML = '<button class="x" type="button" aria-label="Schließen">×</button><button class="nv pv" type="button" aria-label="Vorheriges Foto">‹</button><button class="nv nx" type="button" aria-label="Nächstes Foto">›</button><figure><img alt=""><figcaption></figcaption></figure>';
      document.body.append(lb);
      lb.querySelector(".x").onclick = () => lb.close();
      lb.addEventListener("click", e => { if (e.target === lb || e.target.tagName === "FIGURE") lb.close(); });
      lb.addEventListener("keydown", e => { if (e.key === "ArrowLeft") lb._go(-1); if (e.key === "ArrowRight") lb._go(1); });
      lb.querySelector(".pv").onclick = () => lb._go(-1);
      lb.querySelector(".nx").onclick = () => lb._go(1);
    }
    let k = i;
    const show = () => {
      lb.querySelector("img").src = srcs[k];
      lb.querySelector("img").alt = title;
      lb.querySelector("figcaption").textContent = `${title} · ${k + 1} / ${srcs.length}`;
      lb.querySelectorAll(".nv").forEach(b => b.hidden = srcs.length < 2);
    };
    lb._go = d => { k = (k + d + srcs.length) % srcs.length; show(); };
    show(); lb.showModal();
  }

  // Kopieren + Hinweis
  let tt;
  async function copy(txt, label) {
    try { await navigator.clipboard.writeText(txt); }
    catch { const t = el("textarea"); t.value = txt; document.body.append(t); t.select(); document.execCommand("copy"); t.remove(); }
    let toast = document.querySelector(".toast");
    if (!toast) { toast = el("div", "toast"); toast.setAttribute("role", "status"); document.body.append(toast); }
    toast.textContent = label || "Kopiert"; toast.classList.add("show");
    clearTimeout(tt); tt = setTimeout(() => toast.classList.remove("show"), 1800);
  }

  // Navigation einfärben, sobald gescrollt wird
  function nav() {
    const n = document.querySelector("nav.top");
    if (!n) return;
    const on = () => n.classList.toggle("solid", scrollY > 30);
    addEventListener("scroll", on, { passive: true }); on();
  }

  return { posts, cards, full, copy, nav, fmt };
})();
