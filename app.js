(() => {
  const $ = s => document.querySelector(s);
  const games = window.GAMES.map(g => ({ ...g, slug: g.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") }))
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
  let cat = "All";
  $("#count").textContent = games.length;
  $("#yr").textContent = new Date().getFullYear();

  const hue = s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);
  const shade = s => 115 + hue(s) % 50;
  const initials = n => n.replace(/\(.*\)/, "").split(/[\s.]+/).filter(Boolean).slice(0, 2).map(w => w[0]).join("").toUpperCase();
  const playable = g => !!(g.url || g.local);

  const cats = ["All", ...new Set(games.map(g => g.cat))].sort((a, b) => a === "All" ? -1 : b === "All" ? 1 : a.localeCompare(b));
  $("#cats").innerHTML = cats.map(c => `<button data-c="${c}" class="${c === cat ? "on" : ""}">${c}</button>`).join("");
  $("#cats").onclick = e => { const c = e.target.dataset.c; if (!c) return; cat = c;
    [...$("#cats").children].forEach(b => b.classList.toggle("on", b.dataset.c === c)); render(); };

  function render() {
    const terms = $("#q").value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const list = games.filter(g => (cat === "All" || g.cat === cat) &&
      terms.every(t => `${g.name} ${g.cat} ${g.desc} ${g.tags || ""}`.toLowerCase().includes(t)));
    $("#grid").innerHTML = list.map(g => { const h = shade(g.name), l = 18 + hue(g.name) % 12; return `
      <button class="card${playable(g) ? "" : " off"}" data-s="${g.slug}">
        <div class="thumb" style="background:linear-gradient(135deg,hsl(${h} 65% ${l + 10}%),hsl(${h + 10} 80% ${l - 8}%))">${initials(g.name)}</div>
        <div class="info"><h3>${g.name}</h3><p>${g.desc}</p><span class="tag">${g.cat}</span></div>
      </button>`; }).join("");
    $("#empty").hidden = list.length > 0;
  }
  $("#q").addEventListener("input", render);
  $("#grid").onclick = e => { const c = e.target.closest(".card"); if (c) location.hash = "play/" + c.dataset.s; };
  document.addEventListener("keydown", e => {
    if (e.key === "/" && document.activeElement !== $("#q")) { e.preventDefault(); if (!$("#player").hidden) location.hash = ""; $("#q").focus(); }
    if (e.key === "Escape" && !$("#player").hidden && !document.fullscreenElement) location.hash = "";
  });
  $("#back").onclick = () => { location.hash = ""; };
  $("#fs").onclick = () => $(".stage").requestFullscreen?.();

  function route() {
    const m = location.hash.match(/^#play\/(.+)$/);
    const g = m && games.find(x => x.slug === m[1]);
    $("#home").hidden = !!g; $("#player").hidden = !g;
    const frame = $("#frame"), note = $("#notice");
    if (!g) { frame.src = "about:blank"; document.title = "Bruern Gaming Hub"; return; }
    document.title = `${g.name} | Bruern Gaming Hub`;
    $("#ptitle").textContent = g.name;
    const src = g.local || g.url;
    $("#newtab").hidden = !src; $("#newtab").href = src || "#";
    note.hidden = true; frame.hidden = false;
    if (!src) { frame.hidden = true; frame.src = "about:blank"; note.hidden = false;
      note.innerHTML = `<h3>${g.name} isn't available yet</h3><p>${g.desc}</p>`; }
    else if (g.newTab) { frame.hidden = true; frame.src = "about:blank"; note.hidden = false;
      note.innerHTML = `<h3>${g.name}</h3><p>This game's host doesn't allow it to be embedded.</p><p><a class="btn" href="${src}" target="_blank" rel="noopener">Play in a new tab ↗</a></p>`; }
    else frame.src = src;
    scrollTo(0, 0);
  }
  addEventListener("hashchange", route);
  render(); route();
})();
