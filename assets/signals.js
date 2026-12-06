(function () {
    var PAGE = 50;
    var BLURB = {
      learn: 'Courses, lectures, textbooks and learning paths for AI, machine learning and LLMs.',
      edu: 'How AI is changing schools and universities: classrooms, tutors, assessment, cheating and policy.'
    };
    var state = { tab: location.hash === '#education' ? 'edu' : 'learn', q: '', year: '', sort: 'points', shown: PAGE };
    var items = [];
    var $ = function (id) { return document.getElementById(id); };
    var fmt = new Intl.NumberFormat('en-GB');

    function el(tag, cls, text) {
      var e = document.createElement(tag);
      if (cls) e.className = cls;
      if (text != null) e.textContent = text;
      return e;
    }

    function row(it) {
      var hn = 'https://news.ycombinator.com/item?id=' + encodeURIComponent(it.id);
      var li = el('li');
      var a = el('a', 't', it.title);
      a.href = /^https?:\/\//.test(it.url) ? it.url : hn;
      a.rel = 'noopener noreferrer';
      li.appendChild(a);
      var m = el('div', 'm');
      m.appendChild(document.createTextNode((it.domain || 'news.ycombinator.com') + ' · ' + it.date + ' · ' +
        fmt.format(it.points) + (it.points === 1 ? ' point' : ' points') + ' · '));
      var d = el('a', null, fmt.format(it.comments) + (it.comments === 1 ? ' comment' : ' comments'));
      d.href = hn; d.rel = 'noopener noreferrer';
      m.appendChild(d);
      li.appendChild(m);
      return li;
    }

    function matches() {
      var words = state.q.toLowerCase().split(/\s+/).filter(Boolean);
      var out = items.filter(function (it) {
        if (it.tab !== state.tab) return false;
        if (state.year && it.date.slice(0, 4) !== state.year) return false;
        return words.every(function (w) { return it.hay.indexOf(w) !== -1; });
      });
      var key = state.sort;
      out.sort(function (a, b) {
        if (key === 'date') return a.date < b.date ? 1 : a.date > b.date ? -1 : b.points - a.points;
        return b[key] - a[key] || (a.date < b.date ? 1 : -1);
      });
      return out;
    }

    function render() {
      var found = matches();
      var list = $('res-list');
      list.textContent = '';
      found.slice(0, state.shown).forEach(function (it) { list.appendChild(row(it)); });
      if (!found.length) list.appendChild(el('li', 'res-empty', 'No stories match. Try a different search or year.'));
      $('res-count').textContent = found.length
        ? 'Showing ' + fmt.format(Math.min(state.shown, found.length)) + ' of ' + fmt.format(found.length) + ' stories'
        : '0 stories';
      $('res-more').hidden = found.length <= state.shown;
      $('res-blurb').textContent = BLURB[state.tab];
      ['learn', 'edu'].forEach(function (t) {
        var on = t === state.tab, b = $('tab-' + t);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
        b.tabIndex = on ? 0 : -1;
      });
      $('res-panel').setAttribute('aria-labelledby', 'tab-' + state.tab);
    }

    function setTab(tab, focus) {
      state.tab = tab; state.shown = PAGE;
      try { history.replaceState(null, '', tab === 'edu' ? '#education' : '#learning'); } catch (e) {}
      render();
      if (focus) $('tab-' + tab).focus();
    }

    ['learn', 'edu'].forEach(function (t) {
      $('tab-' + t).addEventListener('click', function () { setTab(t); });
      $('tab-' + t).addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); setTab(t === 'learn' ? 'edu' : 'learn', true); }
      });
    });
    $('res-q').addEventListener('input', function (e) { state.q = e.target.value; state.shown = PAGE; render(); });
    $('res-year').addEventListener('change', function (e) { state.year = e.target.value; state.shown = PAGE; render(); });
    $('res-sort').addEventListener('change', function (e) { state.sort = e.target.value; state.shown = PAGE; render(); });
    $('res-more').addEventListener('click', function () { state.shown += PAGE; render(); });

    fetch(new URL('../resources-data.json', document.currentScript.src)).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    }).then(function (data) {
      items = data.items.map(function (r) {
        return { id: r[0], title: r[1], url: r[2], domain: r[3], date: r[4], points: r[5], comments: r[6], tab: r[7],
                 hay: (r[1] + ' ' + r[3]).toLowerCase() };
      });
      var years = {};
      items.forEach(function (it) { years[it.date.slice(0, 4)] = 1; });
      Object.keys(years).sort().reverse().forEach(function (y) {
        var o = el('option', null, y); o.value = y; $('res-year').appendChild(o);
      });
      ['learn', 'edu'].forEach(function (t) {
        $('n-' + t).textContent = fmt.format(items.filter(function (it) { return it.tab === t; }).length);
      });
      $('res-note').textContent = 'Collected from the Hacker News Search API and reviewed for relevance. ' +
        'Points and comment counts are a snapshot from ' + data.updated + '. Inclusion is not an endorsement.';
      render();
    }).catch(function () {
      $('res-count').textContent = 'The collection could not be loaded. Please try again later.';
    });
  })();
