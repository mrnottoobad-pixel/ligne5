// ---------- Examens: full practice sets, custom practice and score reports ----------
// S.exams[time] = finished result. S.qs[question id] = { ok, t } latest answer. The exam in progress stays in this browser.
const XKEY = "ligne5-x";
let X = null;
try { X = JSON.parse(localStorage.getItem(XKEY) || "null"); } catch (e) {}
const saveX = () => { try { X ? localStorage.setItem(XKEY, JSON.stringify(X)) : localStorage.removeItem(XKEY); } catch (e) {} };
const SRC = {}; SETS.forEach(s => { s.L.forEach(r => SRC[r.id] = { ...r, skill: "Listening" }); s.R.forEach(r => SRC[r.id] = { ...r, skill: "Reading" }); });
const SIX = [...new Set(Object.values(SRC).map(r => r.theme))].sort();
const flat = ids => ids.flatMap(id => SRC[id].qs.map((q, i) => ({ id: id + ":" + i, src: id, q })));
const missed = () => Object.keys(SRC).filter(id => SRC[id].qs.some((_, i) => S.qs[id + ":" + i] && !S.qs[id + ":" + i].ok));

function begin(title, parts, study, extra) {
  X = { title, study, pi: 0, i: 0, ans: {}, flag: {}, plays: {}, ord: {}, parts: parts.map(p => ({ name: p.name, ids: p.ids, secs: Math.round(p.secs * extra) })) };
  X.parts.forEach(p => flat(p.ids).forEach(q => X.ord[q.id] = shuffle([1, 2, 3, 4]))); X.left = X.parts[0].secs; saveX(); sit();
}
const partL = ids => ({ name: "Listening", ids, secs: flat(ids).length * 96 }), partR = ids => ({ name: "Reading", ids, secs: flat(ids).length * 80 });

