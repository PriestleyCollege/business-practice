/* Business Practice client. No build step.
   Works offline as a guest. Accounts, leaderboards and the daily board need the server (js/config.js). */
(function () {
  "use strict";
  const E = window.EXAM, B = window.Build, CFG = window.CONFIG || {};
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const app = $("#app"), nav = $("#nav"), topbar = $("#top");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const V = B.validate(E), Q = V.questions;
  const KEY = "examdrill:" + E.id, AK = "examdrill:auth";
  const TIME = Object.assign({ blitz: 20, nightmare: 12, mockMin: 20, mockN: 30 }, E.timing || {});
  const RANKS = E.ranks || [[0, "Newcomer"], [150, "Revisor"], [400, "Analyst"], [900, "Consultant"], [1800, "Senior Manager"], [3500, "Distinction"]];
  const LEVELS = [["all", "All"], ["1", "Easy"], ["2", "Medium"], ["3", "Hard"], ["4", "Expert"]];
  const CAT = Object.fromEntries(E.categories.map(c => [c.id, c]));
  const H = 36e5, DAY = 864e5;

  /* ---------- icons ---------- */
  const IC = {
    learn: '<path d="M3 5.5A1.5 1.5 0 0 1 4.5 4H11v15H4.5A1.5 1.5 0 0 0 3 20.5z"/><path d="M21 5.5A1.5 1.5 0 0 0 19.5 4H13v15h6.5a1.5 1.5 0 0 1 1.5 1.5z"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a1 1 0 0 0-1 1 3 3 0 0 0 3 3h1M16 6h3a1 1 0 0 1 1 1 3 3 0 0 1-3 3h-1"/><path d="M12 13v4M8 20h8M10 17h4"/>',
    notes: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
    user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.5 3-6 7-6s7 2.5 7 6"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    flame: '<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z"/>',
    cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    bolt: '<path d="M13 3L5 13h6l-1 8 8-10h-6z"/>',
    clip: '<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12h6M9 16h4"/>',
    redo: '<path d="M4 12a8 8 0 1 0 3-6.2M4 4v4h4"/>',
    share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8"/>',
    users: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.2 2.7-5.5 6-5.5s6 2.3 6 5.5"/><circle cx="17.5" cy="9" r="2.5"/><path d="M17 14.5c2.6 0 4.5 1.9 4.5 4.5"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'
  };
  const ic = (n, s = 18) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;

  /* ---------- time: server clock when online, and everything resets at 04:00 GMT ---------- */
  let skew = 0;
  const tm = () => Date.now() + skew;
  const dayKey = (t = tm()) => new Date(t - 4 * H).toISOString().slice(0, 10);
  const weekKey = (t = tm()) => { const d = new Date(t - 4 * H), k = (d.getUTCDay() + 6) % 7; return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - k)).toISOString().slice(0, 10); };
  const dayEnd = () => Date.parse(dayKey() + "T04:00:00Z") + DAY, weekEnd = () => Date.parse(weekKey() + "T04:00:00Z") + 7 * DAY;
  const until = t => { const m = Math.max(0, Math.round((t - tm()) / 6e4)), d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60); return d ? d + "d " + h + "h" : h ? h + "h " + (m % 60) + "m" : m + "m"; };

  /* ---------- state ---------- */
  const read = k => { try { return JSON.parse(localStorage.getItem(k) || "{}") || {}; } catch (e) { return {}; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const fresh = () => ({ box: {}, xp: 0, life: 0, best: 0, pr: 0, n: 0, a: 0, pl: 0, pf: 0, tw: 0, nw: 0, ds: 0, dl: "", ss: 0, sl: "", mk: 0, goal: 100, exam: E.examDate || "", hints: false, plain: false, dif: "all", ach: {}, wk: { w: "", n: 0 }, ts: 0 });
  let S = Object.assign(fresh(), read(KEY));
  let AUTH = read(AK); if (!AUTH.token) AUTH = null;
  let R = null, TI = null, view = "home", API = "", NET = CFG.API === "" ? "local" : "connecting", ACTIVE = 0, ANN = "", pending = false, pt = null;
  const clr = () => { clearInterval(TI); TI = null; };
  const local = () => write(KEY, S);
  const UIK = "bp:ui", UID = { t: "dark", z: 0, rm: 0, rb: 0, ef: 0, cb: 0 };
  let UI = Object.assign({}, UID); try { const u = JSON.parse(localStorage.getItem(UIK) || "null"); if (u) UI = Object.assign(UI, u); else if (matchMedia("(prefers-reduced-motion: reduce)").matches) UI.rm = 1; } catch (e) {}
  const applyUI = () => { const h = document.documentElement; h.dataset.theme = UI.t === "auto" ? (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark") : UI.t; h.dataset.z = UI.z; ["rm", "rb", "ef", "cb"].forEach(k => h.classList.toggle(k, !!UI[k])); };
  try { matchMedia("(prefers-color-scheme: light)").addEventListener("change", () => UI.t === "auto" && applyUI()); } catch (e) {}
  const setUI = p => { UI = Object.assign({}, UI, p, { s: 1 }); write(UIK, UI); applyUI(); S.ui = Object.assign({}, UI); save(); };
  const mastered = L => L.filter(q => (S.box[q.id] ?? -1) >= 3).length;
  const lvQ = () => Q.filter(q => S.dif === "all" || q.lv === +S.dif);
  const wkN = () => (S.wk && S.wk.w === weekKey() ? S.wk.n : 0);
  const streak = () => (S.dl === dayKey() || S.dl === dayKey(tm() - DAY) ? S.ds : 0);
  const study = () => (S.sl === dayKey() || S.sl === dayKey(tm() - DAY) ? S.ss : 0);
  const stars = n => n ? `<span class="stars" title="Prestige ${n}">★${n > 1 ? "×" + n : ""}</span>` : "";
  function rankFor(xp) {
    let r = RANKS[0], n = null;
    RANKS.forEach((x, i) => { if (xp >= x[0]) { r = x; n = RANKS[i + 1]; } });
    return { name: r[1], pct: n ? (xp - r[0]) / (n[0] - r[0]) * 100 : 100, next: n, i: RANKS.indexOf(r) };
  }
  const rank = () => rankFor(S.xp);
  const fmt = n => (+n || 0).toLocaleString("en-GB");
  const toast = (t, bad) => { const d = document.createElement("div"); d.className = "toast" + (bad ? " bad" : ""); d.setAttribute("role", "status"); d.textContent = t; document.body.append(d); setTimeout(() => d.remove(), 4200); };

  /* ---------- server link ---------- */
  async function findApi() {
    if (CFG.API && CFG.API !== "auto") return CFG.API;
    try { const r = await fetch("server.json?t=" + Date.now(), { cache: "no-store" }); if (r.ok) { const j = await r.json(); if (j.api) return String(j.api).replace(/\/+$/, ""); } } catch (e) {}
    return /^https?:$/.test(location.protocol) ? "/api" : "";
  }
  async function api(p, o = {}) {
    const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), o.timeout || 10000);
    try {
      const r = await fetch(API + p, { method: o.method || "GET", headers: Object.assign({ "Content-Type": "application/json" }, AUTH ? { Authorization: "Bearer " + AUTH.token } : {}), body: o.body ? JSON.stringify(o.body) : undefined, signal: ctl.signal, keepalive: !!o.keepalive });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) { const e = new Error(j.error || "Something went wrong."); e.status = r.status; e.data = j.data; if (r.status === 401 && AUTH && p !== "/login") expire(); throw e; }
      return j;
    } catch (e) {
      if (e.status) throw e;
      const n = new Error(e.name === "AbortError" ? "The server took too long to answer." : "Can’t reach the server right now."); n.net = true; throw n;
    } finally { clearTimeout(to); }
  }
  async function ping() {
    if (CFG.API === "") return;
    if (!API) { API = await findApi(); if (!API) { NET = "local"; paintTop(); return; } }
    const t0 = Date.now();
    try {
      const j = await api("/ping", { timeout: 6000 });
      skew = j.now - (t0 + Date.now()) / 2; ACTIVE = j.active; MPOK = !!j.mp; const was = NET; NET = "online";
      if (j.ann !== ANN) { ANN = j.ann; if (view === "home" && !R) render(); }
      paintTop(); if (was !== "online" && AUTH) { pending = true; push(); }
    } catch (e) { NET = "offline"; if (CFG.API === "auto" || !CFG.API) API = ""; paintTop(); }
  }
  const netLabel = () => ({ online: "Online", offline: "Offline", connecting: "Connecting", local: "Local only" }[NET]);

  /* ---------- sync: your progress follows your account ---------- */
  const save = () => { S.ts = tm(); local(); if (AUTH) { pending = true; clearTimeout(pt); pt = setTimeout(() => push(), 1500); } };
  async function push(keep) {
    if (!AUTH || !pending || NET === "local" || !API) return;
    try {
      const j = await api("/me", { method: "PUT", body: { exam: E.id, d: S }, keepalive: keep });
      pending = false; if (j.pr > S.pr) { S.pr = j.pr; local(); }
    } catch (e) {
      if (e.status === 409 && e.data) { S = Object.assign(fresh(), e.data); local(); pending = false; if (!R && view === "home") render(); }
      else if (e.net) { NET = "offline"; paintTop(); }
    }
  }
  function merge(a, b) {   // first login on a device: keep the best of both
    const base = a.ts >= b.ts ? a : b, o = Object.assign(fresh(), base);
    o.box = Object.assign({}, b.box); for (const k in a.box) o.box[k] = Math.max(a.box[k], o.box[k] ?? 0);
    o.ach = Object.assign({}, a.ach, b.ach);
    ["n", "a", "best", "pf", "pl", "life", "pr", "tw", "nw", "ss", "mk", "ds"].forEach(f => { o[f] = Math.max(a[f] || 0, b[f] || 0); });
    if ((a.wk && a.wk.w) === (b.wk && b.wk.w)) o.wk = { w: a.wk.w, n: Math.max(a.wk.n, b.wk.n) };
    return o;
  }
  async function pull(first) {
    const j = await api("/me?exam=" + encodeURIComponent(E.id));
    AUTH.name = j.me.name; AUTH.priv = j.me.priv; AUTH.pr = j.me.pr; write(AK, AUTH);
    if (j.data) S = first ? merge(S, j.data) : (j.data.ts > S.ts ? Object.assign(fresh(), j.data) : S);
    if (j.data && j.data.ui && j.data.ui.s) { UI = Object.assign({}, UID, j.data.ui); write(UIK, UI); applyUI(); }
    S.ui = Object.assign({}, UI);
    S.pr = Math.max(S.pr, j.me.pr); if (first) S.ts = tm(); local();
    pending = first || !j.data || S.ts > j.data.ts; if (pending) await push();
  }
  function expire() { mpStop(); AUTH = null; try { localStorage.removeItem(AK); } catch (e) {} toast("You were logged out. Log in again to keep syncing.", true); paintTop(); if (!R) render(); }
  async function enter(call, body) {
    const j = await api(call, { method: "POST", body });
    AUTH = { token: j.token, name: j.me.name, priv: j.me.priv, pr: j.me.pr }; write(AK, AUTH); NET = "online";
    await pull(true); paintTop(); return j;
  }
  async function logout() {
    if (pending && !(await ask("Log out?", "Some recent progress hasn’t reached the server yet. Log out anyway?", "Log out", true))) return;
    mpStop(); AUTH = null; S = fresh(); try { localStorage.removeItem(AK); localStorage.removeItem(KEY); } catch (e) {}
    toast("Logged out. Your progress stays on your account."); go("home");
  }
  async function setPrivacy(priv) {
    if (!AUTH) return;
    try {
      const j = await api("/privacy", { method: "POST", body: { priv } });
      AUTH.priv = j.me.priv; write(AK, AUTH); paintTop();
      toast(priv ? "You’re private. Hidden from every leaderboard." : "You’re public. Your username and stats show on the leaderboard.");
      if (!R) render();
    } catch (e) { toast(e.message, true); }
  }

  /* ---------- small UI helpers ---------- */
  function modal({ title, body = "", actions = [], wide, onClose }) {
    const sc = document.createElement("div"); sc.className = "scrim";
    sc.innerHTML = `<div class="sheet${wide ? " wide" : ""}" role="dialog" aria-modal="true" aria-label="${esc(title)}"><h2>${title}</h2><div class="sb">${body}</div><div class="acts">${actions.map((a, i) => `<button class="btn ${a.cls || ""}" data-a="${i}">${a.label}</button>`).join("")}</div></div>`;
    let used = false; const close = () => { sc.remove(); document.removeEventListener("keydown", esc_); if (!used && onClose) onClose(); };
    const esc_ = e => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", esc_);
    sc.onclick = e => { if (e.target === sc) close(); };
    $$("[data-a]", sc).forEach(b => b.onclick = () => { const a = actions[+b.dataset.a]; used = true; close(); if (a.fn) a.fn(); });
    document.body.append(sc); const f = $("[data-a]", sc); if (f) f.focus(); return { close, el: sc };
  }
  const ask = (title, text, ok = "Confirm", danger) => new Promise(res => modal({ title, body: `<p>${text}</p>`, onClose: () => res(false), actions: [{ label: "Cancel", cls: "ghost", fn: () => res(false) }, { label: ok, cls: danger ? "danger" : "", fn: () => res(true) }] }));
  const meter = p => `<span class="meter"><i style="width:${Math.max(0, Math.min(100, p))}%"></i></span>`;
  const tint = (ids) => { const seen = ids.filter(q => S.box[q.id] !== undefined); if (!seen.length) return ""; const avg = seen.reduce((a, q) => a + Math.min(S.box[q.id], 3), 0) / (3 * seen.length); return `--tint:hsl(${Math.round(avg * 125)} 62% 48% / .16)`; };
  const share = async (text, url) => {
    try { if (navigator.share) { await navigator.share({ text, url }); return; } } catch (e) { if (e.name === "AbortError") return; }
    try { await navigator.clipboard.writeText(text + " " + url); toast("Copied. Paste it into your group chat."); } catch (e) { prompt("Copy this:", text + " " + url); }
  };

  /* ---------- shell: top bar, nav ---------- */
  const visChip = () => !AUTH ? `<button class="vis guest" id="vis">${ic("user", 16)}<span>Sign in</span></button>`
    : AUTH.priv ? `<button class="vis priv" id="vis" aria-label="Leaderboard visibility: private. Tap to change.">${ic("lock", 16)}<span>Private</span></button>`
      : `<button class="vis pub" id="vis" aria-label="Leaderboard visibility: public. Tap to change.">${ic("globe", 16)}<span>Public</span></button>`;
  function paintTop() {
    const gear = `<button class="gear" id="gear" aria-label="Settings and accessibility" title="Settings">${ic("gear", 18)}</button>`;
    if (R) {   // during a round the title still takes you home (after a quit prompt)
      topbar.innerHTML = `<button class="brand" id="brand" title="Back to home">${esc(E.title)}</button><div class="topr">${R.timed || R.mode === "mock" ? "" : gear}</div>`;
      $("#brand").onclick = quitRound; if ($("#gear")) $("#gear").onclick = settingsSheet; return;
    }
    topbar.innerHTML = `<button class="brand" id="brand" title="Home">${esc(E.title)}</button><div class="topr"><span class="net ${NET}" id="net" title="${netLabel()}${NET === "online" ? " · " + ACTIVE + " revising today" : ""}"><i></i><span>${netLabel()}</span></span>${visChip()}${gear}</div>`;
    $("#brand").onclick = () => go("home"); $("#vis").onclick = visSheet; $("#gear").onclick = () => go("settings");
    nav.innerHTML = [["home", "learn", "Learn"], ["ranks", "trophy", "Ranks"], ["notes", "notes", "Notes"], ["me", "user", "Me"]].map(([v, i, n]) => `<button class="${view === v ? "on" : ""}" data-v="${v}" ${view === v ? 'aria-current="page"' : ""}>${ic(i, 22)}<span>${n}</span></button>`).join("");
    $$("[data-v]", nav).forEach(b => b.onclick = () => go(b.dataset.v));
  }
  function visSheet() {
    if (!AUTH) return go("auth");
    const m = modal({
      title: "Who can see you on the leaderboard?",
      body: `<div class="seg big" role="radiogroup"><button role="radio" aria-checked="${!AUTH.priv}" class="${AUTH.priv ? "" : "on"}" data-p="0">${ic("globe", 20)}<b>Public</b><small>Your username and stats are listed.</small></button><button role="radio" aria-checked="${AUTH.priv}" class="${AUTH.priv ? "on" : ""}" data-p="1">${ic("lock", 20)}<b>Private</b><small>Hidden from everyone. You still see where you’d rank.</small></button></div><p class="tag">You can change this any time, from here, the Ranks page or Me.</p>`,
      actions: [{ label: "Done", cls: "ghost" }]
    });
    $$("[data-p]", m.el).forEach(b => b.onclick = () => { m.close(); setPrivacy(b.dataset.p === "1"); });
  }
  const visCard = () => !AUTH
    ? `<div class="card visc nb"><button class="btn" data-go="auth">Create account</button><small class="tag">Saves your answers and carries them to any device, and you can install the app from Settings.</small></div>`
    : `<div class="card visc ${AUTH.priv ? "p" : "u"}"><div><b>${AUTH.priv ? ic("lock", 16) + " You’re private" : ic("globe", 16) + " You’re public"}</b><p class="tag">${AUTH.priv ? "Hidden from every leaderboard. Nobody can see your username or scores." : "Your username and stats are listed on the leaderboard."}</p></div><button class="btn ghost" id="flip">${AUTH.priv ? "Go public" : "Go private"}</button></div>`;

  function go(v) { view = v; R = null; clr(); render(); window.scrollTo(0, 0); }
  function render() {
    paintTop();
    ({ home: homeView, ranks: ranksView, notes: notesView, me: meView, auth: authView, badges: badgesView, duel: duelView, settings: settingsView, mp: mpPage }[view] || homeView)();
    $$("[data-go]").forEach(b => b.onclick = () => go(b.dataset.go));
    const f = $("#flip"); if (f) f.onclick = () => setPrivacy(!AUTH.priv);
    nav.hidden = view === "auth";
  }

  /* ---------- home ---------- */
  function homeView() {
    const pool = lvQ(), tot = mastered(pool), miss = Q.filter(q => S.box[q.id] === 0).length, r = rank(), done = S.dl === dayKey();
    const pct = pool.length ? Math.round(tot / pool.length * 100) : 0, goal = S.goal || 100;
    let plan = "";
    if (S.exam) { const d = Math.round((new Date(S.exam + "T00:00:00") - new Date(new Date().toDateString())) / DAY); if (d >= 0) { const left = pool.length - tot; plan = `<p class="plan"><b>${d === 0 ? "Exam day" : d === 1 ? "Exam tomorrow" : d + " days to the exam"}.</b> ${left ? (d > 1 ? "Master about " + Math.ceil(left / d) + " questions a day to be ready." : "Focus on your weakest topics.") : "Everything mastered. Keep it fresh."}</p>`; } }
    const tile = (k, ids) => { const c = CAT[k], m = mastered(ids); return `<button class="tile tint" data-m="${k}" style="${tint(ids)}"><span class="tn">${c.name}</span><span class="td">${c.desc}</span>${meter(ids.length ? m / ids.length * 100 : 0)}<span class="tm">${m}/${ids.length} mastered</span></button>`; };
    const mixed = `<button class="tile tint" data-m="all" style="${tint(pool)}"><span class="tn">Mixed Gauntlet</span><span class="td">Everything, weakest questions first</span>${meter(pool.length ? tot / pool.length * 100 : 0)}<span class="tm">${tot}/${pool.length} mastered</span></button>`;
    const fk = pool.filter(q => q.cat === "fake"), fkm = mastered(fk);
    const ch = (id, i, n, d, extra = "") => `<button class="tile ch ${extra}" id="${id}"><span class="ci">${ic(i, 20)}</span><span class="tn">${n}</span><span class="td">${d}</span></button>`;
    const nextRk = r.next ? `${r.next[0] - S.xp} XP to ${r.next[1]}` : "Top rank reached";
    app.innerHTML = (ANN ? `<div class="banner" role="note">${esc(ANN)}</div>` : "")
      + (MP && MP.snap ? `<div class="card visc nb"><button class="btn" data-go="mp">Back to your room</button><small class="tag">You’re in multiplayer room ${esc(MP.code)}.</small></div>` : "")
      + `<div class="card"><div class="chips" role="group" aria-label="Difficulty"><span class="lab">Difficulty</span>${LEVELS.map(([k, n]) => `<button class="chip ${S.dif === k ? "on" : ""}" data-d="${k}">${n} <small>${k === "all" ? Q.length : Q.filter(q => q.lv == k).length}</small></button>`).join("")}</div><p class="tag">Harder tiers pay more XP. Mastered means 3 right in a row.</p></div>`
      + `<section class="hero card"><div class="hl"><div class="big">${pct}<small>%</small></div><div><b>exam ready</b><p class="tag">${esc(E.subtitle)}</p></div></div>${meter(pct)}${plan}<div class="stats"><div><b>${stars(S.pr)} ${r.name}</b><small>${S.xp} XP · ${nextRk}</small></div><div><b>${ic("flame", 15)} ${study()}</b><small>day study streak</small></div><div><b>${wkN()}/${goal}</b><small>correct this week</small></div></div></section>`
      + visCard()
      + `<h2 class="sec">Study modes</h2><div class="grid">${mixed}${E.categories.filter(c => c.id !== "fake").map(c => tile(c.id, pool.filter(q => q.cat === c.id))).join("")}</div>`
      + `<h2 class="sec">Challenges</h2><div class="grid">`
      + ch("mpm", "users", "Multiplayer Mode", AUTH ? "Host or join a live room. Most correct wins." : "Sign in to host or join a live room.")
      + ch("sfk", "search", "Spot the Fake", `Find the tampered statement · ${fkm}/${fk.length} mastered`)
      + ch("dly", "cal", "Daily Challenge", done ? "Done today · resets in " + until(dayEnd()) : "Same 10 for everyone · resets in " + until(dayEnd()), done ? "done" : "")
      + ch("mck", "clip", "Mock Test", `${TIME.mockN} questions, ${TIME.mockMin} minutes, no feedback until the end`)
      + ch("tbm", "clock", "Timed Blitz", `10 questions · ${TIME.blitz}s each · 1.5× XP`)
      + ch("nmm", "bolt", "Nightmare", `20 questions · ${TIME.nightmare}s · 3 lives · 2× XP`)
      + ch("dlm", "share", "Beat a mate", "Same 10 questions, send them your score")
      + ch("mss", "redo", "Review Misses", miss ? miss + " to review" : "Nothing missed yet", miss ? "" : "off")
      + `</div><h2 class="sec">Community</h2><div class="grid"><button class="tile ch wide" data-go="ranks"><span class="ci">${ic("trophy", 20)}</span><span class="tn">Leaderboard and Hall of Prestige</span><span class="td">${AUTH ? (AUTH.priv ? "You’re private. See where you’d rank, without being seen." : "You’re public. See where you stand.") : "Daily, weekly and all-time boards. Private accounts are never shown."}</span></button></div>`
      + `<h2 class="sec">Topic mastery</h2><div class="card"><div class="topics">${E.categories.map(c => { const ids = Q.filter(q => q.cat === c.id), m = mastered(ids); return `<button class="topic tint" data-m="${c.id}" style="${tint(ids)}" title="Drill ${esc(c.name)}">${esc(c.name)} <b>${ids.length ? Math.round(m / ids.length * 100) : 0}%</b></button>`; }).join("")}</div><p class="tag">Red is weak, green is solid, grey is not seen yet. Tap a topic to drill it.${S.plain ? "" : ""}</p></div>`
      + `<div class="foot"><button class="btn ghost" id="rst">Reset progress</button><p class="tag">Reset keeps your prestige stars. ${AUTH ? "Your progress syncs to your account." : "Guest progress is saved on this device."}</p></div>`;
    $$("[data-m]").forEach(b => b.onclick = () => start(b.dataset.m));
    $$("[data-d]").forEach(b => b.onclick = () => { S.dif = b.dataset.d; save(); homeView(); wire(); });
    $("#mpm").onclick = () => go("mp"); $("#sfk").onclick = () => start("fake"); $("#dly").onclick = daily; $("#tbm").onclick = () => special("blitz"); $("#nmm").onclick = () => special("nightmare"); $("#mck").onclick = mock; $("#dlm").onclick = () => go("duel");
    $("#mss").onclick = () => miss ? start("miss") : toast("Nothing to review yet. Get some wrong first.");
    $("#rst").onclick = async () => { if (await ask("Reset progress?", "This clears your XP and mastery. Prestige stars are kept.", "Reset everything", true)) { S.xp = 0; S.box = {}; S.ds = 0; S.dl = ""; save(); toast("Progress reset."); render(); } };
    const wire = () => { $$("[data-go]").forEach(b => b.onclick = () => go(b.dataset.go)); const f = $("#flip"); if (f) f.onclick = () => setPrivacy(!AUTH.priv); };
  }

  /* ---------- ranks: leaderboards ---------- */
  let LB = null, lbTab = "all";
  async function ranksView() {
    app.innerHTML = `<h1 class="pg">Leaderboard</h1><p class="tag" id="lbsub">${NET === "online" ? "Loading…" : ""}</p>${visCard()}<div id="lb"></div>`;
    $$("[data-go]").forEach(b => b.onclick = () => go(b.dataset.go)); const f = $("#flip"); if (f) f.onclick = () => setPrivacy(!AUTH.priv);
    if (NET === "local") return ($("#lb").innerHTML = `<div class="card"><b>No server connected</b><p class="tag">Leaderboards need the Business Practice server. Your progress still saves on this device.</p></div>`);
    try { LB = await api("/board?exam=" + encodeURIComponent(E.id)); NET = "online"; paintTop(); }
    catch (e) {
      if (e.net) { NET = "offline"; paintTop(); }
      if (!LB || e.status) { $("#lbsub").textContent = ""; $("#lb").innerHTML = `<div class="card"><b>Can’t load the leaderboard</b><p class="tag">${esc(e.message)}</p><button class="btn" id="rt">Try again</button></div>`; $("#rt").onclick = ranksView; return; }
    }
    if (view === "ranks") fillBoard();
  }
  function fillBoard() {
    const b = LB, me = b.me, row = (i, r, main, sub, you) => `<li class="lb ${you ? "you" : ""}"><span class="rk">${i}</span><span class="who"><span class="nm">${esc(r.name)}${you ? '<em>you</em>' : ""}</span><span class="meta">${r.pr ? `<span class="pchip" title="Prestige ${r.pr}">★ P${r.pr}</span>` : ""}<span class="tchip">${esc(rankFor(r.x == null ? r.xp || 0 : r.x).name)}</span><span class="ans">${fmt(r.c == null ? r.a || 0 : r.c)} correct</span></span></span><span class="mt"><b>${main}</b>${sub ? "<small>" + sub + "</small>" : ""}</span></li>`;
    const mine = n => me && me.name.toLowerCase() === n.toLowerCase();
    const tabs = [["all", "All-time"], ["wk", "This week"], ["daily", "Today"]];
    let rows = "", note = "";
    if (lbTab === "all") { rows = b.all.map((r, i) => row(i + 1, r, fmt(r.xp) + " XP", Math.round(r.m / Q.length * 100) + "% mastered", mine(r.name))).join(""); if (me && me.priv && me.rank) note = `<li class="lb ghosty"><span class="rk">${me.rank}</span><span class="nm">You ${ic("lock", 14)}<em>hidden</em></span><span class="mt"><small>You’d rank #${me.rank} of ${me.of + 1}. Only you can see this.</small></span></li>`; }
    if (lbTab === "wk") { rows = b.wk.map((r, i) => row(i + 1, r, r.w + " correct", "", mine(r.name))).join(""); if (me && me.priv && me.rankWk) note = `<li class="lb ghosty"><span class="rk">${me.rankWk}</span><span class="nm">You ${ic("lock", 14)}<em>hidden</em></span><span class="mt"><small>You’d rank #${me.rankWk} this week. Only you can see this.</small></span></li>`; }
    if (lbTab === "daily") rows = b.daily.map((r, i) => row(i + 1, r, r.s + "/10", r.t + "s", mine(r.name))).join("");
    const empty = !rows && !note ? `<li class="empty">${lbTab === "daily" ? "Nobody has posted today’s daily yet. Be first." : "Nobody is listed yet. Answer a few questions and make your account public to take the top spot."}</li>` : "";
    const rec = b.rec, recs = [rec.best && `Longest streak <b>${rec.best.v}</b> by ${esc(rec.best.name)}`, rec.correct && `Most correct <b>${rec.correct.v}</b> by ${esc(rec.correct.name)}`, rec.mastered && `Most mastered <b>${rec.mastered.v}</b> by ${esc(rec.mastered.name)}`].filter(Boolean);
    $("#lbsub").textContent = `${b.count} on the board · ${ACTIVE} revising today · resets ${lbTab === "wk" ? "Monday" : "daily"} at 04:00 GMT`;
    $("#lb").innerHTML = `<div class="chips tabs" role="tablist">${tabs.map(([k, n]) => `<button role="tab" aria-selected="${lbTab === k}" class="chip ${lbTab === k ? "on" : ""}" data-t="${k}">${n}</button>`).join("")}</div><ol class="lbl">${rows}${note}${empty}</ol>`
      + (recs.length ? `<div class="card recs"><h2>Records</h2>${recs.map(r => `<p>${r}</p>`).join("")}</div>` : "")
      + `<div class="card"><h2>Hall of Prestige</h2>${b.fame.length ? `<ol class="lbl">${b.fame.map((r, i) => row(i + 1, r, "Prestige " + r.pr, fmt(r.xp) + " XP", mine(r.name))).join("")}</ol>` : `<p class="tag">Nobody has prestiged yet. Reach the top rank, then reset for a permanent star and XP bonus.</p>`}</div>`
      + `<p class="tag center">Private accounts never appear on any board. ${AUTH ? "" : "Anyone can play as a guest."}</p>`;
    $$("[data-t]").forEach(t => t.onclick = () => { lbTab = t.dataset.t; fillBoard(); });
  }


  /* ---------- settings and accessibility (stored on this device, and a few bytes on your account) ---------- */
  const THEMES = [["dark", "Dark", "#101317", "#191d23", "#ffd23f"], ["light", "Light", "#e8ebee", "#f8f9fa", "#12161c"], ["paper", "Warm paper", "#f1e9db", "#fffaf0", "#e8a400"], ["ocean", "Ocean", "#0a1520", "#19304a", "#5cc8ff"], ["forest", "Forest", "#0d140f", "#1e2d24", "#7be0a0"], ["rose", "Rose", "#150e13", "#2b1f28", "#ff8fb8"], ["contrast", "High contrast", "#000000", "#ffffff", "#ffee00"], ["auto", "Match device", "#101317", "#e8ebee", "#ffd23f"]];
  const toggle = (id, label, desc, on) => `<label class="sw"><span><b>${label}</b><small class="tag">${desc}</small></span><input type="checkbox" id="${id}" ${on ? "checked" : ""}><i></i></label>`;
  /* PIN handling. The server needs a password of 8+ characters, so a 5-digit PIN is sent as "bp-pin-" + PIN.
     NEVER change that prefix once people have accounts, or they will be locked out.
     Anything that is not exactly 5 digits is sent unchanged, so older accounts with long passwords still work. */
  const pinPw = v => /^\d{5}$/.test(v) ? "bp-pin-" + v : v;
  const pinMsg = m => String(m || "").replace(/password/gi, "PIN");
  const WEAK_PIN = /^(\d)\1{4}$|^(01234|12345|23456|34567|45678|56789|67890|54321|43210|98765|09876|13579|24680|12321|12121|10101|00001|11122|12312)$/;
  const pinProblem = v => !/^\d{5}$/.test(v) ? "Your PIN must be exactly 5 digits." : WEAK_PIN.test(v) ? "That PIN is too easy to guess. Avoid repeats and runs like 12345." : "";
  function installCard() {
    const done = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone;
    const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    let inner;
    if (done) inner = '<p class="tag">✓ You’re using the installed app.</p>';
    else if (window.__bip) inner = '<p class="tag">Add this to your home screen so it opens like an app, full screen and ready to use offline.</p><button class="btn" id="inst">Install app</button>';
    else if (ios) inner = '<p class="tag">On iPhone or iPad: tap the <b>Share</b> button in Safari, then <b>Add to Home Screen</b>.</p>';
    else inner = '<p class="tag">Open your browser’s menu and choose <b>Install app</b> or <b>Add to Home Screen</b>.</p>';
    return `<div class="card"><h2>Install the app</h2>${inner}</div>`;
  }
  function settingsPanel(el, full) {
    el.innerHTML = ""
      + installCard()
      + `<div class="card"><h2>Colours</h2><div class="themes" role="radiogroup" aria-label="Colour theme">${THEMES.map(([k, n, a, b, c]) => `<button class="th" role="radio" aria-checked="${UI.t === k}" data-th="${k}"><span class="pv" style="background:${a}"><i style="background:${b}"></i><i style="background:${c}"></i></span><span class="n">${n}</span></button>`).join("")}</div></div>`
      + `<div class="card"><h2>Accessibility</h2><b>Text size</b><div class="seg3" role="radiogroup" aria-label="Text size">${["Normal", "Large", "Larger"].map((n, i) => `<button role="radio" aria-checked="${UI.z === i}" data-z="${i}">${n}</button>`).join("")}</div>`
      + toggle("u-rm", "Reduce motion", "Stops animations and transitions.", UI.rm) + toggle("u-rb", "Reduce blur and transparency", "Solid backgrounds instead of frosted glass.", UI.rb) + toggle("u-ef", "Easy-read font", "Wider letter and line spacing in a plain, clear font.", UI.ef) + toggle("u-cb", "Colour-blind friendly colours", "Blue and orange instead of green and red for right and wrong. Answers also get a ✓ or ✗.", UI.cb) + `</div>`
      + (full ? `<div class="card"><h2>Study</h2>${toggle("sh", "Hints", "A nudge in the right direction. Costs 30% of the XP.", S.hints)}${toggle("sp", "Colour-coded progress", "Red-to-green tints on topics. Turn off for plain cards.", !S.plain)}<label class="fl"><span><b>Exam date</b><small class="tag">Shows a countdown and a daily target.</small></span><input type="date" id="sx" value="${S.exam || ""}"></label><label class="fl"><span><b>Weekly goal</b><small class="tag">Correct answers per week.</small></span><select id="sg">${[50, 100, 150, 250, 400].map(n => `<option ${n === (S.goal || 100) ? "selected" : ""}>${n}</option>`).join("")}</select></label></div>` : "");
    const mark = (sel, attr, v) => $$(sel, el).forEach(b => b.setAttribute("aria-checked", String(b.dataset[attr] == v)));
    $$("[data-th]", el).forEach(b => b.onclick = () => { setUI({ t: b.dataset.th }); mark("[data-th]", "th", UI.t); });
    $$("[data-z]", el).forEach(b => b.onclick = () => { setUI({ z: +b.dataset.z }); mark("[data-z]", "z", UI.z); });
    [["u-rm", "rm"], ["u-rb", "rb"], ["u-ef", "ef"], ["u-cb", "cb"]].forEach(([id, k]) => $("#" + id, el).onchange = e => setUI({ [k]: e.target.checked ? 1 : 0 }));
    const ib = $("#inst", el);
    if (ib) ib.onclick = () => { const p = window.__bip; if (!p) return; p.prompt(); p.userChoice.then(() => { window.__bip = null; settingsPanel(el, full); }).catch(() => {}); };
    if (full) {
      $("#sh", el).onchange = e => { S.hints = e.target.checked; save(); };
      $("#sp", el).onchange = e => { S.plain = !e.target.checked; document.body.classList.toggle("plain", S.plain); save(); };
      $("#sx", el).onchange = e => { S.exam = e.target.value; save(); };
      $("#sg", el).onchange = e => { S.goal = +e.target.value; save(); };
    }
  }
  function settingsView() {
    app.innerHTML = `<h1 class="pg">Settings</h1><div id="setp"></div>`;
    settingsPanel($("#setp"), true);
  }
  function settingsSheet() { const m = modal({ title: "Settings", body: '<div id="setm"></div>', actions: [{ label: "Done" }] }); settingsPanel($("#setm", m.el), false); }
  async function quitRound() {
    if (!R || R.fin) return go("home");
    if (await ask("Quit this round?", R.mode === "mock" ? "Your mock test won’t be scored." : "Answers so far are saved, but the round ends.", "Quit", true)) go("home");
  }

  /* ---------- notes ---------- */
  function notesView() {
    const T = E.table;
    const tbl = T ? `<div class="scroll"><table><tr><th></th>${T.years.map(y => `<th>${y}</th>`).join("")}</tr>${T.rows.map(r => `<tr><td>${r.label}</td>${r.vals.map(v => `<td class="${r.key ? "k" : ""}">${B.fmt(v, r)}</td>`).join("")}</tr>`).join("")}</table></div><p class="tag">Highlighted rows are the figures to memorise.</p>` : "";
    app.innerHTML = `<h1 class="pg">Revision notes</h1><div class="card"><h2>Key figures</h2>${tbl}</div>` + (E.notes || []).map(n => `<div class="card"><h2>${n.title}</h2><ul class="n">${n.items.map(i => `<li>${i}</li>`).join("")}</ul></div>`).join("");
  }

  /* ---------- me: profile, settings, prestige, badges ---------- */
  const BD = [
    ["first", "First answer", "Get 1 answer right", s => s.n >= 1], ["n100", "Centurion", "100 correct answers", s => s.n >= 100], ["n500", "Scholar", "500 correct answers", s => s.n >= 500],
    ["st10", "On a roll", "10 in a row", s => s.best >= 10], ["st25", "Unstoppable", "25 in a row", s => s.best >= 25], ["pf1", "Flawless", "A perfect round", s => s.pf >= 1], ["pf5", "Perfectionist", "5 perfect rounds", s => s.pf >= 5],
    ["ds3", "Regular", "3-day daily streak", s => s.ds >= 3], ["ds7", "Week of revision", "7-day daily streak", s => s.ds >= 7], ["tw", "Beat the clock", "8+/10 in Timed Blitz", s => s.tw >= 1], ["nw", "Survivor", "10+ correct in Nightmare", s => s.nw >= 1],
    ["mk", "Mock merit", "70%+ in a Mock Test", s => s.mk >= 70], ["pr1", "Reborn", "Prestige once", s => s.pr >= 1], ["m50", "Half way", "Master half the questions", () => mastered(Q) >= Q.length / 2], ["m100", "Exam ready", "Master every question", () => mastered(Q) >= Q.length]
  ];
  function chk() { BD.forEach(([id, n, d, f]) => { if (!S.ach[id] && f(S)) { S.ach[id] = 1; toast("Badge unlocked: " + n); } }); }
  function badgesView() {
    app.innerHTML = `<h1 class="pg">Badges <small>${Object.keys(S.ach).length}/${BD.length}</small></h1><div class="grid">${BD.map(([id, n, d]) => `<div class="card badge ${S.ach[id] ? "got" : ""}"><b>${S.ach[id] ? ic("check", 16) : ic("lock", 16)} ${n}</b><small class="tag">${d}</small></div>`).join("")}</div><button class="btn ghost" data-go="me">Back</button>`;
  }
  function meView() {
    const r = rank(), last = RANKS[RANKS.length - 1];
    const prest = S.xp >= last[0] ? `<div class="card hl2"><b>${ic("star", 18)} You’ve reached ${last[1]}</b><p class="tag">Prestige resets your XP and mastery. You keep a permanent star, +10% XP per star and a streak shield per star (max 3). Your stars show on the leaderboard.</p><button class="btn" id="pre">Prestige now</button></div>` : `<div class="card"><b>Prestige ${stars(S.pr) || "(none yet)"}</b><p class="tag">Reach ${last[1]} (${last[0]} XP) to prestige: a permanent star next to your name on the leaderboard, +10% XP per star and a streak shield per star (max 3). You’re at ${S.xp} XP.</p>${meter(r.pct)}</div>`;
    app.innerHTML = `<h1 class="pg">${AUTH ? esc(AUTH.name) + " " + stars(S.pr) : "Guest"}</h1>`
      + (AUTH ? `<p class="tag">${r.name} · ${S.xp} XP · <span class="netw ${NET}">${netLabel()}</span></p>` : `<p class="tag">Playing as a guest. Progress is saved on this device only.</p>`)
      + visCard()
      + (AUTH ? "" : `<div class="card"><b>Why make an account?</b><p class="tag">Your progress follows you to any phone or laptop, and you can join the leaderboard. No email or real name needed.</p><button class="btn" data-go="auth">Create account or log in</button></div>`)
      + prest
      + `<div class="card"><h2>Settings</h2><p class="tag">Colours, text size, reduce motion, hints, exam date and weekly goal.</p><button class="btn ghost" data-go="settings">${ic("gear", 16)} Settings and accessibility</button></div>`
      + `<div class="card"><h2>Your stats</h2><div class="stats3"><div><b>${fmt(Math.max(S.a || 0, S.n))}</b><small>answered</small></div><div><b>${fmt(S.n)}</b><small>correct</small></div><div><b>${S.best}</b><small>best streak</small></div><div><b>${S.pf}</b><small>perfect rounds</small></div><div><b>${mastered(Q)}/${Q.length}</b><small>mastered</small></div><div><b>${S.mk || "–"}${S.mk ? "%" : ""}</b><small>best mock</small></div><div><b>${S.ds}</b><small>daily streak</small></div></div><button class="btn ghost" id="bdg">Badges ${Object.keys(S.ach).length}/${BD.length}</button></div>`
      + (AUTH ? `<div class="card"><h2>Account</h2><div class="row"><button class="btn ghost" id="cpw">Change PIN</button><button class="btn ghost" id="lo">Log out</button></div><details><summary>What’s stored about you</summary><p class="tag">Your username, a scrambled copy of your PIN (never the PIN itself), your quiz progress and whether you’re public or private. No email, real name or location. Private accounts never appear on any leaderboard.</p></details><button class="linkbtn danger" id="del">Delete my account and data</button></div>` : "")
      + `<div class="card"><h2>Backup</h2><p class="tag">Copy your progress as text, or paste a code to restore it.</p><div class="row"><button class="btn ghost" id="bak">Backup or restore</button></div></div>`;
    $("#bdg").onclick = () => go("badges"); $("#bak").onclick = backup;
    if ($("#pre")) $("#pre").onclick = async () => { if (await ask("Prestige?", "Your XP and mastery reset. You keep a star, +10% XP and a streak shield.", "Prestige")) { S.pr++; S.xp = 0; S.box = {}; chk(); save(); toast("Prestige " + S.pr + ". Your star is on the leaderboard."); render(); } };
    if (AUTH) { $("#lo").onclick = logout; $("#cpw").onclick = pwSheet; $("#del").onclick = delSheet; }
  }
  function pwSheet() {
    const m = modal({ title: "Change PIN", body: `<label class="fd">Current PIN<input id="o" type="password" autocomplete="current-password" maxlength="72"></label><label class="fd">New PIN (5 digits)<input id="n" type="password" inputmode="numeric" pattern="[0-9]*" autocomplete="new-password" maxlength="5"></label><div class="err" id="er" hidden></div>`, actions: [{ label: "Cancel", cls: "ghost" }, { label: "Change PIN", fn: () => {} }] });
    const b = $$("[data-a]", m.el)[1]; b.onclick = async e => { e.stopImmediatePropagation(); try { const np = $("#n", m.el).value, bad = pinProblem(np); if (bad) throw new Error(bad); const j = await api("/password", { method: "POST", body: { old: pinPw($("#o", m.el).value), new: pinPw(np) } }); AUTH.token = j.token; write(AK, AUTH); m.close(); toast("PIN changed."); } catch (e) { const er = $("#er", m.el); er.hidden = false; er.textContent = pinMsg(e.message); } };
  }
  function delSheet() {
    const m = modal({ title: "Delete your account?", body: `<p>This permanently deletes your account, progress and leaderboard entries from the server. It can’t be undone.</p><label class="fd">Enter your PIN to confirm<input id="p" type="password" autocomplete="current-password" maxlength="72"></label><div class="err" id="er" hidden></div>`, actions: [{ label: "Cancel", cls: "ghost" }, { label: "Delete everything", cls: "danger" }] });
    $$("[data-a]", m.el)[1].onclick = async () => { try { await api("/delete", { method: "POST", body: { password: pinPw($("#p", m.el).value) } }); m.close(); AUTH = null; S = fresh(); try { localStorage.removeItem(AK); localStorage.removeItem(KEY); } catch (e) {} toast("Account deleted."); go("home"); } catch (e) { const er = $("#er", m.el); er.hidden = false; er.textContent = pinMsg(e.message); } };
  }
  function backup() {
    const m = modal({ wide: 1, title: "Backup or restore", body: `<p class="tag">Copy this code to save your progress, or paste a code below to restore it.</p><textarea class="in" id="out" readonly>${esc(JSON.stringify(S))}</textarea><textarea class="in" id="inp" placeholder="Paste a progress code here to restore"></textarea><div class="err" id="er" hidden></div>`, actions: [{ label: "Close", cls: "ghost" }, { label: "Copy code", fn: () => {} }, { label: "Restore", fn: () => {} }] });
    const bs = $$("[data-a]", m.el);
    bs[1].onclick = () => { $("#out", m.el).select(); try { navigator.clipboard.writeText($("#out", m.el).value); } catch (e) { document.execCommand("copy"); } toast("Copied."); };
    bs[2].onclick = () => { try { const o = JSON.parse($("#inp", m.el).value); if (!o || typeof o.box !== "object") throw 0; S = Object.assign(fresh(), o); save(); m.close(); toast("Progress restored."); render(); } catch (e) { const er = $("#er", m.el); er.hidden = false; er.textContent = "That doesn’t look like a valid progress code."; } };
  }

  /* ---------- sign up / log in ---------- */
  let authTab = "new";
  function authView(msg = "") {
    const n = authTab === "new";
    app.innerHTML = `<button class="linkbtn" data-go="home">Back</button><h1 class="pg">${n ? "Create your account" : "Log in"}</h1><div class="chips tabs"><button class="chip ${n ? "on" : ""}" data-at="new">Create account</button><button class="chip ${n ? "" : "on"}" data-at="in">Log in</button></div>`
      + `<div class="card"><label class="fd">Username<input id="u" autocomplete="username" maxlength="16" autocapitalize="none" spellcheck="false" placeholder="3–16 letters, numbers, _"></label><label class="fd">PIN<input id="p" type="password" inputmode="numeric" autocomplete="${n ? "new-password" : "current-password"}" maxlength="${n ? 5 : 72}" placeholder="${n ? "5 digits" : "Your 5-digit PIN"}"></label><label class="chk"><input type="checkbox" id="sp"> Show PIN</label>${n ? `<p class="tag">Choose a PIN you don’t use anywhere else, and not your phone or bank PIN. Nobody can look it up for you, so remember it.</p>` : `<button class="linkbtn" type="button" id="oldpw">Older account with a longer password?</button>`}`
      + (n ? `<fieldset class="vis-pick"><legend>Who can see you on the leaderboard?</legend><label class="opt2"><input type="radio" name="vis" value="1" checked><span>${ic("lock", 20)}<b>Private</b><small>Hidden from everyone. You can still see where you’d rank.</small></span></label><label class="opt2"><input type="radio" name="vis" value="0"><span>${ic("globe", 20)}<b>Public</b><small>Your username and stats are listed on the leaderboard.</small></span></label><p class="tag">You can switch any time from the top bar. Your username is all anyone sees, so skip your real name if you’d rather. No email needed.</p></fieldset>` : "")
      + `<div class="err" id="er" ${msg ? "" : "hidden"}>${esc(msg)}</div><button class="btn big" id="go">${n ? "Create account" : "Log in"}</button></div><p class="tag center">Not ready? <button class="linkbtn" data-go="home">Keep playing as a guest</button></p>`;
    $$("[data-at]").forEach(b => b.onclick = () => { authTab = b.dataset.at; authView(); render_(); });
    $("#sp").onchange = e => { $("#p").type = e.target.checked ? "text" : "password"; };
    const op = $("#oldpw"); if (op) op.onclick = () => { const f = $("#p"); f.inputMode = "text"; f.placeholder = "Your older password"; f.focus(); op.hidden = true; };
    const submit = async () => {
      const u = $("#u").value.trim(), p = $("#p").value, er = $("#er"), btn = $("#go"); er.hidden = true;
      if (!u || !p) { er.hidden = false; er.textContent = "Enter a username and PIN."; return; }
      if (n) { const bad = pinProblem(p); if (bad) { er.hidden = false; er.textContent = bad; return; } }
      if (NET === "local" || NET === "offline") { await ping(); if (NET !== "online") { er.hidden = false; er.textContent = "Can’t reach the server right now. You can keep playing as a guest and sign in later."; return; } }
      btn.disabled = true; btn.textContent = "One moment…";
      try {
        if (n) { const priv = $("input[name=vis]:checked").value === "1"; await enter("/register", { username: u, password: pinPw(p), priv }); toast(priv ? "Account created. You’re private. Change it any time from the top bar." : "Account created. You’re public on the leaderboard."); }
        else { await enter("/login", { username: u, password: pinPw(p) }); toast("Welcome back, " + AUTH.name + "."); }
        go("home");
      } catch (e) { er.hidden = false; er.textContent = pinMsg(e.message); btn.disabled = false; btn.textContent = n ? "Create account" : "Log in"; }
    };
    $("#go").onclick = submit; $("#p").onkeydown = e => { if (e.key === "Enter") submit(); };
    $("#u").focus();
  }
  const render_ = () => { $$("[data-go]").forEach(b => b.onclick = () => go(b.dataset.go)); paintTop(); nav.hidden = true; };

  /* ---------- rounds ---------- */
  function draw(mode, n) {
    let pool = lvQ().filter(q => mode === "all" || (mode === "miss" ? S.box[q.id] === 0 : q.cat === mode)), out = [];
    while (out.length < n && pool.length) {
      const w = pool.map(q => { const b = S.box[q.id]; return b === undefined ? 6 : [8, 4, 2, 1, .3][b]; });
      let r = Math.random() * w.reduce((a, b) => a + b, 0), i = 0;
      while (r > w[i] && i < w.length - 1) { r -= w[i]; i++; }
      out.push(pool.splice(i, 1)[0]);
    }
    return out;
  }
  const seeded = (seed, n) => {
    let a = 0; for (const c of String(seed)) a = (a * 31 + c.charCodeAt(0)) | 0;
    B.setRng(() => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; });
    const qs = B.sh(Q).slice(0, n).map(q => { const d0 = q.f(); return Object.assign({}, q, { f: () => d0 }); });
    B.setRng(null); return qs;
  };
  const newRound = (qs, mode, extra) => Object.assign({ qs, i: 0, score: 0, streak: 0, miss: [], mode, shield: Math.min(S.pr, 3), lives: 0, timed: false, grid: [], t0: Date.now(), by: {} }, extra);
  function begin(r) { R = r; clr(); nav.hidden = true; paintTop(); show(); }
  function start(mode) {
    const qs = draw(mode, 10);
    if (!qs.length) return toast(mode === "miss" ? "Nothing to review yet. Get some wrong first." : "No questions at this difficulty in that topic. Try another difficulty.", true);
    begin(newRound(qs, mode));
  }
  function special(k) {
    const nm = k === "nightmare", qs = draw("all", nm ? 20 : 10);
    if (!qs.length) return toast("No questions at this difficulty.", true);
    begin(newRound(qs, k, { timed: true, sec: TIME[k], lives: nm ? 3 : 0, nm, shield: 0 }));
  }
  async function daily() {
    const d = dayKey(); let doneSrv = false;
    if (AUTH && NET === "online") { try { doneSrv = (await api("/daily")).done; } catch (e) {} }
    if (S.dl === d || doneSrv) return toast("You’ve done today’s daily. Next one in " + until(dayEnd()) + ".");
    begin(newRound(seeded("daily-" + d, 10), "daily", { date: d, shield: 0 }));
  }
  function mock() {
    const n = Math.min(TIME.mockN, Q.length), qs = B.sh(Q).slice(0, n);
    begin(newRound(qs, "mock", { shield: 0, mock: { end: Date.now() + TIME.mockMin * 6e4 } }));
  }
  function duelStart(seed, target) { begin(newRound(seeded("duel-" + seed, 10), "duel", { shield: 0, duel: { seed, target } })); }

  const hintFor = d => {
    if (d.hint) return d.hint;
    const a = String(d.a).replace(/<[^>]*>/g, "");
    if (a === "True" || a === "False") return "Check the exact wording against your case study; one detail is usually altered.";
    if (/^[£~\d]/.test(a)) return "Picture the figures table in your revision notes.";
    return "The answer starts with “" + a[0] + "”.";
  };
  const modeName = m => ({ all: "Mixed Gauntlet", miss: "Review Misses", daily: "Daily Challenge", blitz: "Timed Blitz", nightmare: "Nightmare", mock: "Mock Test", duel: "Beat a mate" }[m] || (CAT[m] || {}).name || m);

  function show() {
    clr();
    if (R.i >= R.qs.length) return done();
    const q = R.qs[R.i], d = q.f(), mk = R.mode === "mock"; R.cur = { q, d, ans: false }; R.hinted = false;
    app.innerHTML = `<div class="rtop"><button class="linkbtn" id="quit">${ic("x", 16)} Quit</button><span class="tag">${modeName(R.mode)} · ${R.i + 1}/${R.qs.length}${mk ? "" : " · streak " + R.streak}${R.nm ? " · " + "♥".repeat(R.lives) : ""}${mk ? ' · <b id="clk"></b>' : ""}</span></div>`
      + `<div class="card qc">${meter(R.i / R.qs.length * 100)}${R.timed ? '<div class="meter t"><i id="tm" style="width:100%"></i></div>' : ""}<div class="q">${d.q}</div><div id="opts" role="group">${d.o.map((o, i) => `<button class="opt" data-i="${i}"><span class="l">${"ABCD"[i]}</span><span>${o}</span></button>`).join("")}</div><div id="fb">${S.hints && !R.nm && !mk && R.mode !== "duel" ? '<button class="btn ghost" id="hint">Hint (−30% XP)</button>' : ""}</div></div>`;
    $$(".opt").forEach(b => b.onclick = () => answer(+b.dataset.i));
    $("#quit").onclick = quitRound;
    if ($("#hint")) $("#hint").onclick = () => { R.hinted = true; $("#fb").innerHTML = `<div class="ex">${hintFor(d)}</div>`; };
    if (R.timed) { const t0 = Date.now(), ms = R.sec * 1000; TI = setInterval(() => { const left = ms - (Date.now() - t0), e = $("#tm"); if (e) e.style.width = Math.max(0, left / ms * 100) + "%"; if (left <= 0) { clr(); answer(-1); } }, 100); }
    if (mk) { const tick = () => { const left = R.mock.end - Date.now(), e = $("#clk"); if (left <= 0) { clr(); R.i = R.qs.length; return show(); } if (e) e.textContent = Math.floor(left / 6e4) + ":" + String(Math.floor(left % 6e4 / 1e3)).padStart(2, "0"); }; tick(); TI = setInterval(tick, 500); }
  }

  function answer(i) {
    if (!R || !R.cur || R.cur.ans) return; R.cur.ans = true; if (!R.mock) clr();
    const { q, d } = R.cur, ok = i >= 0 && d.o[i] === d.a, mk = R.mode === "mock"; let note = "";
    S.a = Math.max(S.a || 0, S.n) + 1; R.grid.push(ok ? "🟩" : "🟥"); const c = R.by[q.cat] = R.by[q.cat] || [0, 0]; c[1]++; if (ok) c[0]++;
    if (ok) {
      S.box[q.id] = Math.min(4, (S.box[q.id] ?? 0) + 1); R.score++; R.streak++; S.n++; S.best = Math.max(S.best, R.streak);
      const g = Math.round((10 + Math.min(R.streak, 5)) * (.8 + .2 * q.lv) * (R.mode === "blitz" ? 1.5 : R.nm ? 2 : mk ? 1.2 : 1) * (R.hinted ? .7 : 1) * (1 + .1 * S.pr));
      S.xp += g; S.life += g;
      const w = weekKey(); S.wk = S.wk && S.wk.w === w ? { w, n: S.wk.n + 1 } : { w, n: 1 };
    } else {
      S.box[q.id] = 0; R.miss.push(Object.assign({}, d, { cat: q.cat }));
      if (R.shield > 0 && R.streak > 0) { R.shield--; note = " Streak shield used."; } else R.streak = 0;
      if (R.lives) { R.lives--; if (!R.lives) R.qs.length = R.i + 1; }
      if (i < 0) note = " Time’s up." + note;
    }
    chk(); save();
    if (mk) { R.i++; return show(); }
    const last = R.i + 1 >= R.qs.length;
    $$(".opt").forEach((b, j) => { b.disabled = true; if (d.o[j] === d.a) b.classList.add("ok"); else if (j === i) b.classList.add("no"); });
    $("#fb").innerHTML = `<div class="ex ${ok ? "g" : "r"}"><b>${ok ? "Correct." : "Not quite."}</b>${note} ${d.ex || ""}</div><button class="btn" id="nx">${last ? "Finish" : "Next"}</button>`;
    $("#nx").onclick = () => { R.i++; show(); }; $("#nx").focus();
  }

  function done() {
    clr(); R.fin = true; const n = R.qs.length, p = R.score / n, mk = R.mode === "mock", took = Math.round((Date.now() - R.t0) / 1000);
    S.pl++; let bonus = 0;
    if (R.score === n && !mk) { S.pf++; bonus += 25; }
    if (R.mode === "blitz" && R.score >= 8) S.tw = 1;
    if (R.nm && R.score >= 10) S.nw = 1;
    if (mk) S.mk = Math.max(S.mk || 0, Math.round(p * 100));
    if (R.mode === "daily") { bonus += R.score * 10; S.ds = S.dl === dayKey(tm() - DAY) ? S.ds + 1 : 1; S.dl = R.date; if (AUTH && NET === "online") api("/daily", { method: "POST", body: { exam: E.id, score: R.score, t: took } }).catch(() => {}); }
    const d = dayKey(); if (S.sl !== d) { S.ss = S.sl === dayKey(tm() - DAY) ? S.ss + 1 : 1; S.sl = d; }
    S.xp += bonus; S.life += bonus; chk(); save();
    const m = R.mode, link = () => location.href.split("#")[0] + "#duel=" + R.duel.seed + "." + R.score;
    let head = `${R.score}/${n}`, msg = p === 1 ? "Flawless." : p >= .7 ? "Solid work." : "Keep drilling. Repetition wins.", extra = "";
    if (mk) { head = Math.round(p * 100) + "%"; msg = `${R.score} of ${n} in ${Math.floor(took / 60)}m ${took % 60}s.`; extra = `<h2>By topic</h2><div class="bytopic">${Object.entries(R.by).map(([k, v]) => `<div><span>${esc((CAT[k] || {}).name || k)}</span>${meter(v[0] / v[1] * 100)}<b>${v[0]}/${v[1]}</b></div>`).join("")}</div>`; }
    if (m === "daily") extra = `<p class="tag">${AUTH ? (AUTH.priv ? "Posted privately. Only public accounts appear on the daily board." : "Posted to today’s daily board.") : "Sign in to post your daily score."}</p><button class="btn ghost" id="shr">${ic("share", 16)} Share result</button>`;
    if (m === "duel") { const t = R.duel.target; if (t != null) { head = `${R.score} vs ${t}`; msg = R.score > t ? "You win." : R.score === t ? "Dead heat." : "They win this one."; } extra = `<button class="btn" id="shr">${ic("share", 16)} ${t != null ? "Send it back" : "Send the challenge"}</button>`; }
    app.innerHTML = `<div class="card done"><div class="big">${head}</div><p><b>${msg}</b>${bonus ? " +" + bonus + " XP" : ""}</p>${extra}${R.miss.length ? "<h2>Review these</h2>" + R.miss.map(x => `<div class="ex r">${x.q.replace(/<br>/g, " ")}<br><b>Answer: ${x.a}</b> ${x.ex ? "– " + x.ex : ""}</div>`).join("") : ""}<div class="row"><button class="btn" id="again">${m === "daily" ? "Back to menu" : "Another round"}</button><button class="btn ghost" id="home">Menu</button></div></div>`;
    $("#again").onclick = () => (m === "daily" || m === "duel" || m === "mock" ? (m === "mock" ? mock() : go(m === "duel" ? "duel" : "home")) : m === "blitz" || m === "nightmare" ? special(m) : start(m));
    $("#home").onclick = () => go("home");
    if ($("#shr")) $("#shr").onclick = () => m === "daily" ? share(`Business Practice daily ${R.date}: ${R.score}/10\n${R.grid.join("")}`, location.href.split("#")[0]) : share(`I got ${R.score}/10 on the same 10 Exam Drill questions. Beat me:`, link());
  }

  /* ---------- multiplayer ----------
     The server only keeps a tiny room (names + right/wrong counts). Questions are never sent: every browser builds the same
     question order from the room's seed. Nothing runs (no timers, no requests) unless you are inside a room. */
  const MPD = [[30, "30 sec"], [60, "1 min"], [180, "3 min"], [300, "5 min"], [420, "7 min"], [600, "10 min"]];
  const MPNAME = /^[A-Za-z0-9_ ]{3,16}$/;
  let MP = null, MPOK = false;
  const mpNow = () => Date.now() + (MP ? MP.off || 0 : 0);
  const mpCall = (a, extra) => api("/mp", { method: "POST", body: Object.assign({ a, code: MP && MP.code }, extra), timeout: 7000 });
  const mpDur = s => s < 60 ? s + " seconds" : s / 60 + (s === 60 ? " minute" : " minutes");
  const mpClock = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
  function mpStop() { if (!MP) return; clearTimeout(MP.tm); clearTimeout(MP.nx); clearInterval(MP.ti); if (MP.wm) MP.wm.close(); MP = null; }
  function mpEnter(j) {
    mpStop(); MP = { code: j.code, snap: j, off: j.t - Date.now(), c: 0, w: 0 };
    MP.ti = setInterval(mpUi, 200); mpLoop(); mpWarn(); go("mp");
  }
  function mpLoop() { if (!MP) return; clearTimeout(MP.tm); if (MP.closed) return; const s = MP.snap; MP.tm = setTimeout(mpPoll, document.hidden ? 5000 : s && s.phase === "play" ? 1500 : 2200); }
  async function mpPoll() {
    if (!MP) return; const code = MP.code, t0 = Date.now(), s = MP.snap, extra = { v: s && s.v };
    if (s && s.phase === "play" && MP.playing) { extra.c = MP.c; extra.w = MP.w; }
    try { const j = await mpCall("sync", extra); if (MP && MP.code === code) { MP.bad = 0; mpApply(j, t0); } }
    catch (e) {
      if (!MP) return; if (e.status === 401) return mpStop();
      if (++MP.bad > 12 || (e.status && e.status !== 429 && e.status < 500)) { mpStop(); toast("Lost the connection to the room.", true); if (view === "mp") go("mp"); return; }
    }
    mpLoop();
  }
  function mpApply(j, t0) {
    if (!MP) return;
    if (j.closed) return mpEnded(j.closed);
    if (j.kicked) { mpStop(); modal({ title: "Removed from the room", body: "<p>The host removed you from this room.</p>", actions: [{ label: "OK" }] }); if (view === "mp") go("mp"); return; }
    if (j.t) MP.off = j.t - (t0 + Date.now()) / 2;
    if (j.same) return;
    const was = MP.snap ? MP.snap.phase : "";
    MP.snap = j; mpWarn();
    if (view !== "mp") return;
    if (j.phase === "play" && was === "play" && MP.playing) return mpHud();
    if (j.phase === "play" && was === "play" && $("#mplb") && !j.you.name) return mpHud();
    mpRoom();
  }
  function mpEnded(msg) {
    const done = MP && MP.snap && MP.snap.phase === "done";
    if (done) { MP.closed = msg; clearTimeout(MP.tm); if (MP.wm) { MP.wm.close(); MP.wm = null; } if (view === "mp") mpRoom(); return; }
    mpStop(); toast(msg, true); if (view === "mp") go("mp"); else if (view === "home") render();
  }
  function mpWarn() {
    const s = MP.snap;
    if (s.warn && !MP.wm) MP.wm = modal({ title: "Room closing soon", body: '<p>Nobody has done anything in this room for a while. It will close in <b id="mpwc">30</b> seconds unless someone keeps it open.</p>', actions: [{ label: "Keep room open", fn: () => { if (MP) MP.wm = null; if (MP) mpCall("keep").then(j => mpApply(j, Date.now())).catch(e => toast(e.message, true)); } }], onClose: () => { if (MP) MP.wm = null; } });
    else if (!s.warn && MP.wm) { MP.wm.close(); MP.wm = null; }
  }
  function mpUi() {
    if (!MP || !MP.snap) return;
    const s = MP.snap, now = mpNow(), left = s.end - now;
    const wc = $("#mpwc"); if (wc && s.warn) wc.textContent = Math.max(0, Math.ceil((s.warn - now) / 1000));
    if (s.phase !== "play" || view !== "mp") return;
    const t = $("#mpt"), b = $("#mpb");
    if (now < s.start) {
      const n = Math.ceil((s.start - now) / 1000);
      if (t) t.textContent = "Starting…";
      const q = $("#mpq"); if (q && MP.cd !== n) { MP.cd = n; q.innerHTML = `<div class="card mpcd"><small class="tag">Get ready</small><div class="big">${n}</div></div>`; }
      return;
    }
    if (t) t.textContent = mpClock(Math.max(0, left));
    if (b) b.style.width = Math.max(0, Math.min(100, left / (s.dur * 1000) * 100)) + "%";
    if (MP.playing) {
      if (now >= s.end) { if (!MP.over) { MP.over = true; clearTimeout(MP.nx); const q = $("#mpq"); if (q) q.innerHTML = '<div class="card mpcd"><b>Time’s up!</b><p class="tag">Counting the final scores…</p></div>'; clearTimeout(MP.tm); mpPoll(); } }
      else if (!MP.began) { MP.began = true; mpQuestion(); }
    }
  }
  const mpRank = s => { const i = s.players.findIndex(p => p.n === s.you.name); return i < 0 ? 0 : i + 1; };
  function mpBoard(s, n, big) {
    const ps = s.players, max = Math.max(1, ...ps.map(p => p.c)), me = s.you.name;
    let rows = ps.map((p, i) => ({ p, i })), cut = false;
    if (n && rows.length > n) { const mine = rows.find(r => r.p.n === me); rows = rows.slice(0, n); if (mine && mine.i >= n) { rows.push(null, mine); cut = true; } }
    if (!rows.length) return '<p class="tag">Waiting for scores…</p>';
    return `<ul class="mpl">${rows.map(r => r ? `<li class="${r.p.n === me ? "me" : ""}"><span class="rk">${r.i + 1}</span><span class="nm">${esc(r.p.n)}${r.p.o ? ' <small class="tag">away</small>' : ""}</span>${big ? `<span class="bw"><i style="width:${r.p.c / max * 100}%"></i></span>` : ""}<b>${r.p.c}</b></li>` : '<li class="gap"><span class="tag">…</span></li>').join("")}</ul>`;
  }
  function mpHud() {
    const s = MP.snap, lb = $("#mplb"); if (lb) lb.innerHTML = mpBoard(s, MP.playing ? 5 : 12, !MP.playing);
    const r = $("#mpr"); if (r) r.textContent = mpRank(s) ? "#" + mpRank(s) : "–";
    const n = $("#mpn"); if (n) n.textContent = s.players.filter(p => !p.o).length;
  }
  function mpRoom() {
    const s = MP.snap; nav.hidden = s.phase === "play";
    if (MP.closed && s.phase !== "done") return;
    if (s.phase === "lobby") { MP.playing = false; MP.gid = null; MP.c = MP.w = 0; return mpLobby(); }
    if (s.phase === "play") return s.you.name ? mpPlay() : mpWatch();
    MP.playing = false; mpResults();
  }
  function mpLobby() {
    const s = MP.snap, host = !!s.you.host, ps = s.players, code = s.code.slice(0, 3) + " " + s.code.slice(3);
    app.innerHTML = `<h1 class="pg">Multiplayer</h1><div class="card mpcode"><small class="tag">Room code</small><div class="code" id="mpcode">${code}</div><button class="btn ghost" id="mpcp">Copy code</button><p class="tag">${mpDur(s.dur)} · most correct answers wins. ${s.hp ? "The host is playing too." : "The host is running the game and watching the leaderboard."}</p></div>`
      + `<div class="card"><h2>Players <small class="tag">${ps.length}</small></h2><ul class="mpl">${s.hp ? "" : `<li><span class="nm">${esc(s.host)}</span><span class="tag">Host</span></li>`}${ps.map(p => `<li class="${p.n === s.you.name ? "me" : ""}"><span class="nm">${esc(p.n)}${p.h ? ' <small class="tag">Host</small>' : ""}</span>${host && !p.h ? `<button class="linkbtn danger" data-k="${esc(p.n)}">Remove</button>` : ""}</li>`).join("")}</ul>${ps.length || s.hp ? "" : '<p class="tag">Waiting for players to join. Share the code above.</p>'}</div>`
      + (host ? `<button class="btn big" id="mps">Start game</button>` : '<p class="tag">Waiting for the host to start…</p>')
      + `<button class="btn ghost big" id="mpl">${host ? "Close room" : "Leave room"}</button>`;
    $("#mpcp").onclick = async () => { try { await navigator.clipboard.writeText(s.code); toast("Code copied."); } catch (e) { toast("Code: " + s.code); } };
    $$("[data-k]").forEach(b => b.onclick = async () => { const n = b.dataset.k; if (await ask("Remove " + esc(n) + "?", "They’ll be taken out of the room and can’t rejoin it.", "Remove", true)) mpCall("kick", { name: n }).then(j => mpApply(j, Date.now())).catch(e => toast(e.message, true)); });
    if ($("#mps")) $("#mps").onclick = () => mpCall("start").then(j => mpApply(j, Date.now())).catch(e => toast(e.message, true));
    $("#mpl").onclick = () => mpLeave();
  }
  async function mpLeave() {
    const host = MP.snap && MP.snap.you.host;
    if (!MP.closed && !(await ask(host ? "Close this room?" : "Leave this room?", host ? "Everyone will be taken out of the room." : "You can rejoin with the code while the game hasn’t started.", host ? "Close room" : "Leave", true))) return;
    const c = MP.closed; try { if (!c) await mpCall(host ? "close" : "leave"); } catch (e) {}
    mpStop(); go("mp");
  }
  function mpPlay() {
    const s = MP.snap, gid = s.seed + ":" + s.start;
    if (MP.gid !== gid) {
      MP.gid = gid; MP.qs = seeded("mp-" + s.seed, Q.length); MP.round = 1; MP.began = false; MP.over = false; MP.cd = null;
      const me = s.players.find(p => p.n === s.you.name) || { c: 0, w: 0 };    // coming back mid-game? carry on where you were
      MP.c = me.c; MP.w = me.w; MP.i = me.c + me.w; MP.cur = null;
    }
    MP.playing = true;
    app.innerHTML = `<div class="card mph"><div><small class="tag">Time</small><b id="mpt">${mpClock(s.dur * 1000)}</b></div><div><small class="tag">Correct</small><b id="mpc">${MP.c}</b></div><div><small class="tag">Rank</small><b id="mpr">–</b></div>${s.you.host ? '<button class="linkbtn danger" id="mpe">End game</button>' : ""}</div><div class="meter t"><i id="mpb" style="width:100%"></i></div><div id="mpq"></div><div class="card"><h2>Leaderboard</h2><div id="mplb"></div></div>`;
    if ($("#mpe")) $("#mpe").onclick = mpEnd;
    mpHud(); MP.began = false; mpUi();
  }
  function mpWatch() {
    const s = MP.snap; MP.playing = false;
    app.innerHTML = `<div class="card mph"><div><small class="tag">Time left</small><b id="mpt">${mpClock(s.dur * 1000)}</b></div><div><small class="tag">Playing</small><b id="mpn">${s.players.filter(p => !p.o).length}</b></div><button class="btn ghost" id="mpe">End game</button></div><div class="meter t"><i id="mpb" style="width:100%"></i></div><div class="card"><h2>Live leaderboard</h2><div id="mplb"></div></div>`;
    $("#mpe").onclick = mpEnd; mpHud(); mpUi();
  }
  async function mpEnd() { if (await ask("End the game now?", "Scores are locked in as they are.", "End game", true)) mpCall("end").then(j => mpApply(j, Date.now())).catch(e => toast(e.message, true)); }
  function mpQuestion() {
    if (!MP || !MP.playing || MP.over || !$("#mpq")) return;
    if (MP.i >= MP.qs.length) { MP.round++; MP.qs = MP.qs.concat(seeded("mp-" + MP.snap.seed + "-" + MP.round, Q.length)); }
    const q = MP.qs[MP.i], d = q.f(); MP.cur = { q, d, done: false };
    $("#mpq").innerHTML = `<div class="card qc"><div class="q">${d.q}</div><div id="opts" role="group">${d.o.map((o, i) => `<button class="opt" data-i="${i}"><span class="l">${"ABCD"[i]}</span><span>${o}</span></button>`).join("")}</div></div>`;
    $$("#mpq .opt").forEach(b => b.onclick = () => mpAnswer(+b.dataset.i));
  }
  function mpAnswer(i) {
    if (!MP || !MP.cur || MP.cur.done || MP.over) return;
    const d = MP.cur.d, ok = d.o[i] === d.a; MP.cur.done = true; ok ? MP.c++ : MP.w++;
    $$("#mpq .opt").forEach((b, j) => { b.disabled = true; if (d.o[j] === d.a) b.classList.add("ok"); else if (j === i) b.classList.add("no"); });
    const c = $("#mpc"); if (c) c.textContent = MP.c;
    clearTimeout(MP.nx); MP.nx = setTimeout(() => { if (MP) { MP.i++; mpQuestion(); } }, ok ? 450 : 1100);
  }
  function mpResults() {
    const s = MP.snap, ps = s.players, host = !!s.you.host, top = ps.slice(0, 3), me = mpRank(s), win = ps[0];
    const said = !me ? "" : me === 1 ? "You won!" : "You finished " + me + (["st", "nd", "rd"][me - 1] || "th") + " of " + ps.length + ".";
    app.innerHTML = `<h1 class="pg">Results</h1>${MP.closed ? `<div class="banner" role="note">${esc(MP.closed)}</div>` : ""}<div class="card"><p>${win ? `<b>${esc(win.n)}</b> wins with ${win.c} correct.` : "Nobody scored."} ${said}</p><div class="podium">${[1, 0, 2].map(i => top[i] ? `<div class="pod p${i + 1}"><div class="pn">${esc(top[i].n)}</div><div class="ps">${top[i].c}</div><div class="pb">${i + 1}</div></div>` : "").join("")}</div></div>`
      + `<div class="card"><h2>Full leaderboard</h2><ul class="mpl">${ps.map((p, i) => { const t = p.c + p.w; return `<li class="${p.n === s.you.name ? "me" : ""}"><span class="rk">${i + 1}</span><span class="nm">${esc(p.n)}</span><span class="tag">${t ? Math.round(p.c / t * 100) + "% of " + t : "–"}</span><b>${p.c}</b></li>`; }).join("")}</ul></div>`
      + (MP.closed ? '<button class="btn big" id="mpl">Back to menu</button>' : host ? '<button class="btn big" id="mpa">Play again</button><button class="btn ghost big" id="mpl">Close room</button>' : '<p class="tag">Waiting for the host. They can start another round.</p><button class="btn ghost big" id="mpl">Leave room</button>');
    if ($("#mpa")) $("#mpa").onclick = () => mpCall("again").then(j => mpApply(j, Date.now())).catch(e => toast(e.message, true));
    $("#mpl").onclick = () => mpLeave();
  }
  const mpNameBox = k => `<div class="mpnm"><div class="who"><small class="tag">Your name in this room</small><b id="${k}a">${esc(AUTH.name)}</b></div><button type="button" class="btn ghost" id="${k}x" aria-expanded="false">Change name</button></div><div id="${k}w" hidden><label class="fd">Name for this room<input id="${k}n" maxlength="16" autocomplete="off" placeholder="3–16 letters or numbers"></label></div><p class="tag mpnote">${AUTH.priv ? "You’re private on the leaderboards, but everyone in the room can see this name. " : ""}A different name only lasts for this room.</p>`;
  const mpNameVal = k => $("#" + k + "x").getAttribute("aria-expanded") === "true" ? $("#" + k + "n").value.trim() : "";
  function mpNameWire(k) {
    const x = $("#" + k + "x"), w = $("#" + k + "w"), n = $("#" + k + "n"), a = $("#" + k + "a");
    x.onclick = () => { const on = x.getAttribute("aria-expanded") !== "true"; x.setAttribute("aria-expanded", on); x.textContent = on ? "Use my name" : "Change name"; w.hidden = !on; a.textContent = on ? (n.value.trim() || AUTH.name) : AUTH.name; if (on) n.focus(); };
    n.oninput = () => { a.textContent = n.value.trim() || AUTH.name; };
  }
  function mpPage() {
    if (MP && MP.snap) return mpRoom();
    nav.hidden = false;
    const top = '<button class="linkbtn" data-go="home">Back</button><h1 class="pg">Multiplayer</h1>';
    if (!AUTH) { app.innerHTML = top + '<div class="card"><p>Sign in to host or join a live room. It’s free, and private accounts can play too.</p><button class="btn big" data-go="auth">Create account or sign in</button></div>'; return; }
    if (NET !== "online") { app.innerHTML = top + '<div class="card"><p>Multiplayer needs a connection to the server. Check you’re online and try again.</p></div>'; return; }
    if (!MPOK) { app.innerHTML = top + '<div class="card"><p>Multiplayer isn’t switched on at the server yet. Ask whoever runs this site to update it.</p></div>'; return; }
    let dur = 180, hp = 1;
    app.innerHTML = top + `<div class="card mpf"><h2>Join a game</h2><div class="mps"><label class="fd">Room code<input id="jc" inputmode="numeric" maxlength="7" autocomplete="off" placeholder="6 digits"></label></div><div class="mps">${mpNameBox("j")}</div><button class="btn big" id="jb">Join room</button></div>`
      + `<div class="card mpf"><h2>Host a game</h2><p class="tag">Everyone answers as many questions as they can before time runs out. The most correct answers wins.</p><div class="mps"><span class="mpl2">1 · Game length</span><div class="chips" id="mpd" role="group" aria-label="Game length">${MPD.map(([s, l]) => `<button class="chip ${s === dur ? "on" : ""}" data-s="${s}">${l}</button>`).join("")}</div></div><div class="mps"><span class="mpl2">2 · Your role</span><div class="mpo" id="mph" role="group" aria-label="Your role"><button class="on" data-h="1"><b>I’ll play too</b><span>Answer questions and compete.</span></button><button data-h="0"><b>Just host</b><span>Watch the live leaderboard.</span></button></div></div><div class="mps"><span class="mpl2">3 · Your name</span>${mpNameBox("h")}</div><button class="btn big" id="hb">Create room</button></div>`;
    mpNameWire("j"); mpNameWire("h");
    $$("#mpd [data-s]").forEach(b => b.onclick = () => { dur = +b.dataset.s; $$("#mpd .chip").forEach(x => x.classList.toggle("on", x === b)); });
    $$("#mph [data-h]").forEach(b => b.onclick = () => { hp = +b.dataset.h; $$("#mph button").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); }); });
    const bad = n => n && !MPNAME.test(n) ? "Room names are 3–16 letters, numbers, spaces or underscores." : "";
    $("#hb").onclick = async e => { const b = e.currentTarget, n = mpNameVal("h"); if (bad(n)) return toast(bad(n), true); b.disabled = true; try { mpEnter(await api("/mp", { method: "POST", body: { a: "create", dur, hp, name: n }, timeout: 8000 })); } catch (er) { toast(er.message, true); b.disabled = false; } };
    $("#jb").onclick = async e => { const b = e.currentTarget, n = mpNameVal("j"), code = $("#jc").value.replace(/\D/g, ""); if (code.length !== 6) return toast("Enter the 6-digit room code.", true); if (bad(n)) return toast(bad(n), true); b.disabled = true; try { mpEnter(await api("/mp", { method: "POST", body: { a: "join", code, name: n }, timeout: 8000 })); } catch (er) { toast(er.message, true); b.disabled = false; } };
  }
  document.addEventListener("keydown", e => {
    if (!MP || !MP.playing || !MP.cur || MP.cur.done || /TEXTAREA|INPUT|SELECT/.test(e.target.tagName) || $(".scrim")) return;
    const k = "abcd".indexOf(e.key.toLowerCase()), n = +e.key - 1, i = k >= 0 ? k : n; if (i >= 0 && i < MP.cur.d.o.length) mpAnswer(i);
  });

  /* ---------- beat a mate ---------- */
  function duelView() {
    app.innerHTML = `<button class="linkbtn" data-go="home">Back</button><h1 class="pg">Beat a mate</h1><div class="card"><p>Play 10 questions, then send the link to a friend. They get the <b>same 10 questions</b> and see your score. No accounts needed, and private accounts can play too.</p><button class="btn big" id="ds">Start a challenge</button></div><p class="tag">Got a link from a mate? Just open it.</p>`;
    $("#ds").onclick = () => duelStart(Math.random().toString(36).slice(2, 8), null);
  }
  function checkHash() {
    const m = /^#duel=([a-z0-9]{4,10})\.(\d{1,2})$/.exec(location.hash); if (!m) return;
    history.replaceState(null, "", location.pathname + location.search);
    modal({ title: "You’ve been challenged", body: `<p>A mate scored <b>${+m[2]}/10</b> on these 10 questions. Can you beat it?</p>`, actions: [{ label: "Not now", cls: "ghost" }, { label: "Accept challenge", fn: () => duelStart(m[1], +m[2]) }] });
  }

  document.addEventListener("keydown", e => {
    if (!R || !R.cur || /TEXTAREA|INPUT|SELECT/.test(e.target.tagName) || $(".scrim")) return;
    if (!R.cur.ans) { const k = "abcd".indexOf(e.key.toLowerCase()), n = +e.key - 1, i = k >= 0 ? k : n; if (i >= 0 && i < R.cur.d.o.length) answer(i); }
    else if (e.key === "Enter") { const b = $("#nx"); if (b && document.activeElement !== b) b.click(); }
  });
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") push(true); else if (AUTH && !R) { ping().then(() => NET === "online" && pull(false).then(() => view === "home" && !R && render())).catch(() => {}); } });
  window.addEventListener("pagehide", () => push(true));
  window.addEventListener("online", ping);

  /* ---------- go ---------- */
  document.title = E.title + " · " + E.subtitle;
  document.body.classList.toggle("plain", !!S.plain); applyUI();
  if (V.errors.length) console.warn("Question data problems:", V.errors);
  addEventListener("hashchange", checkHash);
  render(); checkHash();
  ping().then(() => { if (AUTH && NET === "online") pull(false).then(() => { if (!R && view === "home") render(); }).catch(() => {}); });
  setInterval(() => { if (document.visibilityState === "visible") ping(); }, 60000);
})();
