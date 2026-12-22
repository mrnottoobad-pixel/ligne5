// ---------- Mots: word bank, still-learning list and practice modes ----------
// S.cards[french] = { s: "l" still learning | "k" known, b: right answers in a row, t: time }
// S.mine[french] = { en, t, on }  words the student added
const MINE = "My words";
let F = { th: "", tp: "", st: "all", n: 20, dir: "fr" };
try { F = Object.assign(F, JSON.parse(localStorage.getItem("ligne5-f") || "{}")); } catch (e) {}
const saveF = () => { try { localStorage.setItem("ligne5-f", JSON.stringify(F)); } catch (e) {} };

// Older saves had no status, and kept missed words in the lost and found.
function migrate() {
  if (!S.mine) S.mine = {};
  for (const k in S.cards) if (!S.cards[k].s) S.cards[k] = { ...S.cards[k], s: S.cards[k].b > 0 ? "k" : "l" };
  for (const k in S.lost) if (k[0] === "w" && S.lost[k].on) { S.cards[k.slice(1).split("|")[0]] = { s: "l", b: 0, t: S.lost[k].t }; S.lost[k] = { t: Date.now(), on: 0 }; }
}
function allWords() {
  const out = [];
  for (const th in BANK) for (const tp in BANK[th]) for (const w of BANK[th][tp]) { const [fr, en] = w.split("|"); out.push({ fr, en, th, tp }); }
  for (const fr in S.mine || {}) if (S.mine[fr].on) out.push({ fr, en: S.mine[fr].en, th: MINE, tp: "" });
  return out;
}
const stat = fr => (S.cards[fr] || {}).s || "n";
const learning = () => { const seen = new Set(); return allWords().filter(w => stat(w.fr) === "l" && !seen.has(w.fr) && seen.add(w.fr)); };
const NEED = 30;
function station(th) { const i = THEMES.indexOf(th); if (i >= 0) finish("w" + i, Math.min(100, Math.round(80 * WORDS[th].filter(x => stat(x.split("|")[0]) === "k").length / NEED))); }
function mark(w, s) { S.cards[w.fr] = { s, b: s === "k" ? 2 : 0, t: Date.now() }; save(); station(w.th); }
// In practice modes, a miss sends the word to still learning. Two right answers in a row make it known.
function result(w, ok) {
  if (!ok) return mark(w, "l");
  const c = S.cards[w.fr] || { b: 0 }, b = c.b + 1; gain(2);
  if (b >= 2 || c.s === "k") mark(w, "k"); else { S.cards[w.fr] = { ...c, b, t: Date.now() }; if (!c.s) delete S.cards[w.fr].s; save(); }
}
const matching = () => allWords().filter(w => (!F.th || w.th === F.th) && (!F.tp || w.tp === F.tp) && (F.st === "all" || stat(w.fr) === F.st));

const MODES = {
  cards: ["Flashcards", "Flip, sort, repeat"], quiz: ["Multiple choice", "Pick the meaning"], type: ["Type it", "English to French"],
  listen: ["Listen and spell", "Write what you hear"], match: ["Match", "Six pairs, fast"], sprint: ["Sprint", "True or false, 60 seconds"]
};
const ICON = {
  cards: `<rect x="5" y="9" width="17" height="21" rx="4"/><path d="M14 5h13a4 4 0 0 1 4 4v15"/>`, quiz: `<circle cx="9" cy="10" r="3.5"/><circle cx="9" cy="25" r="3.5" fill="currentColor"/><path d="M18 10h13M18 25h13"/>`,
  type: `<rect x="3" y="9" width="30" height="18" rx="4"/><path d="M9 15h.1M15 15h.1M21 15h.1M27 15h.1M11 21h14"/>`, listen: `<path d="M5 14v8h6l8 6V8l-8 6zM24 13q4 5 0 10M28 9q8 9 0 18"/>`,
  match: `<rect x="4" y="4" width="12" height="12" rx="3"/><rect x="20" y="20" width="12" height="12" rx="3"/><path d="M20 10h6v6M16 26h-6v-6"/>`, sprint: `<circle cx="18" cy="20" r="12"/><path d="M18 20v-7M14 3h8"/>`
};
const icon = m => `<svg viewBox="0 0 36 36" width="36" height="36" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[m]}</svg>`;