V.examens = () => {
  const res = Object.values(S.exams).filter(r => r.n).sort((a, b) => b.t - a.t), by = {};
  for (const id in SRC) SRC[id].qs.forEach((_, i) => { const a = S.qs[id + ":" + i]; if (a) for (const k of [SRC[id].skill, SRC[id].theme]) { by[k] = by[k] || [0, 0]; by[k][1]++; if (a.ok) by[k][0]++; } });
  const bars = keys => keys.filter(k => by[k]).map(k => meter(k, by[k])).join("");
  app.innerHTML = `<div class="band head"><h1>Practice exams</h1><p>Multiple choice in the May 2027 format, with a timer, a score report and an explanation for every answer.</p></div>
  <div class="band">${X ? `<div class="tl resume"><div><h3>${esc(X.title)}</h3><span>In progress, ${mmss(X.left)} left in ${esc(X.parts[X.pi].name.toLowerCase())}</span></div><div class="row"><button class="go" id="res">Resume</button><button id="drop">Discard</button></div></div>` : ""}
    <div class="sets">${SETS.map((s, i) => { const b = res.filter(r => r.set === s.id && r.n === 55)[0]; return `<div class="tl setc"><h2>${s.name}</h2><p>${s.note}</p><p class="why">${b ? `Last full score: ${b.r} of 55` : "Not taken yet"}</p><button class="go" data-s="${i}" data-p="LR">Full exam: 55 questions, 80 min</button><div class="two2"><button data-s="${i}" data-p="L">Listening, 40 min</button><button data-s="${i}" data-p="R">Reading, 40 min</button></div></div>`; }).join("")}</div>
    <div class="form" style="max-width:280px"><div><label for="ext">Time allowed</label><select id="ext"><option value="1">Standard time</option><option value="1.5">Time and a half</option><option value="2">Double time</option></select></div></div></div>
  <div class="band tile"><h2>Build your own practice</h2><p>Practice one skill or theme at a time. Questions come in sets around a passage or recording, as on the exam.</p>
    <div class="form"><div><label for="bs">Skill</label><select id="bs"><option value="">Both skills</option><option>Reading</option><option>Listening</option></select></div><div><label for="bt">Theme</label><select id="bt"><option value="">All themes</option>${SIX.map(t => `<option>${t}</option>`).join("")}</select></div>
    <div><label for="bw">Questions</label><select id="bw"><option value="">Any</option><option value="new">Not tried yet</option><option value="miss">Sets with a miss</option></select></div><div><label for="bn">Length</label><select id="bn"><option value="1">1 set (5 questions)</option><option value="2" selected>2 sets (10 questions)</option><option value="4">4 sets (20 questions)</option><option value="99">Everything that matches</option></select></div>
    <div><label for="bm">Answers</label><select id="bm"><option value="1">Check as I go</option><option value="">Score at the end</option></select></div></div>
    <div class="row" style="margin-top:20px"><button class="go" id="bg">Start practice</button><span id="bc" role="status"></span></div></div>
  <div class="band"><h2>Your results</h2>${res.length ? `<div class="two"><div><h3>By skill and theme</h3>${bars(["Listening", "Reading"])}<div style="height:14px"></div>${bars(SIX)}</div><div><h3>Recent attempts</h3>${res.slice(0, 8).map(r => `<div class="att"><span>${esc(r.name)}<small>${new Date(r.t).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</small></span><b>${r.r} of ${r.n}</b></div>`).join("")}</div></div>` : "<p>Finish a set to see your score by skill and theme.</p>"}</div>
  <div class="band tile"><h2>Official released questions</h2><p>The College Board publishes real free-response questions, audio scripts and scoring guidelines from 2024 to 2026. They belong to the College Board, so they're linked here instead of copied.</p><p>Those exams used the older format. The argumentative essay is still the most useful task to practice. Skip the email reply, conversation and cultural presentation. For official multiple choice in the new format, ask your teacher about the practice exam in AP Classroom.</p><div class="row"><a class="btn go" href="https://apcentral.collegeboard.org/courses/ap-french-language-and-culture/exam/past-exam-questions">Open released questions</a><a class="btn" href="#ecriture">Practice an essay here</a></div></div>`;
  if (X) { $("#res").onclick = sit; $("#drop").onclick = () => { X = null; saveX(); route(); }; }
  $$("[data-s]").forEach(b => b.onclick = () => { const s = SETS[b.dataset.s], p = b.dataset.p, parts = []; if (p.includes("L")) parts.push(partL(s.L.map(r => r.id))); if (p.includes("R")) parts.push(partR(s.R.map(r => r.id))); begin(s.name + (p === "LR" ? "" : p === "L" ? ": listening" : ": reading"), parts, false, +$("#ext").value); X.set = s.id; saveX(); });
  const pool = () => { const w = $("#bw").value, m = missed(); return Object.keys(SRC).filter(id => (!$("#bs").value || SRC[id].skill === $("#bs").value) && (!$("#bt").value || SRC[id].theme === $("#bt").value) && (!w || (w === "miss" ? m.includes(id) : !SRC[id].qs.some((_, i) => S.qs[id + ":" + i])))); };
  const cnt = () => { const n = pool().length; $("#bc").textContent = n ? n + (n === 1 ? " set matches." : " sets match.") : "Nothing matches. Change a filter."; $("#bg").disabled = !n; };
  ["#bs", "#bt", "#bw"].forEach(i => $(i).onchange = cnt); cnt();
  $("#bg").onclick = () => { const ids = shuffle(pool()).slice(0, +$("#bn").value), L = ids.filter(i => SRC[i].skill === "Listening"), R = ids.filter(i => SRC[i].skill === "Reading"), parts = []; if (L.length) parts.push(partL(L)); if (R.length) parts.push(partR(R)); begin("Custom practice", parts, !!$("#bm").value, 1); };
};
const meter = (k, [r, n]) => `<div class="mt"><span>${esc(k)}</span><b>${Math.round(100 * r / n)}%</b><i><u style="width:${100 * r / n}%"></u></i></div>`;

