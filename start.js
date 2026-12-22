// ---------- start (loaded last) ----------
{
  const hot = window.claude && claude.hot;
  if (hot && hot.snapshot) hot.snapshot(() => ({ S }));
  const start = d => { if (d && d.S) S = merge(S, d.S); migrate(); route(); };
  if (hot && hot.ready) hot.ready(start); else start(hot && hot.data);
}