V.mots = () => {
  const all = allWords(), known = all.filter(w => stat(w.fr) === "k").length, L = learning().length;
  const opt = (v, t, cur) => `<option value="${esc(v)}" ${v === cur ? "selected" : ""}>${esc(t)}</option>`;
  app.innerHTML = head("mots", `${all.length} words across the AP themes, plus the language you need for the essay.`) + `
  <div class="band"><div class="bento three"><div class="tl"><b class="num">${known}</b><span>words known</span></div><div class="tl"><b class="num">${all.length - known - L}</b><span>new words</span></div>
    <div class="tl hot"><b class="num">${L}</b><span>still learning</span><button id="goL" ${L ? "" : "disabled"}>${L ? "Study these" : "Nothing here yet"}</button></div></div>
  <h2 class="gap">What do you want to study?</h2>
  <div class="form"><div><label for="fth">Theme</label><select id="fth">${opt("", "All themes", F.th)}${[...THEMES, MINE].map(t => opt(t, t, F.th)).join("")}</select></div><div><label for="ftp">Topic</label><select id="ftp"></select></div>
    <div><label for="fst">Words</label><select id="fst">${[["all", "All words"], ["n", "New words"], ["l", "Still learning"], ["k", "Words I know"]].map(([v, t]) => opt(v, t, F.st)).join("")}</select></div>
    <div><label for="fn">Session length</label><select id="fn">${[10, 20, 50, 0].map(v => `<option value="${v}" ${v === F.n ? "selected" : ""}>${v ? v + " words" : "Everything"}</option>`).join("")}</select></div>
    <div><label for="fdir">Show first</label><select id="fdir">${opt("fr", "French", F.dir)}${opt("en", "English", F.dir)}</select></div></div>
  <p id="cnt" class="why" role="status"></p>
  <div class="modes">${Object.keys(MODES).map(m => `<button data-m="${m}">${icon(m)}<b>${MODES[m][0]}</b><small>${MODES[m][1]}</small></button>`).join("")}</div></div>
  <div class="band tile"><h2>Every word</h2><p>Search the bank or move a word between your lists.</p><input id="find" type="search" placeholder="Search in French or English" aria-label="Search words"><div id="wl" class="wl"></div><div class="mid"><button id="more">Show more</button></div></div>
  <div class="band"><h2>Add your own words</h2><p>Paste words from class, one per line, with an equals sign between the French and the English.</p><textarea id="own" rows="4" placeholder="le microbe = germ" aria-label="Your words"></textarea><div class="row" style="margin-top:14px"><button class="go" id="add">Add words</button><span id="am" role="status"></span></div></div>`;
  const tops = () => { const t = Object.keys(BANK[F.th] || {}); if (!t.includes(F.tp)) F.tp = ""; $("#ftp").innerHTML = opt("", "All topics", F.tp) + t.map(x => opt(x, x, F.tp)).join(""); $("#ftp").disabled = !t.length; };
  const count = () => { const n = matching().length; $("#cnt").textContent = n ? `${n} ${n === 1 ? "word matches" : "words match"}. Each session picks at random.` : "No words match. Change a filter above."; $$("[data-m]").forEach(b => b.disabled = !n); saveF(); };
  [["#fth", "th"], ["#ftp", "tp"], ["#fst", "st"], ["#fn", "n"], ["#fdir", "dir"]].forEach(([id, k]) => $(id).onchange = e => { F[k] = k === "n" ? +e.target.value : e.target.value; if (k === "th") { F.tp = ""; tops(); } count(); });
  tops(); count();
  $$("[data-m]").forEach(b => b.onclick = () => { const seen = new Set(), pool = shuffle(matching()).filter(w => !seen.has(w.fr) && seen.add(w.fr)); play(b.dataset.m, F.n ? pool.slice(0, F.n) : pool); });
  $("#goL").onclick = () => play("cards", shuffle(learning()));
  let lim = 40;
  const rows = () => { const q = bare($("#find").value); return allWords().filter(w => !q || bare(w.fr).includes(q) || bare(w.en).includes(q)); };
  const list = () => { const r = rows(); $("#wl").innerHTML = r.slice(0, lim).map(w => `<div><span><b lang="fr">${esc(w.fr)}</b><small>${esc(w.en)}</small></span><span class="seg" role="group" aria-label="${esc(w.fr)}"><button data-w="${esc(w.fr)}" data-s="l" aria-pressed="${stat(w.fr) === "l"}">Learning</button><button data-w="${esc(w.fr)}" data-s="k" aria-pressed="${stat(w.fr) === "k"}">Known</button>${w.th === MINE ? `<button data-x="${esc(w.fr)}">Remove</button>` : ""}</span></div>`).join("") || "<p>No words found.</p>"; $("#more").hidden = r.length <= lim; };
  $("#find").oninput = () => { lim = 40; list(); }; $("#more").onclick = () => { lim += 80; list(); };
  $("#wl").onclick = e => { const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.x) { S.mine[b.dataset.x] = { ...S.mine[b.dataset.x], on: 0, t: Date.now() }; save(); return list(); }
    const w = allWords().find(x => x.fr === b.dataset.w); if (b.getAttribute("aria-pressed") === "true") { S.cards[w.fr] = { b: 0, s: "n", t: Date.now() }; save(); } else mark(w, b.dataset.s);
    $$("button[data-s]", b.parentNode).forEach(x => x.setAttribute("aria-pressed", stat(w.fr) === x.dataset.s)); };
  list();
  $("#add").onclick = () => { let n = 0; const bad = []; const has = new Set(allWords().map(w => norm(w.fr)));
    $("#own").value.split("\n").forEach(line => { if (!line.trim()) return; const m = line.split(/=|\t/).map(s => s.trim()); if (!m[0] || !m[1]) return bad.push(line); if (has.has(norm(m[0]))) return; S.mine[m[0].slice(0, 80)] = { en: m[1].slice(0, 120), t: Date.now(), on: 1 }; n++; });
    save(); $("#own").value = bad.join("\n"); list(); count(); $("#am").textContent = `${n} added to My words.` + (bad.length ? " The lines left need an equals sign." : ""); };
};
addEventListener("claude:export", e => { if ($("#wl")) e.detail.setRows("#wl", allWords().map(w => ({ French: w.fr, English: w.en, Theme: w.th, Status: { l: "Still learning", k: "Known", n: "New" }[stat(w.fr)] }))); });