// ---------- taking an exam ----------
function sit() {
  reset(); const P = X.parts[X.pi], Q = flat(P.ids); let shown = null, playing = false;
  app.innerHTML = `<div class="xbar"><div><span><b>${esc(P.name)}</b><small>${esc(X.title)}${X.parts.length > 1 ? `, part ${X.pi + 1} of ${X.parts.length}` : ""}</small></span><span class="time" id="tm" aria-label="Time left"></span><span class="row"><button id="hide">Hide time</button><button id="quit">Save and exit</button></span></div></div>
    <div class="band xb" id="sess"><div class="two"><div id="src"></div><div id="qq"></div></div><div class="pal" id="pal" role="group" aria-label="Questions"></div><div class="row mid" id="sub"></div></div>`;
  scrollTo(0, 0);
  const tm = $("#tm"), tick = () => { tm.textContent = mmss(Math.max(0, X.left)); }; tick();
  every(1000, () => { X.left--; tick(); if (X.left % 5 === 0) saveX(); if (X.left <= 0) close(true); });
  $("#hide").onclick = e => { const h = tm.style.visibility === "hidden"; tm.style.visibility = h ? "" : "hidden"; e.target.textContent = h ? "Hide time" : "Show time"; };
  $("#quit").onclick = () => { saveX(); location.hash === "#examens" ? route() : location.hash = "examens"; };
  const source = id => {
    const r = SRC[id]; shown = id; hush();
    if (r.skill === "Reading") { $("#src").innerHTML = `<p class="why">${esc(r.kind)}</p><h2 lang="fr">${esc(r.title)}</h2><div class="text" lang="fr">${r.text.map(p => `<p>${esc(p)}</p>`).join("")}${r.table ? table(r.table) : ""}</div>`; return; }
    $("#src").innerHTML = `<p class="why">${esc(r.kind)}</p><h2 lang="fr">${esc(r.title)}</h2><p>${esc(r.intro)}</p><div class="aud"><button class="go big" id="pl">Play audio</button><p id="pm" role="status"></p></div><p class="why">Read the questions first. You can listen twice, and take notes on paper.</p><details id="tr" ${X.study ? "" : "hidden"}><summary>Transcript</summary><div class="text" lang="fr">${r.lines.map(l => `<p><b>${esc(l[0])} :</b> ${esc(l[1])}</p>`).join("")}</div></details>`;
    const left = () => 2 - (X.plays[id] || 0), lab = () => { if (!$("#pl") || shown !== id) return; $("#pl").disabled = playing || left() < 1; $("#pm").textContent = playing ? "Playing…" : left() ? left() + (left() > 1 ? " plays left" : " play left") : "No plays left"; }; lab();
    $("#pl").onclick = async () => { playing = true; lab(); let err = ""; try { if (await speak(r.lines)) { X.plays[id] = (X.plays[id] || 0) + 1; saveX(); } } catch (e) { err = e.message; } playing = false; lab(); if (err && shown === id && $("#tr")) { $("#pm").textContent = err; $("#tr").hidden = false; $("#tr").open = true; } };
  };
  const show = () => {
    const c = Q[X.i], a = X.ans[c.id], done = X.study && a; if (shown !== c.src) source(c.src);
    $("#qq").innerHTML = `<div class="row sp"><span class="why">Question ${X.i + 1} of ${Q.length}</span><button id="fg" aria-pressed="${!!X.flag[c.id]}">${X.flag[c.id] ? "Flagged" : "Flag"}</button></div><h3 lang="fr" class="xq">${esc(c.q[0])}</h3><div class="opts" lang="fr">${X.ord[c.id].map((k, n) => `<button data-k="${k}" class="${done ? k === 1 ? "ok" : k === a ? "no" : "" : k === a ? "sel" : ""}" aria-pressed="${k === a}" ${done ? "disabled" : ""}><b>${"ABCD"[n]}</b><span>${esc(c.q[k])}</span></button>`).join("")}</div><p class="why" role="status">${done ? (a === 1 ? "Correct. " : "Not quite. ") + esc(c.q[5]) : ""}</p><div class="row sp"><button id="pv" ${X.i ? "" : "disabled"}>Previous</button><button id="nx" class="go" ${X.i < Q.length - 1 ? "" : "hidden"}>Next</button></div>`;
    $$("[data-k]", $("#qq")).forEach(b => b.onclick = () => { X.ans[c.id] = +b.dataset.k; saveX(); show(); });
    $("#fg").onclick = () => { X.flag[c.id] = !X.flag[c.id]; saveX(); show(); }; $("#pv").onclick = () => go(X.i - 1); $("#nx").onclick = () => go(X.i + 1);
    $("#pal").innerHTML = Q.map((q, i) => `<button data-i="${i}" class="${i === X.i ? "cur" : ""} ${X.ans[q.id] ? "an" : ""} ${X.flag[q.id] ? "fl" : ""}" aria-label="Question ${i + 1}${X.ans[q.id] ? ", answered" : ""}${X.flag[q.id] ? ", flagged" : ""}">${i + 1}</button>`).join("");
    $$("[data-i]", $("#pal")).forEach(b => b.onclick = () => go(+b.dataset.i));
    const un = Q.filter(q => !X.ans[q.id]).length;
    $("#sub").innerHTML = `<button id="fin" class="${un ? "" : "go"}">Finish ${esc(P.name.toLowerCase())}</button><span id="fm"></span>`;
    $("#fin").onclick = e => { if (un && !e.target.dataset.sure) { e.target.dataset.sure = 1; e.target.textContent = "Finish anyway"; $("#fm").textContent = `${un} ${un === 1 ? "question is" : "questions are"} unanswered.`; return; } close(false); };
  };
  const go = i => { X.i = i; saveX(); show(); if (innerWidth < 821) $("#qq").scrollIntoView(); };
  const close = late => { reset();
    if (X.pi < X.parts.length - 1) { X.pi++; X.i = 0; X.left = X.parts[X.pi].secs; saveX(); app.innerHTML = `<div class="band sess fin"><h2>${late ? "Time's up for this part" : esc(P.name) + " finished"}</h2><p class="ctr">Next is ${esc(X.parts[X.pi].name.toLowerCase())}: ${flat(X.parts[X.pi].ids).length} questions in ${Math.round(X.parts[X.pi].secs / 60)} minutes. The timer starts when you continue.</p><div class="row mid"><button class="go big" id="ct">Continue</button></div></div>`; $("#ct").onclick = sit; scrollTo(0, 0); }
    else report(); };
  show();
}

