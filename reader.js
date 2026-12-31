(() => {
  'use strict';
  const { author, projects, plates, ui, bio, education, opening, contact, photoCredits, redirects, slideshow } = catalogue;
  const projectOf = p => projects[p.project];
  const readers = ['plates','project'];
  const $ = id => document.getElementById(id);
  const main = $('main'), dialog = $('viewer'), field = $('viewfield'), large = $('large');
  const icon = (id, cls = '') => '<svg viewBox="0 0 ' + (id==='next' ? '40 20' : id==='out' ? '20 20' : '22 22') + '" class="icon ' + cls + '" aria-hidden="true"><use href="#' + id + '"/></svg>';
  const labels = {
    cover: 'Overview', menu: 'Menu', change: 'Switch cover image',
    plates: 'Plates', index: 'Index', colophon: ui.credits,
    back: 'Back', open: 'View project', prev: 'Previous plate', next: 'Next plate',
    expand: 'Enlarge', close: 'Close', zoomIn: 'Zoom in', zoomOut: 'Zoom out',
    fit: 'Fit to screen', figures: 'Project plates',
    note: 'Text', image: 'Image', ...ui
  };
  const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;')
    .replaceAll('>','&gt;').replaceAll('"','&quot;');

  function locationState() {
    // Keep old bookmarks on the same plate and normalize the address in place.
    const raw = location.hash.slice(1);
    const parts = raw.replace(/^zh(?:\/|$)/, '').split('/');
    if (Object.hasOwn(redirects,parts[1])) parts[1] = redirects[parts[1]];
    const route = parts.join('/');
    if (raw !== route) {
      try { history.replaceState(history.state, '', '#' + (route || 'overview')); }
      catch { /* Some local viewers prevent URL changes. The plate still opens. */ }
    }
    const [view, id, from, side] = route.split('/');
    return {
      view: [...readers,'index','colophon'].includes(view) ? view : 'cover',
      p: plates.find(i => i.id === id) || plates[0],
      from: ['project','cover'].includes(from) ? from : id ? 'plates' : 'cover',
      reverse: readers.includes(view) ? from === 'text' : side === 'text'
    };
  }
  let state = locationState();
  function link(view, p = state.p, from = state.from) {
    if (view === 'cover') return '#overview';
    const leaf = ['index','colophon'].includes(view);
    const back = leaf && (['project','cover'].includes(from) || state.reverse);
    const saveSide = state.reverse && (leaf || ['index','colophon'].includes(state.view) && view === state.from && p === state.p);
    return '#' + view + '/' + p.id + (back ? '/' + from : '') + (saveSide ? '/text' : '');
  }
  function sequence() {
    return state.view === 'project' ? plates.filter(item => item.project === state.p.project) : plates;
  }
  function source(p, small) {
    const file = p.id + (small === 'thumb' ? '-xs.webp' : small ? '-sm.webp' : '.webp');
    return 'assets/plates/' + file + (catalogue.revised.includes(p.id) ? '?v=20261229-folio' : '');
  }
  const first = key => plates.find(item => item.project === key);
  const selected = Object.entries(projects).filter(([,item])=>!item.other);
  const other = Object.entries(projects).filter(([,item])=>item.other);
  const slides = slideshow.map(id => plates.find(p => p.id === id));
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  let current = slides[0], playing = !reduced.matches;
  let advanceTimer, preloadTimer, hovered = false, gesture = null;
  const interval = 6500;
  const isReading = () => readers.includes(state.view);
  const origin = () => ['index','colophon'].includes(state.view) ? state.from : state.view;
  function byline() {
    return `<div class="byline">
      <button type="button" id="menu" aria-controls="navigation" aria-expanded="false" aria-label="${author} · ${labels.menu}">
        ${author}${icon('plus-shape','menu-sign')}
      </button>
    </div>`;
  }
  const hasCredits = item => item.role?.length || item.sources.length || (item === projects['02'] && photoCredits.length);
  function creditLink() {
    return `<a id="nav-colophon" class="credit-link" href="${link('colophon',state.p,origin())}">${labels.credits}</a>`;
  }
  function plateLinks() {
    const {p, view} = state, project = projectOf(p);
    const rows = (items, start = 1) => items.map((item, i) =>
      `<a href="${link(view,item)}" id="item-${item.id}" ${item === p ? 'aria-current="page"' : ''}>
        <span>${escape(item.title)}</span><span>${i + start}</span></a>`).join('');
    if (view === 'plates') {
      return `<nav class="figure-list all-projects" aria-label="${labels.plates}">
        ${Object.entries(projects).map(([key, item]) => {
          const subset = plates.filter(plate => plate.project === key);
          return `<section><h2>${item.title}</h2>${rows(subset,plates.indexOf(subset[0]) + 1)}</section>`;
        }).join('')}
      </nav>`;
    }
    return `<div class="plate-directory">
      <div class="details">
        <h2>${project.title}</h2>
        <p>${escape(project.subtitle)}</p><p>${escape(project.place)}</p>
      </div>
      <nav class="figure-list" aria-label="${labels.figures}">${rows(sequence())}</nav>
      <div class="project-copy">
        ${project.intro ? `<p class="project-intro">${escape(project.intro)}</p>` : ''}
        ${hasCredits(project) ? creditLink() : ''}
      </div>
    </div>`;
  }
  const otherNumber = key => String(other.findIndex(([id]) => id === key) + 1).padStart(2,'0');
  function otherDirectory() {
    return `<nav class="other-directory" id="other-directory" aria-label="${labels.other}" hidden>
      ${other.map(([key,item]) => {
        const p = first(key);
        return `<a class="other-entry" id="other-${key}" href="${link('project',p)}">
          <span class="other-label"><span class="other-name">${escape(item.title)}</span>
            <span class="other-number">${otherNumber(key)}</span></span>
          <img class="other-preview" alt="" width="${p.width}" height="${p.height}" data-image-id="${p.id}" draggable="false">
        </a>`;
      }).join('')}
    </nav>`;
  }
  function navigation() {
    const {p,view} = state;
    const pages = ['cover','index'].filter(key => key !== view);
    return `<div class="glass" aria-hidden="true"></div>
      <div id="navigation" inert>
        <nav id="menu-links" aria-label="${labels.menu}">
          ${pages.map(key => `<a id="nav-${key}" href="${link(key,p,origin())}">${labels[key]}</a>`).join('')}
          ${view === 'plates' || view === 'index' ? creditLink() : ''}
        </nav>
        ${isReading() ? plateLinks() : view === 'cover' ? profile('menu-profile') + otherDirectory() : ''}
      </div>`;
  }
  function cover() {
    return `<div class="folio" id="cover" data-cover="${current.project}" data-active="${current.id}">
      <h1 class="sr-only">${author} · ${labels.cover}</h1>
      <div class="scene" aria-hidden="true">${slides.map(plate => {
        const on = plate === current;
        const src = on || plate.bleed ? `src="${source(plate,!on)}"` : '';
        return `<img class="${on ? 'on' : ''}" ${src} alt="" data-image="${plate.project}" data-frame="${plate.id}" draggable="false"
          width="${plate.width}" height="${plate.height}" fetchpriority="${on ? 'high' : 'low'}">`;
      }).join('')}</div>
      <div id="transport" role="group" aria-label="${labels.slideshow}">
        <button type="button" id="playback"></button>
        <button type="button" id="back-view" data-step="-1" aria-label="${labels.previousView}">${icon('next','reverse')}</button>
        <button type="button" id="next-view" data-step="1" aria-label="${labels.nextView}">${icon('next')}</button>
      </div>
      <button class="switch-cover" type="button" id="switch-cover" aria-label="${labels.change}" aria-describedby="scene-name pan-hint"></button>
      <span class="sr-only" id="scene-name"></span>
      <span class="sr-only" id="pan-hint">${labels.panView}</span>
      <nav class="cover-head" aria-label="${labels.menu}">
        <a id="quick-index" href="#index"><span class="grid-sign" aria-hidden="true"></span>${labels.index}</a>
        <button type="button" id="quick-other" aria-expanded="false" aria-controls="other-directory">${labels.other}</button>
        <a id="quick-research" href="research/index.html">Research</a>
        <button type="button" id="about" aria-expanded="false" aria-controls="navigation">${labels.about}</button>
        ${contactLink(labels.contact,'quick-contact')}
      </nav>
      ${navigation()}
      <footer class="cover-band">
        ${byline()}
        <nav class="cover-projects" aria-label="${labels.cover}">
          ${selected.map(([key,project])=>`<a data-portfolio="${key}" id="cover-${key}" href="${link('project',first(key))}">
            <span>${project.title}</span><span>${key}</span>
          </a>`).join('')}
        </nav>
      </footer>
    </div>`;
  }
  function art(p) {
    const title = escape(p.title);
    // Keep each drawing on white. Full-bleed views open to the uncropped original.
    const large = p.drawing ? '' : source(p,false), small = source(p,true);
    const srcset = p.drawing || p.bleed ? '' :
      ` srcset="${small} ${p.smallWidth || (p.width > p.height ? 1120 : 800)}w, ${large} ${p.width}w" sizes="100vw"`;
    return `<figure class="stage">
      <button type="button" class="print" id="print" data-enlarge aria-label="${labels.expand} · ${title}">
        <img draggable="false" width="${p.width}" height="${p.height}" alt="${escape(p.alt)}"
          src="${p.drawing ? small : large}"${srcset} fetchpriority="high">
      </button>
    </figure>`;
  }
  function verso(p) {
    return `<section class="verso" id="verso" aria-label="${escape(p.title)}" hidden>
      <div class="verso-content">
        <button type="button" id="return-image" aria-label="Return to image">
          <img alt="" width="${p.width}" height="${p.height}" draggable="false">
        </button>
        <p>${escape(p.text)}</p>
      </div>
    </section>`;
  }
  function arrows() {
    return `<div class="pager">
      <button type="button" id="prev" data-step="-1" aria-label="${labels.prev}">${icon('next','reverse')}</button>
      <button type="button" id="next-button" data-step="1" aria-label="${labels.next}">${icon('next')}</button>
    </div>`;
  }
  function closeTitle(title, view, id='all') {
    const destination = view === 'project' ? labels.back : labels[view];
    return `<h1><a href="${link(view)}" class="leave" id="${id}" aria-label="${title} · ${destination}" title="${destination}">
      <span>${title}</span>${icon('close')}</a></h1>`;
  }
  function reader() {
    const {p,view} = state;
    const current = projectOf(p), caption = escape(p.title);
    const set = sequence(), n = set.indexOf(p) + 1;
    const group = view === 'plates';
    const name = group ? labels.plates : current.title;
    return `<article id="spread" class="folio reading ${p.bleed ? 'bleed' : 'sheet'}" data-plate="${p.id}">
      ${art(p)}
      ${verso(p)}
      <div class="page-head">
        ${closeTitle(name, history.state?.indexEntry ? 'index' : 'cover')}
        <button class="count" type="button" data-contents aria-controls="navigation" aria-expanded="false" aria-label="${labels.figures} · ${n}/${set.length}" title="${labels.figures}">
          <span aria-live="polite">${n}/${set.length}</span>
        </button>
      </div>
      ${navigation()}
      <footer class="cover-band">
        ${byline()}
        <div class="folio-line">
          <div class="plate-label">
            ${group ? `<a id="enter" href="${link('project')}" class="enter" aria-label="${labels.open} · ${current.title}">
              ${current.title}${icon('out')}</a>` : ''}
            <button type="button" class="figure-name" id="plate-name" data-flip aria-controls="verso">${caption}</button>
          </div>
          <button type="button" id="flip" data-flip aria-controls="verso" aria-keyshortcuts="T">${labels.note}</button>
          ${arrows()}
        </div>
      </footer>
    </article>`;
  }
  function leaf(body) {
    return `<article class="folio leaf">
      <div class="page-head">${closeTitle(labels[state.view],state.from,'return')}</div>
      <div class="body-copy">${body}</div>
      ${navigation()}
      <footer class="cover-band">${byline()}<a class="back" href="${link(state.from)}">${icon('next','reverse')}${(state.from === 'project' ? labels.back : labels[state.from])}</a></footer>
    </article>`;
  }
  function contactLink(text, id) {
    return `<a id="${id}" class="contact-link" href="${escape(contact.href)}"
        ${contact.href.startsWith('https:') ? 'target="_blank" rel="noopener noreferrer"' : ''}>
        ${escape(text)}${icon('out')}</a>`;
  }
  function profile(cls) {
    const compact = cls === 'index-profile';
    return `<div class="${cls}">
      <div class="education">${education.map(line => escape(line).replace(/\d{4}–\d{4}/g, '<span class="degree-years">$&</span>')).join('<br>')}</div>
      ${compact ? `<p class="opening">${escape(opening)}</p>` : ''}
      <div class="statement" id="profile-body" ${compact ? 'hidden' : ''}>${bio.map(line=>`<p>${escape(line)}</p>`).join('')}</div>
      ${compact ? `<button type="button" id="bio-toggle" aria-expanded="false" aria-controls="profile-body">${labels.fullProfile}</button>` : ''}
      <div class="get-in-touch">
        <span>${labels.contact}</span>${contactLink(contact.name,cls+'-contact')}
        ${compact ? '' : creditLink()}
      </div>
    </div>`;
  }

  // Pile dynamics.
  function makePile(arena, items, onDrag, snapshot) {
    const { Engine, Bodies, Body, Composite, Vector } = window.Matter;
    const W = Math.max(1, arena.clientWidth), H = Math.max(1, arena.clientHeight);
    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    const fill = W > H * 1.6 ? clamp(.266 + items.length * .0023, .28, .37) : .37;
    const saved = new Map(snapshot?.parts?.map(p => [p.id, p]));
    const scale = Math.min(W / snapshot?.width, H / snapshot?.height);
    const restore = saved.size === items.length && items.every(a => saved.has(a.dataset.id))
      && scale > .96 && W < snapshot.width * 1.04 && H < snapshot.height * 1.04;
    const gap = restore ? snapshot.gap * scale : clamp(Math.sqrt(W * H / items.length) * .033, 2.4, 3.8);
    const parts = items.map(a => {
      const id = a.dataset.id, img = a.querySelector('img');
      if (restore) {
        const p = saved.get(id);
        return { a, id, w: p.w * scale, h: p.h * scale, angle: p.angle,
          x: W / 2 + (p.x - snapshot.width / 2) * scale, y: H + (p.y - snapshot.height) * scale };
      }
      const ratio = Number(img.getAttribute('width')) / Number(img.getAttribute('height'));
      const side = Math.sqrt(fill * W * H / items.length) * (.87 + Math.random() * .26);
      const w = Math.min((side - gap) * Math.sqrt(ratio), W * .47 - gap, (H * .44 - gap) * ratio, .67 * H - gap);
      return { a, id, order: Math.random(), w: w + gap, h: w / ratio + gap, angle: (Math.random() - .5) * .56 };
    });

    // Fit rotated footprints in loose rows before the first step, without interpenetration.
    if (!restore) {
      let rows;
      for (let i = 0; ; i++) {
        rows = [];
        for (const p of parts) {
          const c = Math.cos(p.angle), s = Math.abs(Math.sin(p.angle));
          p.dx = p.w * c + p.h * s;
          p.dy = p.h * c + p.w * s;
        }
        for (const p of [...parts].sort((a, b) => b.order - a.order)) {
          let row = rows.find(r => r.width + p.dx <= W);
          if (!row) rows.push(row = { width: 0, height: p.dy, list: [] });
          row.height = Math.max(row.height, p.dy);
          row.list.push(p);
          row.width += p.dx;
        }
        if (i >= 10 || rows.reduce((sum, r) => sum + r.height, 0) < H * .84) break;
        for (const p of parts) { p.w -= (p.w - gap) * .04; p.h -= (p.h - gap) * .04; }
      }
      let y = .02 * H;
      for (const row of rows.reverse()) {
        const spacing = (W - row.width) / row.list.length;
        let x = Math.random() * spacing;
        for (const p of row.list) {
          p.x = x + p.dx / 2;
          p.y = y + p.dy / 2 + Math.random() * (row.height - p.dy);
          x += p.dx + spacing;
        }
        y += row.height;
      }
    }

    const engine = Engine.create({ positionIterations: 10, velocityIterations: 7 });
    engine.gravity.scale = H * .000006;
    const wall = (x, y, w, h) => Bodies.rectangle(x, y, w, h, { isStatic: true });
    Composite.add(engine.world, [
      wall(W / 2, H + 100, W + 400, 200), wall(W / 2, -100, W + 400, 200),
      wall(-100, H / 2, 200, H + 400), wall(W + 100, H / 2, 200, H + 400)
    ]);
    for (const p of parts) {
      const { a, x, y, w, h, angle } = p;
      p.body = Bodies.rectangle(x, y, w, h, {
        angle, friction: .62, frictionStatic: 1.2, frictionAir: .017, restitution: .24, slop: .03
      });
      if (!restore) Body.setVelocity(p.body, { x: (W / 2 - x) / 148 + (Math.random() - .5) * W / 145, y: Math.random() * H / 155 });
      Composite.add(engine.world, p.body);
    }
    // A wedged pair can retain compression. Inset only its images, in proportion.
    function fit() {
      const { Collision, Bounds } = window.Matter;
      const sizes = new Map();
      for (let i = 0; i < parts.length; i++) {
        const a = parts[i].body;
        for (let j = 0; j < i; j++) {
          const b = parts[j].body;
          if (!Bounds.overlaps(a.bounds, b.bounds)) continue;
          const hit = Collision.collides(a, b);
          if (!hit || hit.depth < .6) continue;
          const distance = Math.abs(Vector.dot(hit.normal, Vector.sub(a.position, b.position)));
          const factor = Math.max(.62, distance / (distance + hit.depth));
          for (const body of [a, b]) sizes.set(body, Math.min(sizes.get(body) || 1, factor));
        }
      }
      for (const { a, body, w, h } of parts) {
        const factor = sizes.get(body) || 1;
        a.style.width = (w - gap) * factor + 'px';
        a.style.height = (h - gap) * factor + 'px';
      }
    }
    function paint() {
      for (const { a, body: { position, angle } } of parts) {
        a.style.transform = 'translate(' + position.x + 'px,' + position.y + 'px) translate(-50%,-50%) rotate(' + angle + 'rad)';
      }
    }

    let grab = null, paused = false, blocked = false, frame = 0;
    let settled = restore, quiet = 0, elapsed = 0, previous = 0, lag = 0;
    const step = 1000 / 120;
    function motion() {
      arena.dataset.motion = grab?.active ? 'dragging' : settled ? 'settled' : 'falling';
    }
    function simulate() {
      // Damped spring at the actual point of contact. Use its tangential velocity, too.
      if (grab?.active) {
        const b = grab.body, r = Vector.rotate(grab.offset, b.angle);
        const d = Vector.sub(Vector.sub(grab.target, b.position), r);
        const force = {
          x: .52 * d.x - .68 * (b.velocity.x - r.y * b.angularVelocity),
          y: .52 * d.y - .68 * (b.velocity.y + r.x * b.angularVelocity)
        };
        Body.setVelocity(b, Vector.add(b.velocity, force));
        Body.setAngularVelocity(b, b.angularVelocity * .94 + Vector.cross(r, force) * b.mass / b.inertia);
      }
      for (const { body: b, w, h } of parts) {
        const max = Math.min(w, h) * (b === grab?.body ? 1.08 : .74);
        if (b.speed > max) Body.setVelocity(b, Vector.mult(b.velocity, max / b.speed));
        if (b.angularSpeed > .2) Body.setAngularVelocity(b, Math.sign(b.angularVelocity) * .2);
      }
      engine.gravity.y = clamp(1 - (elapsed - 80) / 58, .125, 1);
      Engine.update(engine, step);
      let moving = false;
      for (const { body: b, w, h } of parts) {
        // Keep the full silhouette inside even during a rapid drag against a corner.
        const c = Math.abs(Math.cos(b.angle)), s = Math.abs(Math.sin(b.angle));
        const dx = (w * c + h * s) / 2, dy = (w * s + h * c) / 2;
        const x = clamp(b.position.x, dx, W - dx), y = clamp(b.position.y, dy, H - dy);
        if (x !== b.position.x || y !== b.position.y) Body.setPosition(b, { x, y });
        if (b.speed > .75 || b.angularSpeed > .014) moving = true;
      }
      quiet = moving || grab?.active ? 0 : quiet + 1;
      if (grab?.active) elapsed = 0;
      else if (quiet >= 18 || ++elapsed >= 238) {
        settled = true;
        for (const { body } of parts) {
          Body.setVelocity(body, { x: 0, y: 0 });
          Body.setAngularVelocity(body, 0);
        }
        fit();
        motion();
      }
    }
    function tick(now) {
      lag += Math.min(50, now - previous);
      previous = now;
      while (lag >= step && !settled) { simulate(); lag -= step; }
      paint();
      frame = settled ? 0 : requestAnimationFrame(tick);
    }
    function start() {
      motion();
      if (frame || paused || settled) return;
      previous = performance.now();
      lag = 0;
      frame = requestAnimationFrame(tick);
    }

    function point(e) {
      const rect = arena.getBoundingClientRect();
      return { x: clamp(e.clientX - rect.left, 0, W), y: clamp(e.clientY - rect.top, 0, H) };
    }
    function down(e) {
      if (paused || grab || e.button !== 0 || !e.isPrimary) return;
      blocked = false;
      const part = parts.find(p => p.a.contains(e.target));
      if (!part) return;
      const { a, body } = part, origin = point(e);
      const offset = Vector.rotate(Vector.sub(origin, body.position), -body.angle);
      a.setPointerCapture(e.pointerId);
      grab = { a, body, origin, offset, id: e.pointerId, threshold: e.pointerType === 'touch' ? 9 : 5 };
    }
    function move(e) {
      if (!grab || e.pointerId !== grab.id) return;
      grab.target = point(e);
      if (grab.active || Vector.magnitude(Vector.sub(grab.target, grab.origin)) < grab.threshold) return;
      grab.active = blocked = true;
      grab.a.classList.add('held');
      settled = false;
      quiet = elapsed = 0;
      start();
      onDrag(true);
    }
    function release(e) {
      if (!grab || (e && e.pointerId !== grab.id)) return;
      const { a, id, active } = grab;
      grab = null;
      if (a.hasPointerCapture(id)) a.releasePointerCapture(id);
      if (!active) return;
      a.classList.remove('held');
      motion();
      onDrag(false);
    }
    function click(e) {
      if (blocked && e.detail) {
        e.preventDefault();
        e.stopImmediatePropagation();
        blocked = false;
      }
    }
    const listeners = {
      pointerdown: down, pointermove: move, pointerup: release, pointercancel: release,
      lostpointercapture: release, click, dragstart: e => e.preventDefault()
    };
    for (const [name, fn] of Object.entries(listeners)) arena.addEventListener(name, fn, true);
    function pause(value) {
      paused = value;
      if (!paused) return start();
      cancelAnimationFrame(frame);
      frame = 0;
      release();
    }
    function save() {
      return { width: W, height: H, gap, parts: parts.map(({ id, w, h, body: b }) =>
        ({ id, w, h, x: b.position.x, y: b.position.y, angle: b.angle })) };
    }
    function destroy() {
      pause(true);
      for (const [name, fn] of Object.entries(listeners)) arena.removeEventListener(name, fn, true);
      for (const { a } of parts) {
        a.style.width = a.style.height = a.style.transform = '';
      }
      delete arena.dataset.motion;
      Composite.clear(engine.world, false);
      Engine.clear(engine);
    }
    fit();
    paint();
    start();
    return { destroy, save, pause };
  }

  // This is a contact sheet. Load small previews on demand, never on cover load.
  const categories = ['all','views','drawings','models','photographs'];
  const kindOf = p => p.kind || (p.drawing ? 'drawings' : 'views');
  let indexFilter = 'all';
  let layoutChoice, disposeIndex, suspendPile;
  const desktop = matchMedia('(min-width:901px) and (min-height:550px) and (hover:hover) and (pointer:fine)');
  const preferredLayout = () => layoutChoice || (desktop.matches && !reduced.matches ? 'pile' : 'grid');
  const indexItems = () => plates.filter(p=>indexFilter==='all' || kindOf(p)===indexFilter);
  function indexView() {
    const returnTo = state.from==='cover' ? labels.cover : labels.back;
    const groupLinks = (entries) => entries.map(([key,project]) => {
      const p = first(key);
      return `<a id="project-${key}" class="entry" data-group="${key}"
          href="#project/${p.id}">
          <span>${escape(project.title)}</span>
        </a>`;
    }).join('');
    return `<article class="folio archive">
      <h1 class="sr-only">${author} · ${labels.index}</h1>
      ${navigation()}
      <div class="index-corner">${byline()}</div>
      <div class="index-content">
        <div class="archive-head">
          ${profile('index-profile')}
          <div class="layout-picker" role="group" aria-label="${labels.layout}">
            <h2>${labels.layout}</h2>
            <div class="selection">
              <button type="button" data-layout="pile" aria-controls="thumbnails">${labels.pile}</button>
              <button type="button" data-layout="grid" aria-controls="thumbnails">${labels.grid}</button>
              <button type="button" id="drop-again" aria-controls="thumbnails" hidden>${labels.replay}</button>
            </div>
          </div>
          <nav class="project-selector" aria-label="${labels.projects}">
            <h2>${labels.work}</h2>
            <div class="selection">${groupLinks(selected)}</div>
            <h2 class="other-title">${labels.other}</h2>
            <div class="selection">${groupLinks(other)}</div>
            <h2 class="research-title">Research</h2>
            <div class="selection"><a id="index-research" href="research/index.html">How Similar Are Shanghai's Malls?</a></div>
          </nav>
          <div class="filter" role="group" aria-label="${labels.filter}">
            <h2>${labels.filter}</h2>
            <div class="selection">${categories.map(key=>`<button type="button" aria-pressed="false"
                data-kind="${key}" aria-controls="thumbnails">${escape(labels[key])}</button>`).join('')}</div>
          </div>
          <a class="dismiss-index" href="${link(state.from)}" id="return">${returnTo}${icon('close')}</a>
        </div>
        <figure class="live-preview" hidden aria-hidden="true">
          <img id="sample" alt="">
          <figcaption id="sample-title"></figcaption>
        </figure>
        <nav id="thumbnails" aria-label="${labels.index}">
          ${plates.map(p=>`<a href="#project/${p.id}" id="thumb-${p.id}" data-id="${p.id}"
            aria-label="${escape(projectOf(p).title+' · '+p.title)}"><img draggable="false" alt=""
            src="${source(p,'thumb')}" width="${p.width}" height="${p.height}"></a>`).join('')}
        </nav>
        <span class="sr-only" role="status" id="result-count"></span>
        <span class="sr-only" id="drag-hint">${labels.hint}</span>
      </div>
    </article>`;
  }
  function bindIndex() {
    const toggle = $('bio-toggle');
    function showProfile(open) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? labels.lessProfile : labels.fullProfile;
      $('profile-body').hidden = !open;
      main.querySelector('.opening').hidden = open;
    }
    toggle.onclick = () => {
      const open = $('profile-body').hidden;
      showProfile(open);
      if (!open && toggle.getBoundingClientRect().top < 0) toggle.scrollIntoView({block:'center'});
    };
    if (history.state?.indexPosition?.expanded) showProfile(true);
    const box = main.querySelector('.live-preview');
    const filters = [...main.querySelectorAll('[data-kind]')];
    const names = [...main.querySelectorAll('[data-group]')];
    const links = [...$('thumbnails').children];
    const tiles = new Map(plates.map((p,i)=>[p,links[i]]));
    const archive = main.querySelector('.archive'), arena = $('thumbnails');
    const picker = [...archive.querySelectorAll('[data-layout]')];
    let simulation, held = false, mode, resize, width, height;
    const settledPile = () => arena.dataset.motion === 'settled' ? simulation?.save() : null;
    const clear = () => {
      box.hidden = true;
      $('thumbnails').classList.remove('for-project');
      main.querySelectorAll('.highlight').forEach(el=>el.classList.remove('highlight'));
    };
    function inspect(p, entireProject) {
      clear();
      if (!p || held) return;
      $('project-'+p.project).classList.add('highlight');
      if (entireProject) {
        $('thumbnails').classList.add('for-project');
        for(const [item,el] of tiles) if(item.project===p.project) el.classList.add('highlight');
      } else tiles.get(p).classList.add('highlight');
      if (!matchMedia('(hover:hover) and (min-width:901px) and (min-height:565px)').matches) return;
      const img = $('sample');
      img.src = source(p,true);
      img.width = p.width;
      img.height = p.height;
      const obj = projectOf(p);
      $('sample-title').textContent = entireProject ? obj.subtitle : p.title;
      box.hidden = false;
    }
    function suspend() {
      const keyboard = arena.contains(document.activeElement) && document.activeElement.matches(':focus-visible');
      simulation?.pause(document.hidden || menuOpen() || keyboard);
    }
    function position(layout, snapshot) {
      cancelAnimationFrame(resize);
      simulation?.destroy();
      simulation = null;
      held = false;
      clear();
      mode = layout === 'pile' && window.Matter && typeof makePile === 'function' ? 'pile' : 'grid';
      const piled = mode === 'pile';
      archive.classList.toggle('piled',piled);
      picker[0].closest('.layout-picker').hidden = !window.Matter || typeof makePile !== 'function';
      for (const button of picker) button.setAttribute('aria-pressed',String(button.dataset.layout===mode));
      $('drop-again').hidden = !piled;
      if (!piled) {
        arena.removeAttribute('aria-describedby');
        return;
      }
      arena.setAttribute('aria-describedby','drag-hint');
      width = arena.clientWidth;
      height = arena.clientHeight;
      simulation = makePile(arena,links.filter(el=>!el.hidden),dragging=>{
        held = dragging;
        if (held) clear();
      },snapshot);
      // When a filter leaves only a few large tiles, increase their image
      // resolution without downloading the originals for the contact sheet.
      for (const [p,a] of tiles) {
        if (!a.hidden && Math.max(a.offsetWidth,a.offsetHeight)*Math.min(devicePixelRatio,2) > 256)
          a.querySelector('img').src = source(p,true);
      }
      suspend();
    }
    function applyFilter(value,snapshot) {
      clear();
      indexFilter = value;
      for (const btn of filters) btn.setAttribute('aria-pressed',String(btn.dataset.kind===value));
      const visible = indexItems();
      const set = new Set(visible);
      for (const [p,a] of tiles) a.hidden = !set.has(p);
      for (const el of names) {
        const p = visible.find(thumb=>thumb.project===el.dataset.group);
        el.setAttribute('aria-disabled',String(!p));
        if (p) el.href = '#project/'+p.id;
        else el.removeAttribute('href');
      }
      $('result-count').textContent = labels[value]+' · '+visible.length;
      position(preferredLayout(),snapshot);
    }
    const revealPile = () => {
      if (simulation && arena.getBoundingClientRect().bottom > innerHeight)
        arena.scrollIntoView({block:'end',behavior:'instant'});
    };
    for (const button of filters) button.onclick = () => {
      if (button.dataset.kind !== indexFilter) applyFilter(button.dataset.kind);
      revealPile();
    };
    for (const button of picker) button.onclick = () => {
      layoutChoice = button.dataset.layout;
      if (mode !== layoutChoice) position(layoutChoice);
      revealPile();
    };
    $('drop-again').onclick = () => { position('pile'); revealPile(); };
    const observer = new ResizeObserver(()=>{
      if (!simulation || (arena.clientWidth === width && arena.clientHeight === height)) return;
      cancelAnimationFrame(resize);
      resize = requestAnimationFrame(()=>position(preferredLayout(),settledPile()));
    });
    const respond = e => {
      if (e.media === reduced.media && e.matches) layoutChoice = 'grid';
      if (mode !== preferredLayout()) position(preferredLayout());
    };
    observer.observe(arena);
    desktop.addEventListener('change',respond);
    reduced.addEventListener('change',respond);
    document.addEventListener('visibilitychange',suspend);
    window.addEventListener('pagehide',suspend);
    window.addEventListener('pageshow',suspend);
    arena.addEventListener('focusin',suspend);
    arena.addEventListener('focusout',() => queueMicrotask(suspend));
    arena.addEventListener('pointerdown',() => simulation?.pause(false),true);
    suspendPile = suspend;
    disposeIndex = () => {
      observer.disconnect();
      cancelAnimationFrame(resize);
      desktop.removeEventListener('change',respond);
      reduced.removeEventListener('change',respond);
      document.removeEventListener('visibilitychange',suspend);
      window.removeEventListener('pagehide',suspend);
      window.removeEventListener('pageshow',suspend);
      simulation?.destroy();
      simulation = disposeIndex = suspendPile = null;
    };
    const indexPosition = (item,keyboard) => ({
      hash: location.hash || '#index', item, offset: window.scrollY, kind: indexFilter,
      keyboard, expanded: !$('profile-body').hidden, layout: mode, snapshot: settledPile()
    });
    $('nav-colophon').addEventListener('click', e => {
      if (e.button || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      try { history.replaceState({indexPosition:indexPosition('menu',e.detail===0)},''); }
      catch { /* The in-memory selection still survives normal hash changes. */ }
    }, true);
    for (const el of names.concat(links)) {
      el.addEventListener('click', e => {
        if (!el.hasAttribute('href') || e.button || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
        const entry = indexPosition(el.id,e.detail===0);
        try {
          history.replaceState({indexPosition:entry},'');
          history.pushState({indexEntry:entry},'',el.hash);
        }
        catch { return; }
        e.preventDefault();
        navigate();
      });
      const previewItem = () => {
        const isName = !!el.dataset.group;
        const p = isName ? indexItems().find(item=>item.project===el.dataset.group)
          : plates.find(item=>item.id===el.dataset.id);
        inspect(p, isName);
      };
      el.onpointerenter = e=>{if (e.pointerType==='mouse') previewItem();};
      el.onpointerleave = clear;
      el.onfocus = ()=>{if (el.matches(':focus-visible')) previewItem();};
      el.onblur = clear;
    }
    $('thumbnails').onkeydown = e => {
      if (!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(e.key)) return;
      const visible = links.filter(t=>!t.hidden);
      const index = visible.indexOf(e.target);
      if (index===-1) return;
      const columns = mode==='pile' ? 1 : getComputedStyle(arena).gridTemplateColumns.split(' ').length;
      const step = {ArrowLeft:-1, ArrowRight:1, ArrowUp:-columns, ArrowDown:columns, Home:-index, End:visible.length-index-1};
      e.preventDefault();
      visible[Math.max(0,Math.min(index+step[e.key],visible.length-1))].focus();
    };
    const prior = history.state?.indexPosition;
    applyFilter(indexFilter,prior?.layout===preferredLayout() && prior.kind===indexFilter ? prior.snapshot : null);
  }

  const sourceLink = ([name, href]) => href
    ? `<a href="${escape(href)}" target="_blank" rel="noopener noreferrer">${escape(name)}${icon('out')}</a>`
    : `<span>${escape(name)}</span>`;
  function imageSources() {
    if (!photoCredits.length) return '';
    return `<details class="photographs">
      <summary>${labels.photos}${icon('plus-shape','credit-sign')}</summary>
      <ol>${photoCredits.map(([name,href,licence,terms,changes,archive,title]) => `<li>
        <a class="photo-source" href="${escape(href)}" target="_blank" rel="noopener noreferrer"
          title="${escape(title)}" aria-label="${escape(title)} · ${escape(archive)}" data-archive="${escape(archive)}">${escape(title.replace(/\.jpe?g$/i,''))}${icon('out')}</a>
        <span class="photographer">${escape(name)}</span>
        <a class="photo-licence" href="${escape(terms)}" target="_blank" rel="noopener noreferrer">${escape(licence)}${icon('out')}</a>
        <span class="changes">${escape(changes)}</span>
      </li>`).join('')}</ol>
    </details>`;
  }
  function colophon() {
    const active = readers.includes(state.from) && !history.state?.creditsEntry?.startsWith('#index')
      ? state.p.project : null;
    return leaf(`<div class="credits">
      ${Object.entries(projects).filter(([,item]) => hasCredits(item)).map(([key,item]) => {
        const plate = first(key);
        return `<details class="credit-project" data-project="${key}"${active === key ? ' open' : ''}>
          <summary class="credit-title">
            <span class="credit-number">${item.other ? labels.other + ' ' + otherNumber(key) : key}</span>
            <img class="credit-preview" width="${plate.width}" height="${plate.height}" alt="" src="${source(plate,'thumb')}">
            <span class="credit-name">${escape(item.title)}</span>
            ${icon('plus-shape','credit-sign')}
          </summary>
          <div class="credit-body">
            ${item.role?.length ? `<p class="role">${item.role.map(escape).join('<br>')}</p>` : ''}
            ${item.sources.length ? `<ul class="source-list">${item.sources.map(s => '<li>' + sourceLink(s) + '</li>').join('')}</ul>` : ''}
            ${key === '02' ? imageSources() : ''}
          </div>
        </details>`;
      }).join('')}
    </div>`);
  }

  // Return to the exact sheet or index entry, including its filter and text side.
  // Direct links and readers that disallow pushState keep the normal hash route.
  function bindCredits() {
    const linkToCredits = $('nav-colophon');
    if (linkToCredits) linkToCredits.onclick = e => {
      if (e.button || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const creditsEntry = location.hash || '#overview';
      try { history.pushState({creditsEntry},'',linkToCredits.hash); }
      catch { return; }
      e.preventDefault();
      navigate();
    };
    if (state.view !== 'colophon') return;
    const entry = history.state?.creditsEntry;
    if (typeof entry === 'string' && /^#(?:overview|index|project|plates)(?:\/|$)/.test(entry)) {
      for (const back of main.querySelectorAll('#return,.back')) {
        back.href = entry;
        back.onclick = e => {
          if (e.button || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
          e.preventDefault();
          history.back();
        };
      }
      if (entry.startsWith('#index')) {
        main.querySelector('.back').lastChild.textContent = labels.index;
        $('return').title = labels.index;
        $('return').setAttribute('aria-label',labels.credits + ' · ' + labels.index);
      }
    }
  }
  const frameOf = p => main.querySelector('[data-frame="'+p.id+'"]');
  const adjacent = step => slides[(slides.indexOf(current)+step+slides.length)%slides.length];
  function stopClock() {
    clearTimeout(advanceTimer);
    clearTimeout(preloadTimer);
  }
  function schedule() {
    stopClock();
    if (!$('cover')) return;
    const button = $('playback');
    button.title = playing ? labels.pause : labels.play;
    button.setAttribute('aria-label',button.title);
    button.dataset.playing = String(playing);
    $('scene-name').setAttribute('aria-live',playing ? 'off' : 'polite');
    if (!playing || menuOpen() || $('cover').classList.contains('frost-preview') || document.hidden || hovered || gesture) return;
    preloadTimer = setTimeout(() => {
      const next = adjacent(1), img = frameOf(next);
      if (img && !navigator.connection?.saveData) img.src = source(next, false);
    }, 2000);
    advanceTimer = setTimeout(() => turn(1), interval);
  }
  function setPlaying(on) {
    playing = on;
    schedule();
  }
  function preview(p) {
    const frame = $('cover');
    if (!frame) return;
    const img = frameOf(p);
    current = p;
    const show = () => {
      if (p !== current || !frame.isConnected) return;
      frame.dataset.cover = p.project;
      frame.dataset.active = p.id;
      if (!img.classList.contains('on')) img.style.removeProperty('object-position');
      for (const el of main.querySelectorAll('[data-frame]')) el.classList.toggle('on',el === img);
      for (const item of main.querySelectorAll('[data-portfolio]')) {
        if (item.dataset.portfolio === p.project) item.setAttribute('aria-current','true');
        else item.removeAttribute('aria-current');
      }
      $('scene-name').textContent = projectOf(p).title+' · '+p.title+'. '+p.alt;
      schedule();
    };
    const src = source(p,false);
    if (img.getAttribute('src') !== src) {
      img.fetchPriority = 'high';
      img.src = src;
    }
    if (img.complete && img.naturalWidth) show();
    else {
      // A slow frame must not expose the bare background between two views.
      schedule();
      img.onload = () => { img.onload = null; show(); };
    }
  }
  document.addEventListener('visibilitychange',schedule);
  window.addEventListener('pagehide',stopClock);
  window.addEventListener('pageshow',schedule);
  reduced.addEventListener('change', e => { if (e.matches) setPlaying(false); });
  function setSide(reverse) {
    const spread = $('spread');
    if (!spread) return;
    state.reverse = reverse;
    spread.classList.toggle('reverse-side', reverse);
    $('verso').hidden = !reverse;
    $('verso').scrollTop = 0;
    if (reverse) {
      const thumb = $('return-image').querySelector('img');
      if (!thumb.hasAttribute('src')) thumb.src = source(state.p, true);
    }
    spread.querySelector('.stage').hidden = reverse;
    $('flip').textContent = reverse ? labels.image : labels.note;
    $('flip').title = (reverse ? 'Return to image' : 'Read the text') + ' (T)';
    if ($('enter')) $('enter').href = link('project') + (reverse ? '/text' : '');
    for (const dest of ['index','colophon']) {
      const target = $('nav-'+dest);
      if (target) target.href = link(dest,state.p,state.view);
    }
    for (const btn of spread.querySelectorAll('[data-flip]')) btn.setAttribute('aria-expanded', String(reverse));
    $('plate-name').title = $('flip').title;
    document.title = [projectOf(state.p).title, state.p.title, reverse ? labels.note : '', author].filter(Boolean).join(' · ');
  }
  function flip() {
    if (!isReading() || menuOpen() || dialog.open) return;
    const restore = document.activeElement.id === 'return-image' || document.activeElement.id === 'print';
    setSide(!state.reverse);
    if (restore) $('flip').focus({preventScroll:true});
    const hash = link(state.view) + (state.reverse ? '/text' : '');
    try { history.replaceState(history.state, '', hash); }
    catch { location.hash = hash; }
  }
  const menuOpen = () => $('menu')?.getAttribute('aria-expanded') === 'true';
  // WebKit can't interpolate a filter reference. Fade a second, already
  // filtered view of the same local image instead, preserving any pan.
  function prepareGlass(frame) {
    if (!CSS.supports('-webkit-backdrop-filter','blur(1px)')) return;
    const pane = frame.querySelector('.glass');
    if (!frame.matches('#cover,.bleed:not(.reverse-side,[data-plate="ow-oculus"])')) {
      pane.replaceChildren();
      return;
    }
    const image = frame.querySelector('.scene img.on,.stage img');
    const copy = pane.firstElementChild || new Image();
    copy.className = 'frost-copy';
    copy.alt = '';
    copy.draggable = false;
    copy.style.objectPosition = getComputedStyle(image).objectPosition;
    if (copy.src !== image.src) copy.src = image.src;
    if (!copy.isConnected) pane.append(copy);
  }
  function previewGlass(on, leaving = false) {
    const frame = main.querySelector('.folio');
    if (!frame || frame.classList.contains('frost-preview') === on) return;
    if (on) prepareGlass(frame);
    frame.classList.toggle('frost-exit', leaving && !reduced.matches);
    frame.classList.toggle('frost-preview', on);
    if (state.view === 'cover') schedule();
  }
  let openedBy;
  function revealCurrentPlate() {
    const list = $('navigation');
    const row = list.querySelector('.figure-list [aria-current]');
    if (!row) return;
    const bounds = list.getBoundingClientRect(), item = row.getBoundingClientRect();
    if (item.bottom > bounds.bottom || item.top < bounds.top) {
      list.scrollTop += item.top - bounds.top - (list.clientHeight - item.height) / 2;
    }
  }
  function showMenu(open, trigger) {
    const frame = main.querySelector('.folio');
    if (open) {
      openedBy = trigger || $('menu');
      prepareGlass(frame);
    }
    frame.classList.toggle('unfolded', open);
    frame.classList.remove('frost-preview','frost-exit');
    $('menu').setAttribute('aria-expanded', String(open));
    frame.querySelector('.count')?.setAttribute('aria-expanded', String(open));
    if (state.view === 'cover') {
      const showOther = open && trigger === $('quick-other');
      $('quick-other').setAttribute('aria-expanded', String(showOther));
      $('about').setAttribute('aria-expanded',String(open && !showOther));
      // Keep the outgoing panel in place until the navigation fades away.
      if (open) {
        frame.classList.toggle('other-open',showOther);
        frame.querySelector('.menu-profile').hidden = showOther;
        $('other-directory').hidden = !showOther;
      }
      if (showOther) {
        for (const img of $('other-directory').querySelectorAll('img:not([src])')) {
          const plate = plates.find(p => p.id === img.dataset.imageId);
          img.src = source(plate, true);
        }
      }
    }
    $('menu').setAttribute('aria-label', author + ' · ' + (open ? labels.close : labels.menu));
    $('navigation').inert = !open;
    suspendPile?.();
    for (const el of frame.querySelectorAll('.stage,.verso,.page-head,.folio-line,.body-copy,.back,.switch-cover,.cover-head,#transport,.cover-projects,.index-content')) el.inert = open;
    if (state.view === 'cover') {
      hovered = false;
      schedule();
    }
    if (!open && openedBy?.isConnected && !document.activeElement.closest('.byline')) {
      openedBy.focus({preventScroll:true});
    }
  }
  function bindPage() {
    const frame = main.querySelector('.folio');
    // Preview only after mouse movement. A tap, keyboard focus or a stationary
    // pointer on a newly loaded page must never leave a translucent overlay.
    const name = $('menu'), glass = frame.querySelector('.glass');
    glass.addEventListener('transitionend', e => {
      if (e.target === glass && e.propertyName === 'opacity') frame.classList.remove('frost-exit');
    });
    let dismissed = false, dwell;
    function cancelDwell() {
      clearTimeout(dwell);
      dwell = undefined;
    }
    name.onpointermove = e => {
      if (e.pointerType !== 'mouse' || e.buttons || dismissed || dwell ||
          menuOpen() || frame.classList.contains('frost-preview')) return;
      // Re-entering during the fade should reverse it without a second dwell.
      if (frame.classList.contains('frost-exit') && Number(getComputedStyle(glass).opacity) > 0) {
        previewGlass(true);
        return;
      }
      dwell = setTimeout(() => {
        dwell = undefined;
        if (name.isConnected && name.matches(':hover') && !menuOpen() && !document.hidden) previewGlass(true);
      }, 200);
    };
    name.onpointerleave = name.onpointercancel = () => {
      cancelDwell();
      dismissed = false;
      previewGlass(false, true);
    };
    name.onpointerdown = () => { cancelDwell(); dismissed = true; };
    frame.addEventListener('keydown', e => {
      cancelDwell();
      if (!frame.classList.contains('frost-preview')) return;
      dismissed = true;
      previewGlass(false);
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
      }
    });
    for (const button of frame.querySelectorAll('#menu,#about,#quick-other,[data-contents]')) {
      button.onclick = event => {
        const open = !menuOpen();
        showMenu(open, button);
        if (open && !event.detail) {
          const selector = button.id === 'quick-other' ? '.other-entry' :
            button.hasAttribute('data-contents') ? '.figure-list [aria-current]' : '#menu-links a';
          frame.querySelector(selector)?.focus({preventScroll:true});
        }
        if (open) {
          $('navigation').scrollTop = 0;
          if (button.id !== 'menu') revealCurrentPlate();
        }
      };
    }
    glass.onclick = () => showMenu(false);
    $('navigation').onclick = event => {
      if (!event.target.closest('a,.details,.project-intro,.all-projects h2,.menu-profile')) showMenu(false);
    };
    frame.querySelector('.figure-list [aria-current]')?.addEventListener('click', e => {
      e.preventDefault(); showMenu(false);
    });
    if (isReading()) {
      setSide(state.reverse);
      for (const btn of frame.querySelectorAll('[data-flip],#return-image')) btn.onclick = flip;
      const entry = history.state?.indexEntry;
      if (entry && /^#index(?:\/|$)/.test(entry.hash)) {
        $('all').href = entry.hash;
        $('all').onclick = e => {
          if (e.button || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
          e.preventDefault();
          indexFilter = entry.kind;
          history.back();
        };
      }
    }
    bindCredits();
    if (state.view === 'index') bindIndex();
    if (state.view !== 'cover') return;
    $('playback').onclick = () => setPlaying(!playing);
    $('switch-cover').onclick = () => turn(1);
    frame.addEventListener('focusin', e => {
      if (e.target.matches(':focus-visible') && !menuOpen()) setPlaying(false);
    });
    for (const row of frame.querySelectorAll('[data-portfolio]')) {
      row.onpointerenter = e => {
        if (e.pointerType !== 'mouse' || gesture) return;
        hovered = true;
        preview(first(row.dataset.portfolio));
      };
      row.onpointerleave = () => { hovered = false; schedule(); };
      row.onfocus = () => {
        if (row.matches(':focus-visible')) preview(first(row.dataset.portfolio));
      };
    }
    preview(current);
  }
  const views = {cover, plates:reader, project:reader, index:indexView, colophon};
  function render(restoreId) {
    const {view, p} = state;
    stopClock();
    disposeIndex?.();
    gesture = null;
    hovered = false;
    document.title = (isReading() ? [projectOf(p).title, p.title] : [labels[view]]).concat(author).join(' · ');
    main.className = 'page-' + view;
    main.innerHTML = views[view]();
    bindPage();
    if (restoreId && $(restoreId)) $(restoreId).focus({preventScroll:true});
    if (isReading()) {
      if (!projectOf(p).other) current = slides.includes(p) ? p : first(p.project);
      if (p.drawing) loadDetail(p, $('print').querySelector('img'));
      const next = sequence();
      const preload = new Image();
      preload.fetchPriority = 'low';
      const following = next[(next.indexOf(p) + 1) % next.length];
      preload.src = source(following, !following.bleed);
    }
  }
  function revealCreditProject() {
    if (state.view !== 'colophon') return;
    const project = main.querySelector('.credit-project[open]');
    if (project && project.getBoundingClientRect().bottom > innerHeight)
      project.querySelector('summary').scrollIntoView({block:'start',behavior:'instant'});
  }
  function navigate() {
    const old = state;
    state = locationState();
    if (dialog.open) dialog.close();
    const active = document.activeElement;
    const maintainFocus = document.documentElement.matches(':focus-within') && active.matches(':focus-visible');
    const same = old.view === state.view;
    const focusId = active.id.startsWith('item-') ? 'menu' : active.id;
    const position = state.view === 'index' && history.state?.indexPosition;
    if (position && categories.includes(position.kind)) indexFilter = position.kind;
    render(maintainFocus && same ? focusId : '');
    if (maintainFocus && document.activeElement === document.body) main.focus({preventScroll: true});
    if (position && position.hash === location.hash) {
      window.scrollTo({top:position.offset,behavior:'instant'});
      if (position.keyboard) $(position.item)?.focus({preventScroll:true});
    } else if (!same) window.scrollTo({top:0,behavior:'instant'});
    revealCreditProject();
  }
  function replace(hash) {
    if (location.hash === hash) return;
    try { history.replaceState(history.state, '', hash); navigate(); }
    catch { location.replace(hash); }
  }
  function turn(step) {
    if (state.view === 'cover') return preview(adjacent(step));
    const set = sequence();
    const n = (set.indexOf(state.p) + step + set.length) % set.length;
    replace(link(state.view, set[n]));
  }
  window.addEventListener('hashchange', navigate);
  main.addEventListener('click', e => {
    if (menuOpen()) return;
    if (e.target.closest('[data-enlarge]')) showViewer();
    const step = e.target.closest('[data-step]');
    if (step) turn(Number(step.dataset.step));
  });
  // One finger explores one image. Only the arrows (or a click on the
  // overview) can turn a page. Keep the offset as a fraction across resizes.
  let suppressClick = false;
  main.addEventListener('pointerdown', e => {
    if (gesture && gesture.id !== e.pointerId) {
      suppressClick = true;
      gesture = null;
      schedule();
      return;
    }
    if (!e.isPrimary || e.button !== 0) return;
    suppressClick = false;
    if (menuOpen() || dialog.open) return;
    const hit = e.target.closest('#switch-cover,#print,[data-portfolio]');
    if (!hit || (hit.dataset.portfolio && e.pointerType === 'mouse')) return;
    const cover = state.view === 'cover';
    const img = main.querySelector(cover ? '.scene img.on' : '#print img');
    if (!img) return;
    const p = cover ? plates.find(p => p.id === img.dataset.frame) : state.p;
    const range = Math.max(0, img.clientHeight * p.width / p.height - img.clientWidth);
    const [x,y] = getComputedStyle(img).objectPosition.split(' ');
    gesture = {id:e.pointerId, cover, img, p, range, x:e.clientX, y:e.clientY,
      left:parseFloat(x) * range / 100, vertical:y, moved:false};
    hit.setPointerCapture(e.pointerId);
    stopClock();
  });
  function moveImage(e) {
    const g = gesture;
    if (!g || e.pointerId !== g.id) return;
    const dx = e.clientX-g.x, dy = e.clientY-g.y;
    if (!g.moved) {
      if (Math.max(Math.abs(dx),Math.abs(dy)) < 6) return;
      suppressClick = true;
      if (Math.abs(dx) <= Math.abs(dy)) return;
      g.moved = true;
      if (g.cover) {
        current = g.p;
        setPlaying(false);
      }
      // Drawings start fully fitted on paper. A deliberate phone drag
      // enlarges a wide sheet to its available height for close reading.
      if (g.range && !g.cover && !g.p.bleed &&
          (e.pointerType === 'touch' || matchMedia('(max-width:900px)').matches)) {
        g.img.classList.add('exploring');
      }
    }
    if (!g.range || !(g.cover || g.p.bleed || g.img.classList.contains('exploring'))) return;
    const left = clamp(g.left-dx,0,g.range);
    g.img.style.objectPosition = (100*left/g.range)+'% '+g.vertical;
  }
  main.addEventListener('pointermove',moveImage);
  function finishGesture(e) {
    if (!gesture || e.pointerId !== gesture.id) return;
    if (e.type === 'pointerup') moveImage(e);
    else suppressClick = true;
    gesture = null;
    schedule();
  }
  main.addEventListener('pointerup',finishGesture);
  main.addEventListener('pointercancel',finishGesture);
  main.addEventListener('lostpointercapture',finishGesture);
  main.addEventListener('click', e => {
    if (suppressClick && e.detail) {
      suppressClick = false;
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  }, true);
  document.addEventListener('keydown', e => {
    if (e.altKey || e.metaKey || e.ctrlKey) return;
    if (dialog.open) {
      if (e.key === '+' || e.key === '=') zoomBy(1.5);
      else if (e.key === '-') zoomBy(1/1.5);
      else if (e.key === '0') fit();
      else if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)) {
        pan.x += e.key === 'ArrowLeft' ? 55 : e.key === 'ArrowRight' ? -55 : 0;
        pan.y += e.key === 'ArrowUp' ? 55 : e.key === 'ArrowDown' ? -55 : 0;
        drawZoom();
      } else return;
      e.preventDefault();
      return;
    }
    if (menuOpen()) {
      if (e.key === 'Escape') { e.preventDefault(); showMenu(false); }
      return;
    }
    if (state.view === 'cover') {
      if (e.key === 'Tab') setPlaying(false);
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); turn(e.key === 'ArrowLeft' ? -1 : 1); }
      return;
    }
    if (isReading() && (e.key.toLowerCase() === 't' || e.key === 'Escape' && state.reverse)) {
      e.preventDefault();
      if (!e.repeat) flip();
      return;
    }
    if (e.key === 'Escape') {
      if (isReading()) $('all').click();
      else if (state.view === 'colophon') $('return').click();
      else location.hash = link(state.from);
      return;
    }
    if (!isReading()) return;
    if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) {
      e.preventDefault();
      if (e.key === 'Home' || e.key === 'End') replace(link(state.view, sequence().at(e.key === 'Home' ? 0 : -1)));
      else turn(e.key === 'ArrowLeft' ? -1 : 1);
    }
  });

  // Zoom is relative to the fitted image, never to an assumed drawing scale.
  let scale = 1, pan = {x:0, y:0}, base = {w:1, h:1};
  const points = new Map();
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  function drawZoom() {
    const halfX = Math.max(0, (base.w * scale - field.clientWidth) / 2);
    const halfY = Math.max(0, (base.h * scale - field.clientHeight) / 2);
    pan.x = clamp(pan.x, -halfX, halfX);
    pan.y = clamp(pan.y, -halfY, halfY);
    large.style.width = base.w * scale + 'px';
    large.style.height = base.h * scale + 'px';
    large.style.transform = 'translate(calc(-50% + ' + pan.x + 'px),calc(-50% + ' + pan.y + 'px))';
    field.dataset.zoomed = scale > 1;
    $('minus').disabled = scale <= 1;
    $('plus').disabled = scale >= 8;
    $('fit').textContent = Math.round(100 * scale) + '%';
  }
  function fit() {
    const {width, height} = state.p;
    const factor = Math.min((field.clientWidth - 16) / width, (field.clientHeight - 16) / height);
    base = {w:width*factor, h:height*factor};
    scale = 1;
    pan = {x:0, y:0};
    drawZoom();
  }
  function zoomBy(factor, x=0, y=0) {
    const next = clamp(scale * factor, 1, 8);
    pan.x = x + (pan.x - x) * next / scale;
    pan.y = y + (pan.y - y) * next / scale;
    scale = next;
    drawZoom();
  }
  // Keep the preview visible while the full drawing decodes.
  async function loadDetail(p, target) {
    const detail = new Image();
    detail.src = await source(p, false);
    try { await detail.decode(); }
    catch { return; }
    if (state.p === p && target.isConnected && (target !== large || dialog.open)) {
      target.src = detail.src;
    }
  }
  function showViewer() {
    const p = state.p;
    dialog.setAttribute('aria-label', p.title);
    $('view-name').textContent = p.title;
    for (const [id,key] of [['exit','close'],['fit','fit'],['minus','zoomOut'],['plus','zoomIn']]) {
      $(id).title = labels[key];
      $(id).setAttribute('aria-label', labels[key]);
    }
    const original = $('print').querySelector('img');
    large.alt = original.alt;
    if (original.classList.contains('exploring')) {
      original.classList.remove('exploring');
      original.style.removeProperty('object-position');
    }
    large.src = source(p, true);
    loadDetail(p, large);
    field.classList.toggle('drawing', !!p.drawing);
    dialog.showModal();
    fit();
  }
  $('exit').onclick = () => dialog.close();
  $('fit').onclick = fit;
  $('plus').onclick = () => zoomBy(1.6);
  $('minus').onclick = () => zoomBy(1/1.6);
  dialog.addEventListener('close', () => {
    if (!dialog.open) { points.clear(); large.removeAttribute('src'); }
  });
  window.addEventListener('resize', () => {
    if (dialog.open) fit();
    const open = main.querySelector('.folio:is(.frost-preview,.unfolded)');
    if (open) prepareGlass(open);
  });
  const local = e => {
    const rect = field.getBoundingClientRect();
    return {x:e.clientX - rect.left - rect.width/2, y:e.clientY - rect.top - rect.height/2};
  };
  field.addEventListener('wheel', e => {
    if (e.ctrlKey && !e.deltaY) return;
    e.preventDefault();
    const {x,y} = local(e);
    zoomBy(Math.exp(clamp(-e.deltaY * (e.deltaMode ? .07 : .0025), -.7,.7)), x,y);
  }, {passive:false});
  let dragged = false, start;
  const distance = (a,b) => Math.hypot(a.x-b.x,a.y-b.y);
  field.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    field.setPointerCapture(e.pointerId);
    const pt = local(e);
    if (!points.size) { dragged = false; start = pt; } else dragged = true;
    points.set(e.pointerId, pt);
  });
  field.addEventListener('pointermove', e => {
    const old = points.get(e.pointerId);
    if (!old) return;
    const pt = local(e);
    if (!dragged && distance(pt,start) < 5) return;
    dragged = true;
    if (points.size === 1) {
      if (e.pointerType === 'touch' && scale === 1 && base.w > base.h &&
          Math.abs(pt.x-start.x) > Math.abs(pt.y-start.y)) {
        zoomBy(field.clientHeight/base.h);
      }
      pan.x += pt.x - old.x;
      pan.y += pt.y - old.y;
      drawZoom();
    } else if (points.size === 2) {
      const other = [...points.values()].find(v => v !== old);
      pan.x += (pt.x - old.x) / 2;
      pan.y += (pt.y - old.y) / 2;
      zoomBy(distance(pt,other) / Math.max(1,distance(old,other)), (pt.x+other.x)/2,(pt.y+other.y)/2);
    }
    points.set(e.pointerId,pt);
  });
  field.addEventListener('pointerup', e => {
    if (!points.delete(e.pointerId) || points.size || dragged) return;
    const pt = local(e);
    if (scale > 1) fit();
    else if (Math.abs(pt.x) > base.w / 2 || Math.abs(pt.y) > base.h / 2) dialog.close();
    else zoomBy(2.25,pt.x,pt.y);
  });
  field.addEventListener('pointercancel', e => {points.delete(e.pointerId); dragged = true;});
  render();
  revealCreditProject();
})();
