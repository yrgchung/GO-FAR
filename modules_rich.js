/* Applies the expanded reading content: rebuilds each module as reading steps, then the interactive step(s), then a longer quiz from the bank. */
(function () {
  const C = id => window.COURSES.find(c => c.id === id), R = window.RICH, by = Object.fromEntries(window.QBANK.map(q => [q.id, q]));
  const quizFor = (key, n) => { const qs = ((window.QMOD || {})[key] || []).map(i => by[i]).filter(Boolean).sort((a, b) => a.lv - b.lv || (a.id > b.id ? 1 : -1)); const out = [], k = Math.min(n, qs.length);
    for (let i = 0; i < k; i++) out.push(qs[Math.floor(i * qs.length / k)]);
    return { type: 'quiz', title: 'Check your understanding', questions: out.map(q => ({ q: q.q, o: q.o, a: q.a, why: q.why })) }; };
  const NEW = { /* id: [course, title, level, minutes, after] */
    benign: ['eyelid', 'Benign eyelid and periocular lesions', 'Core', 20, 'infl'],
    recon: ['eyelid', 'Eyelid reconstruction, wound healing and grafts', 'Advanced', 35, 'tumour'],
    ltrauma: ['eyelid', 'Eyelid trauma and canalicular injury', 'Core', 25, 'recon'],
    opeds: ['orbit', 'Pediatric orbital lesions and vascular anomalies', 'Advanced', 25, 'otum'],
    socket: ['orbit', 'Anophthalmic socket, evisceration, enucleation and exenteration', 'Advanced', 30, 'osurg']
  };
  Object.entries(NEW).forEach(([id, [cid, title, level, minutes, after]]) => { const c = C(cid); if (c.modules.some(m => m.id === id)) return; const at = c.modules.findIndex(m => m.id === after); c.modules.splice(at < 0 ? c.modules.length : at + 1, 0, { id, title, level, minutes, steps: [] }); });
  Object.entries(R).forEach(([key, parts]) => {
    const [cid, mid] = key.split('/'), m = C(cid).modules.find(x => x.id === mid); if (!m) return;
    const inter = m.steps.filter(s => ['hotspot', 'tool', 'case'].includes(s.type));
    const reads = parts.map(x => ({ type: 'read', title: x.t, html: x.h }));
    const first = inter.filter(s => s.type === 'hotspot'), rest = inter.filter(s => s.type !== 'hotspot');
    m.steps = [...first, ...reads, ...rest, quizFor(key, 8)];
    const words = reads.reduce((n, s) => n + s.html.replace(/<[^>]+>/g, ' ').split(/\s+/).length, 0);
    m.minutes = Math.max(m.minutes || 0, Math.round(words / 160) + 5 + inter.length * 3);
  });
  const el = C('eyelid'); const oo = ['lid', 'eval', 'surgery', 'cong', 'ee', 'face', 'infl', 'benign', 'tumour', 'recon', 'ltrauma', 'bleph'];
  el.modules.sort((a, b) => oo.indexOf(a.id) - oo.indexOf(b.id));
  const ob = ['orbit', 'oinf', 'ted', 'oinfl', 'otum', 'opeds', 'trauma', 'osurg', 'socket']; C('orbit').modules.sort((a, b) => ob.indexOf(a.id) - ob.indexOf(b.id));
  C('lacrimal').tagline = 'Anatomy, evaluation of the watery eye, congenital and acquired obstruction, DCR and canalicular disease.';
  el.tagline = 'Anatomy, ptosis, malposition, congenital disease, facial palsy, inflammation, lesions, tumours, reconstruction, trauma and blepharoplasty.';
  C('orbit').tagline = 'Anatomy, infection, thyroid eye disease, inflammation, tumours, pediatric lesions, trauma, orbital surgery and the anophthalmic socket.';
})();