function report() {
  const x = X, Q = x.parts.flatMap(p => flat(p.ids)), by = {}, t = Date.now(); let r = 0;
  Q.forEach(q => { const ok = x.ans[q.id] === 1; if (ok) r++; S.qs[q.id] = { ok: ok ? 1 : 0, t }; for (const k of [SRC[q.src].skill, SRC[q.src].theme]) { by[k] = by[k] || [0, 0]; by[k][1]++; if (ok) by[k][0]++; } });
  S.exams[t] = { t, name: x.title, set: x.set || "", r, n: Q.length }; gain(r * 2); X = null; saveX();
  const ths = SIX.filter(k => by[k]), low = [...ths].sort((a, b) => by[a][0] / by[a][1] - by[b][0] / by[b][1])[0], wrong = Q.length - r;
  app.innerHTML = `<div class="band"><div class="score"><b class="num">${r}<small> of ${Q.length}</small></b><h2>${esc(x.title)}</h2><p>${wrong && ths.length > 1 ? `Your lowest theme was ${low.toLowerCase()}.` : wrong ? "Review what you missed below." : "Every answer correct."} This is a practice percentage, not a predicted AP score.</p></div>
    <div class="two"><div><h3>By skill</h3>${["Listening", "Reading"].filter(k => by[k]).map(k => meter(k, by[k])).join("")}</div><div><h3>By theme</h3>${ths.map(k => meter(k, by[k])).join("")}</div></div><div class="row mid"><a class="btn go" href="#examens" id="bk">Back to practice exams</a></div></div>
    <div class="band tile"><div class="row sp"><h2>Review your answers</h2><div class="row" role="group" aria-label="Show"><button data-v="miss" aria-pressed="${!!wrong}">Missed (${wrong})</button><button data-v="all" aria-pressed="${!wrong}">All (${Q.length})</button></div></div><div id="rv"></div></div>`;
  scrollTo(0, 0); $("#bk").onclick = e => { e.preventDefault(); route(); };
  const list = v => { let last = ""; $("#rv").innerHTML = Q.filter(q => v === "all" || x.ans[q.id] !== 1).map(q => { const s = SRC[q.src], a = x.ans[q.id], hd = last === q.src ? "" : `<h3 class="rh" lang="fr">${esc(s.title)}</h3><details><summary>${s.skill === "Reading" ? "Passage" : "Transcript"}</summary><div class="text" lang="fr">${s.text ? s.text.map(p => `<p>${esc(p)}</p>`).join("") + (s.table ? table(s.table) : "") : s.lines.map(l => `<p><b>${esc(l[0])} :</b> ${esc(l[1])}</p>`).join("")}</div></details>`; last = q.src;
    return hd + `<div class="note"><b lang="fr">${esc(q.q[0])}</b><p lang="fr">${a === 1 ? `<ins>${esc(q.q[1])}</ins>` : `${a ? `<del>${esc(q.q[a])}</del>` : "<del>No answer</del>"}<br><ins>${esc(q.q[1])}</ins>`}</p><p class="why">${esc(q.q[5])}</p></div>`; }).join("") || "<p>Nothing missed.</p>"; };
  $$("[data-v]").forEach(b => b.onclick = () => { $$("[data-v]").forEach(y => y.setAttribute("aria-pressed", y === b)); list(b.dataset.v); }); list(wrong ? "miss" : "all");
}
