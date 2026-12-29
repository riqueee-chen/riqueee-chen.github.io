(() => {
  'use strict';
  const { author, projects, plates, ui, bio, contact, photoCredits } = catalogue;
  const projectOf = p => projects[p.project];
  const readers = ['plates','project'];
  const $ = id => document.getElementById(id);
  const main = $('main'), dialog = $('viewer'), field = $('viewfield'), large = $('large');
  const icon = (id, cls = '') => '<svg viewBox="0 0 ' + (id==='next' ? '40 20' : id==='out' ? '20 20' : '22 22') + '" class="icon ' + cls + '" aria-hidden="true"><use href="#' + id + '"/></svg>';
  const labels = {
    cover: 'Overview', menu: 'Menu', change: 'Switch cover image',
    plates: 'Plates', index: 'Index', colophon: 'Colophon',
    back: 'Back', open: 'View project', prev: 'Previous plate', next: 'Next plate',
    expand: 'Enlarge', close: 'Close', zoomIn: 'Zoom in', zoomOut: 'Zoom out',
    fit: 'Fit to screen', sources: 'Image credits', design: 'Design', figures: 'Project plates',
    note: 'Text', image: 'Image', ...ui
  };
  const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;')
    .replaceAll('>','&gt;').replaceAll('"','&quot;');

  function locationState() {
    // Keep old bookmarks on the same plate and normalize the address in place.
    const raw = location.hash.slice(1);
    const route = raw.replace(/^zh(?:\/|$)/, '');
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
    return 'assets/plates/' + file;
  }
  const first = key => plates.find(item => item.project === key);
  const coverKeys = Object.keys(projects);
  let coverKey = coverKeys.at(-1);
  const isReading = () => readers.includes(state.view);
  const origin = () => ['index','colophon'].includes(state.view) ? state.from : state.view;
  function byline() {
    return `<div class="byline">
      <button type="button" id="menu" aria-controls="navigation" aria-expanded="false" aria-label="${author} · ${labels.menu}">
        ${author}${icon('plus-shape','menu-sign')}
      </button>
    </div>`;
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
      ${project.intro ? `<p class="project-intro">${escape(project.intro)}</p>` : ''}
    </div>`;
  }
  function navigation() {
    const {p,view} = state;
    const pages = ['cover','index','colophon'].filter(key => key !== view);
    return `<div class="glass" aria-hidden="true"></div>
      <div id="navigation" inert>
        <nav id="menu-links" aria-label="${labels.menu}">
          ${pages.map(key => `<a id="nav-${key}" href="${link(key,p,origin())}">${labels[key]}</a>`).join('')}
        </nav>
        ${isReading() ? plateLinks() : view === 'cover' ? profile('menu-profile') : ''}
      </div>`;
  }
  function cover() {
    return `<div class="folio" id="cover" data-cover="${coverKey}">
      <h1 class="sr-only">${author} · ${labels.cover}</h1>
      <div class="scene" aria-hidden="true">${coverKeys.map(key => {
        const plate = first(key);
        return `<img class="${key === coverKey ? 'on' : ''}" src="${source(plate, key !== coverKey)}" alt="" data-image="${key}" draggable="false"
          fetchpriority="${key === coverKey ? 'high' : 'low'}">`;
      }).join('')}</div>
      <button class="switch-cover" type="button" id="switch-cover" aria-label="${labels.change}"></button>
      <nav class="cover-head" aria-label="${labels.menu}">
        <a id="quick-index" href="#index"><span class="grid-sign" aria-hidden="true"></span>${labels.index}</a>
        <button type="button" id="about" aria-expanded="false" aria-controls="navigation">${labels.about}</button>
        ${contactLink(labels.contact,'quick-contact')}
      </nav>
      ${navigation()}
      <footer class="cover-band">
        ${byline()}
        <nav class="cover-projects" aria-label="${labels.cover}">
          ${Object.entries(projects).map(([key,project])=>`<a data-portfolio="${key}" id="cover-${key}" href="${link('project',first(key))}">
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
    return `<div class="${cls}">
      <div class="statement">${bio.map(line=>`<p>${escape(line)}</p>`).join('')}</div>
      <div class="get-in-touch"><span>${labels.contact}</span>${contactLink(contact.name,cls+'-contact')}</div>
    </div>`;
  }

  // This is a contact sheet. Load small previews on demand, never on cover load.
  const categories = ['all','views','drawings','models'];
  const kindOf = p => p.kind || (p.drawing ? 'drawings' : 'views');
  let indexFilter = 'all';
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
    const headings = Object.entries(projects);
    return `<article class="folio archive">
      <h1 class="sr-only">${author} · ${labels.index}</h1>
      ${navigation()}
      <div class="index-corner">${byline()}</div>
      <div class="index-content">
        <div class="archive-head">
          ${profile('index-profile')}
          <nav class="project-selector" aria-label="${labels.projects}">
            <h2>${labels.work}</h2>
            <div class="selection">${groupLinks(headings)}</div>
            <h2 class="other-title">${labels.other}</h2>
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
      </div>
    </article>`;
  }
  function bindIndex() {
    const box = main.querySelector('.live-preview');
    const filters = [...main.querySelectorAll('[data-kind]')];
    const names = [...main.querySelectorAll('[data-group]')];
    const links = [...$('thumbnails').children];
    const tiles = new Map(plates.map((p,i)=>[p,links[i]]));
    const clear = () => {
      box.hidden = true;
      $('thumbnails').classList.remove('for-project');
      main.querySelectorAll('.highlight').forEach(el=>el.classList.remove('highlight'));
    };
    function inspect(p, entireProject) {
      clear();
      if (!p) return;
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
    function applyFilter(value) {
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
    }
    for (const button of filters) button.onclick = () => applyFilter(button.dataset.kind);
    for (const el of names.concat(links)) {
      el.addEventListener('click', e => {
        if (!el.hasAttribute('href') || e.button || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
        const entry = { hash:location.hash || '#index', item:el.id, offset:window.scrollY,
          kind:indexFilter, keyboard:e.detail===0 };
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
      const columns = getComputedStyle($('thumbnails')).gridTemplateColumns.split(' ').length;
      const step = {ArrowLeft:-1, ArrowRight:1, ArrowUp:-columns, ArrowDown:columns, Home:-index, End:visible.length-index-1};
      e.preventDefault();
      visible[Math.max(0,Math.min(index+step[e.key],visible.length-1))].focus();
    };
    applyFilter(indexFilter);
  }

  const sourceLink = ([name, href]) => href
    ? `<a href="${escape(href)}" target="_blank" rel="noopener noreferrer">${escape(name)}${icon('out')}</a>`
    : `<span>${escape(name)}</span>`;
  function imageSources() {
    return `<details class="photographs">
      <summary>${labels.photos} (${photoCredits.length})</summary>
      <ol>${photoCredits.map(([name,href,licence,terms,changes,source,title])=>`<li>
          <div class="photographer">${escape(name)}</div>
          <a class="photo-source" href="${escape(href)}" target="_blank" rel="noopener noreferrer" title="${escape(title)}">${escape(source)}${icon('out')}</a>
          <div>${sourceLink([licence,terms])}</div><div>${escape(changes)}</div>
        </li>`).join('')}</ol>
    </details>`;
  }
  function colophon() {
    return leaf(`<div class="credits">
      <div><h2>${labels.design}</h2><p>${author}</p>${contactLink(contact.name,'credits-contact')}</div>
      <div class="credit-groups"><h2>${labels.sources}</h2>
        ${Object.entries(projects).filter(([,item])=>item.role || item.sources.length).map(([key,item]) => `<section>
          <h3>${item.title}</h3>
          ${item.role ? `<p class="role">${item.role.map(escape).join('<br>')}</p>` : ''}
          <ul>${item.sources.map(s => '<li>' + sourceLink(s) + '</li>').join('')}</ul>
          ${key==='02' ? imageSources() : ''}
        </section>`).join('')}
      </div>
    </div>`);
  }
  function preview(key) {
    coverKey = key;
    if (!$('cover')) return;
    $('cover').dataset.cover = key;
    for (const image of main.querySelectorAll('[data-image]')) {
      const selected = image.dataset.image === key;
      if (selected) {
        const full = source(first(key),false);
        if (image.getAttribute('src') !== full) {
          image.setAttribute('fetchpriority','high');
          image.src = full;
        }
      }
      image.classList.toggle('on', selected);
    }
  }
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
      $('nav-'+dest).href = link(dest,state.p,state.view);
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
    if (open) openedBy = trigger || $('menu');
    frame.classList.toggle('unfolded', open);
    $('menu').setAttribute('aria-expanded', String(open));
    frame.querySelector('.count')?.setAttribute('aria-expanded', String(open));
    frame.querySelector('#about')?.setAttribute('aria-expanded', String(open));
    $('menu').setAttribute('aria-label', author + ' · ' + (open ? labels.close : labels.menu));
    $('navigation').inert = !open;
    for (const el of frame.querySelectorAll('.stage,.verso,.page-head,.folio-line,.body-copy,.back,.switch-cover,.cover-head,.index-content')) el.inert = open;
    if (!open && openedBy?.isConnected && !document.activeElement.closest('.byline')) {
      openedBy.focus({preventScroll:true});
    }
  }
  function bindPage() {
    const frame = main.querySelector('.folio');
    // No hover, focus or page load can enable the glass. It belongs to the menu.
    for (const button of frame.querySelectorAll('#menu,#about,[data-contents]')) {
      button.onclick = event => {
        const open = !menuOpen();
        showMenu(open, button);
        if (open && !event.detail) {
          const selector = button.hasAttribute('data-contents') ? '.figure-list [aria-current]' : '#menu-links a';
          frame.querySelector(selector)?.focus({preventScroll:true});
        }
        if (open) {
          $('navigation').scrollTop = 0;
          if (button.id !== 'menu') revealCurrentPlate();
        }
      };
    }
    frame.querySelector('.glass').onclick = () => showMenu(false);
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
    if (state.view === 'index') bindIndex();
    if (state.view !== 'cover') return;
    $('switch-cover').onclick = () => turn(1);
    for (const row of frame.querySelectorAll('[data-portfolio]')) {
      row.onpointerenter = e => {
        if (e.pointerType === 'mouse') preview(row.dataset.portfolio);
      };
      row.onfocus = () => preview(row.dataset.portfolio);
    }
  }
  const views = {cover, plates:reader, project:reader, index:indexView, colophon};
  function render(restoreId) {
    const {view, p} = state;
    document.title = (isReading() ? [projectOf(p).title, p.title] : [labels[view]]).concat(author).join(' · ');
    main.className = 'page-' + view;
    main.innerHTML = views[view]();
    bindPage();
    if (restoreId && $(restoreId)) $(restoreId).focus({preventScroll:true});
    if (isReading()) {
      if (projects[p.project]) coverKey = p.project;
      if (p.drawing) loadDetail(p, $('print').querySelector('img'));
      const next = sequence();
      const preload = new Image();
      preload.fetchPriority = 'low';
      const following = next[(next.indexOf(p) + 1) % next.length];
      preload.src = source(following, !following.bleed);
    }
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
  }
  function replace(hash) {
    if (location.hash === hash) return;
    try { history.replaceState(history.state, '', hash); navigate(); }
    catch { location.replace(hash); }
  }
  function turn(step) {
    if (state.view === 'cover') return preview(coverKeys[(coverKeys.indexOf(coverKey) + step + coverKeys.length) % coverKeys.length]);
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
  let swipeStart = null, suppressClick = false;
  main.addEventListener('touchstart', e => {
    swipeStart = !menuOpen() && e.touches.length === 1 && (isReading() || state.view === 'cover') &&
      !e.target.closest('a, .pager, .figure-list') ? e.touches[0] : null;
    suppressClick = false;
  }, {passive:true});
  main.addEventListener('touchend', e => {
    if (!swipeStart) return;
    const dx = e.changedTouches[0].clientX - swipeStart.clientX;
    const dy = e.changedTouches[0].clientY - swipeStart.clientY;
    swipeStart = null;
    if (Math.abs(dx) > Math.max(42, Math.abs(dy) * 1.6)) {
      suppressClick = true;
      turn(dx > 0 ? -1 : 1);
      setTimeout(() => suppressClick = false, 350);
    }
  }, {passive:true});
  main.addEventListener('touchcancel', () => {swipeStart = null;});
  main.addEventListener('click', e => {
    if (suppressClick && e.detail) { e.preventDefault(); e.stopImmediatePropagation(); }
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
    large.alt = $('print').querySelector('img').alt;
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
  window.addEventListener('resize', () => { if (dialog.open) fit(); });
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
})();
