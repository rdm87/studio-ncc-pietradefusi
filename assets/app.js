/* App di studio – prova orale NCC Pietradefusi 2026. Nessuna dipendenza, dati in DB (data-*.js). */
(function () {
  'use strict';
  var DB = window.DB;
  var EXAM = new Date('2026-12-17T09:00:00');
  var KEY = 'ncc26-v1';
  var app = document.getElementById('app');

  // ---------- stato persistente ----------
  var S = load();
  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s) return s; } catch (e) {}
    return { tasks: {}, q: {}, o: {}, sims: [] };
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  // ---------- utilità ----------
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function mat(id) { for (var i = 0; i < DB.materie.length; i++) if (DB.materie[i].id === id) return DB.materie[i]; return null; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function ymd(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function todayStr() { return ymd(new Date()); }
  function fmtDay(s) {
    var d = new Date(s + 'T12:00:00');
    return d.toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' });
  }
  function matTag(id) { var m = mat(id); return m ? '<span class="badge" style="--c:' + m.color + '"><span class="mat-dot" style="--c:' + m.color + '"></span>' + esc(m.short) + '</span>' : ''; }
  function setNav(h) {
    var links = document.querySelectorAll('nav a');
    for (var i = 0; i < links.length; i++) {
      var base = links[i].getAttribute('href').split('/')[0];
      links[i].classList.toggle('active', h.split('/')[0] === base);
    }
  }
  function qAcc(filter) {
    var ok = 0, ko = 0, seen = 0;
    DB.quiz.forEach(function (q) {
      if (filter && q.m !== filter) return;
      var st = S.q[q.id]; if (!st) return;
      seen++; ok += st.ok; ko += st.ko;
    });
    return { ok: ok, ko: ko, seen: seen, pct: ok + ko ? Math.round(ok * 100 / (ok + ko)) : null };
  }
  function allTasks() { var n = 0; DB.piano.forEach(function (d) { n += d.blocchi.length; }); return n; }
  function doneTasks() { var n = 0; DB.piano.forEach(function (d, di) { d.blocchi.forEach(function (b, bi) { if (S.tasks[di + '-' + bi]) n++; }); }); return n; }

  // ---------- router ----------
  function route() {
    var h = (location.hash || '#home').slice(1);
    var parts = h.split('/');
    setNav('#' + h);
    document.getElementById('nav').classList.remove('open');
    stopTimer();
    var v = parts[0];
    if (v === 'piano') viewPiano();
    else if (v === 'studio') parts[1] ? viewScheda(parts[1]) : viewStudio();
    else if (v === 'quiz') viewQuizSetup(parts[1]);
    else if (v === 'orale') viewOrale(parts[1]);
    else if (v === 'simulazione') viewSimSetup();
    else if (v === 'info') viewInfo();
    else viewHome();
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  // un link all'indirizzo già aperto (es. "Fine" a fine simulazione) non genera hashchange: ridisegna comunque
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (a && a.getAttribute('href') === (location.hash || '#home')) { e.preventDefault(); route(); }
  });
  document.getElementById('menuBtn').addEventListener('click', function () {
    var n = document.getElementById('nav'); n.classList.toggle('open');
    this.setAttribute('aria-expanded', n.classList.contains('open'));
  });

  // ---------- HOME ----------
  function viewHome() {
    var now = new Date();
    var ms = EXAM - now;
    var days = Math.max(0, Math.ceil(ms / 86400000));
    var tot = allTasks(), done = doneTasks();
    var today = todayStr();
    var di = -1;
    DB.piano.forEach(function (d, i) { if (d.data === today) di = i; });
    if (di < 0) { for (var i = 0; i < DB.piano.length; i++) if (DB.piano[i].data > today) { di = i; break; } }
    var h = '<h1>Preparazione alla prova orale NCC</h1>';
    h += '<div class="card"><div class="countdown"><span class="big">' + (ms > 0 ? days : 0) + '</span><span>' +
      (ms > 0 ? (days === 1 ? 'giorno' : 'giorni') + ' alla prova orale – <strong>giovedì 17 dicembre 2026, ore 9:00</strong>, sede del Comune di Pietradefusi' : 'La prova orale è iniziata. In bocca al lupo!') +
      '</span></div>' +
      '<p class="small muted">Se i candidati sono molti la prova prosegue nei giorni successivi, nell\'ordine della graduatoria: prepararsi comunque per il 17.</p>' +
      '<div class="row"><span class="small">Piano completato: ' + done + '/' + tot + '</span></div><div class="bar"><i style="width:' + (tot ? Math.round(done * 100 / tot) : 0) + '%"></i></div></div>';
    if (di >= 0) {
      var d = DB.piano[di];
      h += '<h2>' + (d.data === today ? 'Oggi' : 'Prossimo giorno di studio') + ': ' + esc(fmtDay(d.data)) + '</h2>';
      h += dayCard(d, di, true);
    }
    h += '<h2>Le 4 materie della prova (art. 6 del bando)</h2><div class="grid">';
    DB.materie.forEach(function (m) {
      var a = qAcc(m.id);
      h += '<a class="tile" style="--c:' + m.color + '" href="#studio/' + m.id + '"><h3>' + esc(m.nome) + '</h3><div class="small muted">' + esc(m.descr) + '</div>' +
        '<div class="small" style="margin-top:6px">Quiz: ' + (a.pct === null ? 'non ancora fatti' : a.pct + '% corrette (' + a.seen + ' domande viste)') + '</div></a>';
    });
    h += '</div>';
    h += '<h2>Come si calcola il punteggio</h2><div class="card small">Titoli: max 12 punti (già assegnati in graduatoria provvisoria). <strong>Prova orale: max 18 punti.</strong> Totale max 30. ' +
      'La prova orale è quindi la parte decisiva: i primi in graduatoria per titoli hanno 10 punti.</div>';
    app.innerHTML = h;
    bindTasks();
  }

  // ---------- PIANO ----------
  function dayCard(d, di, open) {
    var today = todayStr();
    var cls = d.data === today ? 'today' : (d.data < today ? 'past' : '');
    var n = d.blocchi.length, k = 0;
    d.blocchi.forEach(function (b, bi) { if (S.tasks[di + '-' + bi]) k++; });
    var h = '<div class="card day ' + cls + '" id="g' + di + '"><div class="row"><h3>' + esc(fmtDay(d.data)) + ' – ' + esc(d.titolo) + '</h3>' +
      (d.data === today ? '<span class="badge today">oggi</span>' : '') + (k === n ? '<span class="badge done">completato</span>' : '<span class="badge">' + k + '/' + n + '</span>') + '</div>';
    if (d.nota) h += '<p class="small muted">' + d.nota + '</p>';
    d.blocchi.forEach(function (b, bi) {
      var id = di + '-' + bi, done = !!S.tasks[id];
      h += '<label class="task' + (done ? ' done' : '') + '"><input type="checkbox" data-task="' + id + '"' + (done ? ' checked' : '') + '>' +
        '<span class="t">' + esc(b.t) + '</span><span class="txt">' + b.txt + (b.link ? ' <a href="' + b.link + '">→ apri</a>' : '') + '</span></label>';
    });
    return h + '</div>';
  }
  function bindTasks() {
    var boxes = app.querySelectorAll('input[data-task]');
    for (var i = 0; i < boxes.length; i++) boxes[i].addEventListener('change', function () {
      S.tasks[this.getAttribute('data-task')] = this.checked; save();
      this.parentNode.classList.toggle('done', this.checked);
    });
  }
  function viewPiano() {
    var h = '<h1>Piano di studio (6 → 16 dicembre)</h1>' +
      '<p class="muted">Circa 8 ore al giorno, in blocchi con pause. Spunta le attività man mano: i progressi restano salvati su questo dispositivo. ' +
      'Il piano mette prima il Regolamento comunale (materia sicura e "locale"), poi Codice della strada e territorio, con l\'inglese ogni giorno e simulazioni negli ultimi due giorni.</p>';
    h += '<div class="note small"><strong>Regola d\'oro:</strong> dopo ogni blocco di studio fai il quiz della materia e ripeti <em>a voce alta</em> 3 domande orali. All\'esame dovrai parlare, non barrare caselle.</div>';
    DB.piano.forEach(function (d, di) { h += dayCard(d, di); });
    app.innerHTML = h;
    bindTasks();
    var t = document.querySelector('.day.today'); if (t) t.scrollIntoView({ block: 'start' });
  }

  // ---------- STUDIO ----------
  function viewStudio() {
    var h = '<h1>Schede di studio</h1><p class="muted">Una scheda per materia, con i riferimenti alle fonti. Le materie seguono l\'art. 6 del bando.</p><div class="grid">';
    DB.materie.forEach(function (m) {
      h += '<a class="tile" style="--c:' + m.color + '" href="#studio/' + m.id + '"><h3>' + esc(m.nome) + '</h3><div class="small muted">' + esc(m.descr) + '</div>' +
        '<div class="small" style="margin-top:6px">' + (DB.schede[m.id] || []).length + ' sezioni · ' + DB.quiz.filter(function (q) { return q.m === m.id; }).length + ' quiz · ' +
        DB.orale.filter(function (q) { return q.m === m.id; }).length + ' domande orali</div></a>';
    });
    app.innerHTML = h + '</div>';
  }
  function viewScheda(id) {
    var m = mat(id); if (!m) return viewStudio();
    var secs = DB.schede[id] || [];
    var h = '<p><a href="#studio">← Tutte le materie</a></p><h1 style="color:' + m.color + '">' + esc(m.nome) + '</h1>';
    h += '<p class="muted">' + esc(m.bando) + '</p>';
    h += '<div class="row"><a class="btn" href="#quiz/' + id + '">Quiz su questa materia</a><a class="btn ghost" href="#orale/' + id + '">Domande orali</a></div>';
    h += '<div class="card toc"><strong>Indice</strong>';
    secs.forEach(function (s, i) { h += '<a href="javascript:void(0)" data-goto="s' + i + '">' + (i + 1) + '. ' + esc(s.titolo) + '</a>'; });
    h += '</div><div class="scheda">';
    secs.forEach(function (s, i) { h += '<section id="s' + i + '"><h2>' + (i + 1) + '. ' + esc(s.titolo) + '</h2>' + s.html + '</section>'; });
    h += '</div><div class="row" style="margin-top:20px"><a class="btn" href="#quiz/' + id + '">Fai il quiz</a><a class="btn ghost" href="#orale/' + id + '">Domande orali</a></div>';
    app.innerHTML = h;
    var gl = app.querySelectorAll('[data-goto]');
    for (var i = 0; i < gl.length; i++) gl[i].addEventListener('click', function () { document.getElementById(this.getAttribute('data-goto')).scrollIntoView(); });
  }

  // ---------- QUIZ ----------
  function viewQuizSetup(pre) {
    var h = '<h1>Quiz a risposta multipla</h1><p class="muted">Risposta immediata con spiegazione. Le statistiche si accumulano: usa "Solo errori" per ripassare le domande sbagliate.</p>';
    h += '<div class="card"><div class="row"><label>Materia <select id="qm"><option value="">Tutte le materie</option>';
    DB.materie.forEach(function (m) { h += '<option value="' + m.id + '"' + (pre === m.id ? ' selected' : '') + '>' + esc(m.nome) + '</option>'; });
    h += '</select></label><label>Domande <select id="qn"><option>10</option><option selected>20</option><option>40</option><option value="999">tutte</option></select></label>' +
      '<label>Modalità <select id="qmode"><option value="all">Tutte le domande</option><option value="new">Mai viste</option><option value="err">Solo errori</option></select></label></div>' +
      '<button class="btn" id="qstart">Inizia</button></div>';
    h += '<h2>Statistiche</h2><div class="card">';
    DB.materie.forEach(function (m) {
      var a = qAcc(m.id), tot = DB.quiz.filter(function (q) { return q.m === m.id; }).length;
      h += '<div class="stat"><span><span class="mat-dot" style="--c:' + m.color + '"></span>' + esc(m.nome) + '</span><span>' + a.seen + '/' + tot + ' viste · <span class="pill">' + (a.pct === null ? '–' : a.pct + '%') + '</span></span></div>';
    });
    h += '<div class="row" style="margin-top:10px"><button class="btn ghost sm" id="qreset">Azzera statistiche quiz</button></div></div>';
    app.innerHTML = h;
    document.getElementById('qstart').onclick = function () {
      var m = document.getElementById('qm').value, n = +document.getElementById('qn').value, mode = document.getElementById('qmode').value;
      var pool = DB.quiz.filter(function (q) {
        if (m && q.m !== m) return false;
        var st = S.q[q.id];
        if (mode === 'new') return !st;
        if (mode === 'err') return st && st.last === 0;
        return true;
      });
      if (!pool.length) { alertBox('Nessuna domanda per questi filtri.'); return; }
      runQuiz(shuffle(pool).slice(0, n), { titolo: m ? mat(m).nome : 'Tutte le materie' });
    };
    document.getElementById('qreset').onclick = function () {
      if (this.dataset.c) { S.q = {}; save(); viewQuizSetup(pre); } else { this.dataset.c = 1; this.textContent = 'Clicca di nuovo per confermare'; }
    };
  }
  function alertBox(msg) { var d = document.createElement('div'); d.className = 'card expl ko'; d.textContent = msg; app.appendChild(d); }

  function runQuiz(list, opt) {
    var i = 0, right = 0, answers = [];
    function show() {
      if (i >= list.length) return finish();
      var q = list[i];
      var order = shuffle(q.o.map(function (_, k) { return k; }));
      var h = '<p class="row"><a href="#quiz">← Esci</a><span class="muted small">' + esc(opt.titolo) + ' · domanda ' + (i + 1) + ' di ' + list.length + ' · corrette ' + right + '</span>' + (opt.timerHtml || '') + '</p>';
      h += '<div class="card">' + matTag(q.m) + '<div class="q">' + esc(q.q) + '</div>';
      order.forEach(function (k) { h += '<button class="opt" data-k="' + k + '">' + esc(q.o[k]) + '</button>'; });
      h += '<div id="ex"></div></div>';
      app.innerHTML = h;
      if (opt.onRender) opt.onRender();
      var bs = app.querySelectorAll('.opt');
      for (var b = 0; b < bs.length; b++) bs[b].onclick = function () {
        var k = +this.getAttribute('data-k'), ok = k === q.a;
        for (var c = 0; c < bs.length; c++) { bs[c].disabled = true; var kk = +bs[c].getAttribute('data-k'); if (kk === q.a) bs[c].classList.add('right'); else if (kk === k) bs[c].classList.add('wrong'); }
        if (ok) right++;
        var st = S.q[q.id] || { ok: 0, ko: 0, last: null };
        if (ok) st.ok++; else st.ko++; st.last = ok ? 1 : 0; S.q[q.id] = st; save();
        answers.push({ q: q, ok: ok });
        document.getElementById('ex').innerHTML = '<div class="expl ' + (ok ? 'ok' : 'ko') + '"><strong>' + (ok ? 'Corretto.' : 'Sbagliato.') + '</strong> ' + (q.e || '') +
          (q.f ? '<div class="src">Fonte: ' + esc(q.f) + '</div>' : '') + '</div><button class="btn" id="next">' + (i + 1 < list.length ? 'Avanti' : 'Risultato') + '</button>';
        document.getElementById('next').onclick = function () { i++; show(); };
        document.getElementById('next').focus();
      };
    }
    function finish() {
      if (opt.onFinish) return opt.onFinish(right, list.length, answers);
      var pct = Math.round(right * 100 / list.length);
      var h = '<h1>Risultato: ' + right + '/' + list.length + ' (' + pct + '%)</h1><div class="card">' + (pct >= 85 ? 'Ottimo, materia sotto controllo.' : pct >= 65 ? 'Buono: ripassa le domande sbagliate qui sotto.' : 'Da ripassare: rileggi la scheda e rifai il quiz in modalità "Solo errori".') + '</div>';
      var wrong = answers.filter(function (a) { return !a.ok; });
      if (wrong.length) {
        h += '<h2>Domande sbagliate</h2>';
        wrong.forEach(function (a) { h += '<div class="card">' + matTag(a.q.m) + '<div class="q">' + esc(a.q.q) + '</div><div class="expl ok"><strong>' + esc(a.q.o[a.q.a]) + '</strong><br>' + (a.q.e || '') + '</div></div>'; });
      }
      h += '<a class="btn" href="#quiz">Nuovo quiz</a>';
      app.innerHTML = h;
    }
    show();
  }

  // ---------- DOMANDE ORALI ----------
  function viewOrale(pre) {
    var h = '<h1>Domande orali con risposta modello</h1><p class="muted">Leggi la domanda, <strong>rispondi a voce alta</strong> (meglio se cronometrandoti: 1–2 minuti), poi apri la risposta modello e valutati onestamente.</p>';
    h += '<div class="card row"><label>Materia <select id="om"><option value="">Tutte</option>';
    DB.materie.forEach(function (m) { h += '<option value="' + m.id + '"' + (pre === m.id ? ' selected' : '') + '>' + esc(m.nome) + '</option>'; });
    h += '</select></label><label>Mostra <select id="of"><option value="all">Tutte</option><option value="todo">Da ripassare (non so / parziale / mai fatte)</option></select></label><button class="btn sm" id="orand">Una a caso</button></div><div id="olist"></div>';
    app.innerHTML = h;
    function list() {
      var m = document.getElementById('om').value, f = document.getElementById('of').value;
      var L = DB.orale.filter(function (q) { return (!m || q.m === m) && (f === 'all' || S.o[q.id] !== 'si'); });
      var out = '<p class="small muted">' + L.length + ' domande</p>';
      L.forEach(function (q) { out += oCard(q); });
      document.getElementById('olist').innerHTML = out; bindO();
    }
    document.getElementById('om').onchange = list;
    document.getElementById('of').onchange = list;
    document.getElementById('orand').onclick = function () {
      var m = document.getElementById('om').value;
      var L = DB.orale.filter(function (q) { return !m || q.m === m; });
      var q = L[Math.floor(Math.random() * L.length)];
      document.getElementById('olist').innerHTML = oCard(q); bindO();
    };
    list();
  }
  function oCard(q) {
    var st = S.o[q.id];
    var lab = st === 'si' ? '<span class="badge done">la so</span>' : st === 'parz' ? '<span class="badge today">parziale</span>' : st === 'no' ? '<span class="badge" style="background:var(--ko-bg);color:var(--ko)">non la so</span>' : '';
    return '<div class="card" data-oid="' + q.id + '">' + matTag(q.m) + lab + '<div class="q">' + esc(q.q) + '</div>' +
      '<details><summary>Mostra risposta modello</summary><div class="answer">' + q.r + '</div></details>' +
      '<div class="row small">Come è andata? <button class="btn sm ghost" data-v="si">La so</button><button class="btn sm ghost" data-v="parz">Parziale</button><button class="btn sm ghost" data-v="no">Non la so</button></div></div>';
  }
  function bindO() {
    var bs = app.querySelectorAll('[data-oid] [data-v]');
    for (var i = 0; i < bs.length; i++) bs[i].onclick = function () {
      var card = this.closest('[data-oid]'); S.o[card.getAttribute('data-oid')] = this.getAttribute('data-v'); save();
      this.textContent = '✓ ' + this.textContent;
    };
  }

  // ---------- SIMULAZIONE ----------
  var timerId = null;
  function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }
  function viewSimSetup() {
    var h = '<h1>Simulazione d\'esame</h1><p class="muted">Due parti: <strong>1)</strong> 30 quiz misti a tempo (20 minuti) per verificare le conoscenze; <strong>2)</strong> 4 domande orali estratte, una per materia, da esporre a voce (2 minuti ciascuna) – come davanti alla Commissione.</p>';
    h += '<div class="card"><h3>Simulazione casuale</h3><p class="small muted">Domande estratte a caso da tutte le materie: ogni volta è diversa.</p><button class="btn" id="simgo">Avvia simulazione casuale</button></div>';
    var tem = DB.simulazioni || [];
    if (tem.length) {
      h += '<h2>Simulazioni a tema</h2><p class="muted small">' + tem.length + ' simulazioni fisse, ognuna su argomenti diversi e senza domande in comune: fatte tutte, hai visto ' + tem.length * 30 + ' quiz e ' + tem.length * 4 + ' domande orali diverse.</p>';
      tem.forEach(function (t) {
        var fatte = S.sims.filter(function (s) { return s.id === t.id; });
        var last = fatte[fatte.length - 1];
        h += '<div class="card"><div class="row"><h3>Simulazione ' + esc(t.id) + ' – ' + esc(t.titolo) + '</h3>' +
          (last ? '<span class="badge done">fatta · ultima ' + last.r + '/' + last.n + '</span>' : '') + '</div>' +
          '<p class="small muted">' + esc(t.descr) + '</p><button class="btn" data-sim="' + esc(t.id) + '">Avvia simulazione ' + esc(t.id) + '</button></div>';
      });
    }
    if (S.sims.length) {
      h += '<h2>Simulazioni fatte</h2><div class="card">';
      S.sims.slice(-10).reverse().forEach(function (s) { h += '<div class="stat"><span>' + esc(s.d) + ' · ' + (s.id ? 'Simulazione ' + esc(s.id) : 'casuale') + '</span><span class="pill">' + s.r + '/' + s.n + ' (' + Math.round(s.r * 100 / s.n) + '%)</span></div>'; });
      h += '</div>';
    }
    app.innerHTML = h;
    document.getElementById('simgo').onclick = function () { startSim(); };
    var bs = app.querySelectorAll('[data-sim]');
    for (var i = 0; i < bs.length; i++) bs[i].onclick = function () {
      var id = this.getAttribute('data-sim');
      startSim(tem.filter(function (t) { return t.id === id; })[0]);
    };
  }
  function byIds(arr, ids) {
    var map = {}; arr.forEach(function (q) { map[q.id] = q; });
    return ids.map(function (id) { return map[id]; }).filter(Boolean);
  }
  function startSim(tema) {
    var list = [];
    if (tema) list = shuffle(byIds(DB.quiz, tema.quiz));
    else {
      var per = {}; DB.quiz.forEach(function (q) { (per[q.m] = per[q.m] || []).push(q); });
      var quota = { reg: 7, norm: 5, cds: 9, terr: 5, eng: 4 };
      Object.keys(quota).forEach(function (m) { list = list.concat(shuffle(per[m] || []).slice(0, quota[m])); });
      list = shuffle(list);
    }
    var end = Date.now() + 20 * 60000;
    runQuiz(list, {
      titolo: (tema ? 'Simulazione ' + tema.id : 'Simulazione casuale') + ' – parte 1',
      timerHtml: '<span class="timer" id="tm"></span>',
      onRender: function () {
        stopTimer();
        var tick = function () {
          var s = Math.max(0, Math.round((end - Date.now()) / 1000));
          var el = document.getElementById('tm'); if (el) el.textContent = Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2);
          if (s <= 0) { stopTimer(); var el2 = document.getElementById('tm'); if (el2) el2.textContent = 'tempo scaduto'; }
        };
        tick(); timerId = setInterval(tick, 1000);
      },
      onFinish: function (r, n) {
        stopTimer();
        var rec = { d: new Date().toLocaleString('it-IT'), r: r, n: n };
        if (tema) rec.id = tema.id;
        S.sims.push(rec); save();
        simOral(r, n, tema);
      }
    });
  }
  function simOral(r, n, tema) {
    var picks = tema ? byIds(DB.orale, tema.orale) :
      ['reg', 'cds', 'terr', 'eng'].map(function (m) { var L = DB.orale.filter(function (q) { return q.m === m; }); return L[Math.floor(Math.random() * L.length)]; }).filter(Boolean);
    var h = (tema ? '<p class="muted">Simulazione ' + esc(tema.id) + ' – ' + esc(tema.titolo) + '</p>' : '') + '<h1>Parte 1: ' + r + '/' + n + ' (' + Math.round(r * 100 / n) + '%)</h1><h2>Parte 2 – esposizione orale</h2><p class="muted">Per ogni domanda: avvia il timer, rispondi a voce per massimo 2 minuti, poi confronta con la risposta modello.</p>';
    picks.forEach(function (q, i) {
      h += '<div class="card">' + matTag(q.m) + '<div class="q">' + esc(q.q) + '</div><div class="row"><button class="btn sm" data-t="' + i + '">Avvia 2:00</button><span class="timer" id="t' + i + '"></span></div>' +
        '<details><summary>Risposta modello</summary><div class="answer">' + q.r + '</div></details></div>';
    });
    h += '<a class="btn" href="#simulazione">Fine</a>';
    app.innerHTML = h;
    var bs = app.querySelectorAll('[data-t]');
    for (var i = 0; i < bs.length; i++) bs[i].onclick = function () {
      stopTimer(); var el = document.getElementById('t' + this.getAttribute('data-t')); var end = Date.now() + 120000;
      timerId = setInterval(function () { var s = Math.max(0, Math.round((end - Date.now()) / 1000)); el.textContent = Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); if (!s) { stopTimer(); el.textContent = 'tempo!'; } }, 250);
    };
  }

  // ---------- INFO ----------
  function viewInfo() {
    app.innerHTML = DB.info;
    var li = document.getElementById('fonti-extra');
    if (li && DB.fonti && DB.fonti.length) {
      li.outerHTML = DB.fonti.map(function (f) { return '<li>' + esc(f[0]) + (f[1] ? ' – <a href="' + esc(f[1]) + '" target="_blank" rel="noopener">' + esc(f[1].replace(/^https?:\/\//, '').slice(0, 60)) + '</a>' : '') + '</li>'; }).join('');
    } else if (li) li.remove();
  }

  route();
})();