// ---------- a study session ----------
function play(mode, set) {
  reset(); if (!set.length) return V.mots();
  app.innerHTML = `<div class="band sess" id="sess"><div class="row sp"><h1>${MODES[mode][0]}</h1><button id="quit">Close</button></div><div class="bar"><i id="pb"></i></div><div id="sb"></div></div>`;
  scrollTo(0, 0); $("#quit").onclick = () => { reset(); V.mots(); };
  RUN[mode](set, $("#sb"), f => $("#pb").style.width = 100 * f + "%");
}
function ending(mode, set, title, extra = "") {
  const seen = new Set(set.map(w => w.fr)), L = set.filter(w => stat(w.fr) === "l"), total = learning().length;
  $("#sb").innerHTML = `<div class="fin"><h2>${title}</h2>${extra}<div class="bento two2"><div class="tl"><b class="num">${set.filter(w => stat(w.fr) === "k").length}</b><span>known</span></div><div class="tl"><b class="num">${L.length}</b><span>still learning</span></div></div>
    <div class="row mid"><button class="go" id="e1" ${L.length ? "" : "hidden"}>Go over the ${L.length} still learning</button><button id="e2" class="${L.length ? "" : "go"}">Go over all ${set.length} again</button>${total > L.length ? `<button id="e3">All ${total} words I'm still learning</button>` : ""}<button id="e4">Choose other words</button></div></div>`;
  $("#e1").onclick = () => play(mode, shuffle(L)); $("#e2").onclick = () => play(mode, shuffle(set)); if ($("#e3")) $("#e3").onclick = () => play(mode, shuffle(learning())); $("#e4").onclick = () => { reset(); V.mots(); };
}
const keys = f => { const h = e => { if (e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return; f(e); }; addEventListener("keydown", h); clean.push(() => removeEventListener("keydown", h)); };
const say = (fr, out) => speak([["v", fr]], .9).catch(e => { if (out) out.textContent = e.message; });
const others = (w, n) => { const pool = shuffle(allWords().filter(x => x.th === w.th && x.en !== w.en && x.fr !== w.fr)), more = shuffle(allWords().filter(x => x.en !== w.en && x.fr !== w.fr)), out = []; for (const x of [...pool, ...more]) if (out.length < n && !out.some(o => o.en === x.en || o.fr === x.fr)) out.push(x); return out; };

const RUN = {
  cards(set, box, bar) {
    let k = 0, busy = false; const before = [];
    const show = () => {
      bar(k / set.length); if (k >= set.length) return ending("cards", set, "Deck finished");
      const w = set[k], a = F.dir === "fr" ? w.fr : w.en, b = F.dir === "fr" ? w.en : w.fr, la = F.dir === "fr" ? "fr" : "en", lb = F.dir === "fr" ? "en" : "fr";
      box.innerHTML = `<p class="cnt">${k + 1} of ${set.length}<span>${esc(w.tp || w.th)}</span></p><button class="flip" id="fl" aria-label="Flashcard. Press to flip."><span class="in"><span class="f" lang="${la}">${esc(a)}</span><span class="f bk" lang="${lb}" aria-hidden="true">${esc(b)}</span></span></button><p class="why ctr" id="tip" role="status">Click the card to flip it, as many times as you like.</p>
        <div class="two2 pair"><button class="big" id="no">Still learning</button><button class="big go" id="yes">I know it</button></div><div class="row mid"><button id="bk" ${k ? "" : "disabled"}>Previous card</button><button id="hr">Hear it</button><button id="sh">Shuffle the rest</button></div><p class="why ctr keysTip">Keyboard: space flips, left arrow is still learning, right arrow is I know it.</p>`;
      busy = false;
      $("#fl").onclick = () => { const on = $("#fl").classList.toggle("on"); $$(".f", box).forEach((x, i) => x.setAttribute("aria-hidden", on ? i === 0 : i === 1)); $("#tip").textContent = on ? b : a; $("#tip").classList.add("sr"); };
      $("#no").onclick = () => rate("l"); $("#yes").onclick = () => rate("k"); $("#hr").onclick = () => say(w.fr, $("#tip"));
      $("#bk").onclick = back; $("#sh").onclick = () => { set = [...set.slice(0, k), ...shuffle(set.slice(k))]; show(); };
    };
    const rate = s => { if (busy) return; busy = true; const w = set[k]; before[k] = S.cards[w.fr]; mark(w, s); if (s === "k") gain(1); k++; show(); };
    const back = () => { if (!k) return; k--; const w = set[k]; if (before[k]) S.cards[w.fr] = { ...before[k], t: Date.now() }; else S.cards[w.fr] = { b: 0, s: "n", t: Date.now() }; save(); show(); };
    keys(e => { if (k >= set.length) return; if (e.key === " " && e.target.id !== "fl" && e.target.tagName !== "BUTTON") { e.preventDefault(); $("#fl").click(); } else if (e.key === "ArrowLeft") rate("l"); else if (e.key === "ArrowRight") rate("k"); });
    show();
  },
  quiz(set, box, bar) {
    let k = 0, right = 0;
    const show = () => {
      bar(k / set.length); if (k >= set.length) return ending("quiz", set, `${right} of ${set.length} correct`);
      const w = set[k], q = F.dir === "fr" ? "fr" : "en", an = q === "fr" ? "en" : "fr", ops = shuffle([w, ...others(w, 3)]);
      box.innerHTML = `<p class="cnt">${k + 1} of ${set.length}<span>${esc(w.tp || w.th)}</span></p><p class="ask" lang="${q}">${esc(w[q])}</p><div class="opts wide">${ops.map((o, i) => `<button data-i="${i}" lang="${an}">${esc(o[an])}</button>`).join("")}</div><div class="row mid"><span id="m" role="status"></span><button class="go" id="nx" hidden>Next</button></div>`;
      $$("[data-i]", box).forEach(b => b.onclick = () => { const ok = ops[b.dataset.i] === w; $$("[data-i]", box).forEach(x => { x.disabled = true; if (ops[x.dataset.i] === w) x.className = "ok"; }); if (!ok) b.className = "no"; else right++; result(w, ok); $("#m").textContent = ok ? "Correct." : "Added to still learning."; k++; $("#nx").hidden = false; $("#nx").focus(); });
      $("#nx").onclick = show;
    };
    show();
  },
  type(set, box, bar) { typed("type", set, box, bar); },
  listen(set, box, bar) { typed("listen", set, box, bar); },
  match(set, box, bar) {
    const seen = new Set(), pool = [...set, ...shuffle(allWords())].filter(w => !seen.has(w.fr) && !seen.has(w.en) && seen.add(w.fr) && seen.add(w.en)).slice(0, 6);
    const tiles = shuffle(pool.flatMap((w, n) => [[w.fr, n, "fr"], [w.en, n, "en"]])); let a = null, left = 6, miss = 0, s = 0;
    box.innerHTML = `<p class="cnt"><b class="time" id="tm">0:00</b><span id="mm" role="status">Pick a word, then its meaning.</span></p><div class="match">${tiles.map(t => `<button data-n="${t[1]}" lang="${t[2]}">${esc(t[0])}</button>`).join("")}</div>`;
    const id = every(1000, () => $("#tm").textContent = mmss(++s)), bad = new Set();
    $$(".match button").forEach(b => b.onclick = () => { if (!a) { a = b; b.setAttribute("aria-pressed", true); return; } a.setAttribute("aria-pressed", false); if (a === b) { a = null; return; }
      if (a.dataset.n === b.dataset.n) { const n = a.dataset.n; a.classList.add("gone"); b.classList.add("gone"); result(pool[n], !bad.has(n)); $("#mm").textContent = "Bien !"; bar((6 - --left) / 6); if (!left) { clearInterval(id); ending("match", pool, `Finished in ${mmss(s)}`, `<p class="ctr">${miss} ${miss === 1 ? "miss" : "misses"}</p>`); } }
      else { miss++; bad.add(a.dataset.n); bad.add(b.dataset.n); $("#mm").textContent = "Not a pair. Try again."; } a = null; });
  },
  sprint(set, box, bar) {
    let i = 0, score = 0, tot = 0, cur, on = true; const used = new Map();
    box.innerHTML = `<p class="cnt"><b class="time" id="tm"></b><span id="sc">Score: 0</span></p><p class="ask" id="q1" lang="fr"></p><p class="ask sub" id="q2"></p><div class="two2 pair"><button class="big" id="fa">False</button><button class="big go" id="tr">True</button></div><p id="m" class="ctr" role="status"></p>`;
    const next = () => { const w = set[i++ % set.length], t = Math.random() < .5; cur = { w, t }; $("#q1").textContent = w.fr; $("#q2").textContent = t ? w.en : others(w, 1)[0].en; };
    const go = v => { if (!on) return; const ok = v === cur.t; tot++; if (ok) score++; $("#m").textContent = ok ? "Correct." : `${cur.w.fr} means ${cur.w.en}.`; $("#sc").textContent = "Score: " + score; used.set(cur.w.fr, cur.w); result(cur.w, ok); next(); };
    $("#tr").onclick = () => go(true); $("#fa").onclick = () => go(false); keys(e => { if (e.key === "ArrowLeft") go(false); if (e.key === "ArrowRight") go(true); });
    timer($("#tm"), 60, () => { on = false; bar(1); ending("sprint", used.size ? [...used.values()] : set, `${score} correct in 60 seconds`, `<p class="ctr">${tot} answered</p>`); }); next();
  }
};
function typed(mode, set, box, bar) {
  let k = 0, right = 0; const cut = s => bare(s).replace(/^(le |la |les |un |une |l'|se |s')/, "");
  const show = () => {
    bar(k / set.length); if (k >= set.length) return ending(mode, set, `${right} of ${set.length} correct`);
    const w = set[k], L = mode === "listen"; let done = false;
    box.innerHTML = `<p class="cnt">${k + 1} of ${set.length}<span>${esc(w.tp || w.th)}</span></p>${L ? `<div class="mid row" style="margin:40px 0"><button class="big go" id="hr">Play the word</button></div>` : `<p class="ask">${esc(w.en)}</p>`}<form id="fm" class="row"><input id="x" lang="fr" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer in French" placeholder="In French"><button class="go" id="ok">Check</button></form><div class="keys">${[..."éèêàçùîôûœ"].map(c => `<button type="button" data-ch="${c}">${c}</button>`).join("")}</div><div class="row mid"><button id="hint">${L ? "Show the meaning" : "Show the first letters"}</button><button id="skip">I don't know</button></div><p id="m" class="ctr" role="status"></p>`;
    const x = $("#x"); x.focus({ preventScroll: true });
    $$("[data-ch]", box).forEach(b => b.onclick = () => { x.setRangeText(b.dataset.ch, x.selectionStart, x.selectionEnd, "end"); x.focus(); });
    if (L) $("#hr").onclick = () => { say(w.fr, $("#m")); x.focus(); };
    $("#hint").onclick = () => { $("#m").textContent = L ? w.en : w.fr.slice(0, w.fr.search(/[ ']/) + 3) + "…"; x.focus(); };
    const end = v => { done = true; const same = [w, ...(L ? [] : allWords().filter(o => o.en === w.en))], ok = same.some(o => cut(o.fr) === cut(v)), exact = same.some(o => norm(o.fr) === norm(v));
      if (ok) right++; result(w, ok); k++; x.readOnly = true; $("#hint").hidden = $("#skip").hidden = true; $("#ok").textContent = "Next"; $("#ok").focus();
      $("#m").innerHTML = `${ok ? exact ? "Correct." : "Correct, but check the article and accents." : "Added to still learning."} <b lang="fr">${esc(w.fr)}</b>: ${esc(w.en)}`; };
    $("#skip").onclick = () => end(""); $("#fm").onsubmit = e => { e.preventDefault(); if (done) show(); else if (x.value.trim()) end(x.value); };
  };
  show();
}
