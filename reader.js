(() => {
  'use strict';
  const { projects, plates } = catalogue;
  const $ = id => document.getElementById(id);
  const main = $('main'), dialog = $('viewer'), field = $('viewfield'), large = $('large');
  const icon = (id, cls = '') => '<svg viewBox="0 0 ' + (id==='next' ? '40 20' : id==='out' ? '20 20' : '22 22') + '" class="icon ' + cls + '" aria-hidden="true"><use href="#' + id + '"/></svg>';
  const texts = {
    cover: ['Overview', '项目总览'], menu: ['Menu','菜单'], change: ['Switch cover image','切换封面'],
    plates: ['Plates', '图版'], index: ['Index', '索引'], colophon: ['Colophon', '版权页'],
    portfolio: ['Qiuyue Chen', '陈秋岳'],
    back: ['Back', '返回'], open: ['View project', '查看项目'],
    prev: ['Previous plate', '上一幅'], next: ['Next plate', '下一幅'],
    expand: ['Enlarge', '放大'], close: ['Close', '关闭'], zoomIn: ['Zoom in', '放大'],
    zoomOut: ['Zoom out', '缩小'], fit: ['Fit to screen', '适合屏幕'], sources: ['Image credits', '图像来源'],
    author: ['Design', '设计'], figures: ['Project plates', '本项目图版']
  };

  // The hash is the bookmark. It also works when opened from the filesystem.
  function locationState() {
    const parts = location.hash.slice(1).split('/');
    const zh = parts[0] === 'zh';
    if (zh) parts.shift();
    const [view, id, from] = parts;
    return {
      zh,
      view: ['plates', 'project', 'index', 'colophon'].includes(view) ? view : 'cover',
      p: plates.find(i => i.id === id) || plates[0],
      from: ['project', 'cover'].includes(from) ? from : id ? 'plates' : 'cover'
    };
  }
  let state = locationState();
  const read = pair => pair[state.zh ? 1 : 0];
  const t = name => read(texts[name]);
  function link(view, p = state.p, from = state.from, zh = state.zh) {
    if (view === 'cover') return zh ? '#zh/overview' : '#overview';
    const back = ['index','colophon'].includes(view) && ['project','cover'].includes(from);
    return '#' + (zh ? 'zh/' : '') + view + '/' + p.id + (back ? '/' + from : '');
  }
  function sequence() {
    return state.view === 'project' ? plates.filter(item => item.project === state.p.project) : plates;
  }
  function source(p, small) {
    const file = p.id + (small ? '-sm.webp' : '.webp');
    return 'assets/plates/' + file;
  }
  const first = key => plates.find(item => item.project === key);
  const coverKeys = Object.keys(projects).reverse();
  let coverKey = coverKeys[0];
  const isReading = () => ['project','plates'].includes(state.view);
  const origin = () => ['index','colophon'].includes(state.view) ? state.from : state.view;
  function byline() {
    const lang = state.zh ? 'en' : 'zh-Hans';
    return `<div class="byline">
      <button type="button" id="menu" aria-controls="navigation" aria-expanded="false" aria-label="${t('portfolio')} · ${t('menu')}">
        ${t('portfolio')}${icon('plus-shape','menu-sign')}
      </button>
      <button type="button" id="cover-language" lang="${lang}" aria-label="${state.zh ? 'English' : '切换至中文'}">${state.zh ? 'EN' : '中文'}</button>
    </div>`;
  }
  function plateLinks() {
    const {p, view} = state, project = projects[p.project];
    const title = view === 'project' ? project.title : t('plates');
    return `<div class="plate-directory">
      <div class="details">
        <h2>${title}</h2>
        ${view === 'project' ? `<p lang="en">${project.subtitle}</p><p>${read(project.place)}</p>` : ''}
      </div>
      <nav class="figure-list" aria-label="${t('figures')}">
        ${sequence().map((item, i) => `<a href="${link(view,item)}" id="item-${item.id}" ${item === p ? 'aria-current="page"' : ''}>
          <span>${read(item.title)}</span><span>${i+1}</span></a>`).join('')}
      </nav>
    </div>`;
  }
  function navigation() {
    const {p,view} = state;
    const pages = ['cover','index','plates','colophon'].filter(key => key !== view);
    return `<div class="glass" aria-hidden="true"></div>
      <div id="navigation" inert>
        <nav id="menu-links" aria-label="${t('menu')}">
          ${pages.map(key => `<a id="nav-${key}" href="${link(key,p,origin())}">${t(key)}</a>`).join('')}
        </nav>
        ${isReading() ? plateLinks() : ''}
      </div>`;
  }
  function cover() {
    return `<div class="folio" id="cover" data-cover="${coverKey}">
      <h1 class="sr-only">${t('portfolio')} · ${t('cover')}</h1>
      <div class="scene" aria-hidden="true">${coverKeys.map(key => {
        const plate = first(key);
        return `<img src="${source(plate, false)}" alt="" data-image="${key}" draggable="false"
          fetchpriority="${key === coverKey ? 'high' : 'low'}">`;
      }).join('')}</div>
      <button class="switch-cover" type="button" id="switch-cover" aria-label="${t('change')}"></button>
      ${navigation()}
      <footer class="cover-band">
        ${byline()}
        <nav class="cover-projects" aria-label="${t('cover')}">
          ${Object.entries(projects).map(([key,project])=>`<a data-portfolio="${key}" id="cover-${key}" href="${link('project',first(key))}">
            <span lang="en">${project.title}</span><span>${key}</span>
          </a>`).join('')}
        </nav>
      </footer>
    </div>`;
  }
  function art(p) {
    const title = read(p.title), name = projects[p.project].title;
    // Keep each drawing on white. Full-bleed views open to the uncropped original.
    const large = p.drawing ? '' : source(p,false), small = source(p,true);
    const srcset = p.drawing || p.bleed ? '' :
      ` srcset="${small} ${p.smallWidth || (p.width > p.height ? 1120 : 800)}w, ${large} ${p.width}w" sizes="100vw"`;
    return `<figure class="stage">
      <button type="button" class="print" id="print" data-enlarge aria-label="${t('expand')} · ${title}">
        <img draggable="false" width="${p.width}" height="${p.height}" alt="${name}, ${title}"
          src="${p.drawing ? small : large}"${srcset} fetchpriority="high">
      </button>
    </figure>`;
  }
  function arrows() {
    return `<div class="pager">
      <button type="button" id="prev" data-step="-1" aria-label="${t('prev')}">${icon('next','reverse')}</button>
      <button type="button" id="next-button" data-step="1" aria-label="${t('next')}">${icon('next')}</button>
    </div>`;
  }
  function closeTitle(title, view, id='all') {
    const destination = view === 'project' ? t('back') : t(view);
    return `<h1><a href="${link(view)}" class="leave" id="${id}" aria-label="${title} · ${destination}" title="${destination}">
      <span>${title}</span>${icon('close')}</a></h1>`;
  }
  function reader() {
    const {p,view} = state;
    const current = projects[p.project], caption = read(p.title);
    const set = sequence(), n = set.indexOf(p) + 1;
    const group = view === 'plates';
    const name = group ? t('plates') : current.title;
    const length = state.zh ? caption.length * 2 : caption.length;
    const long = length > 40 ? 'long' : length > 22 ? 'medium' : '';
    return `<article id="spread" class="folio reading ${p.bleed ? 'bleed' : 'sheet'}" data-plate="${p.id}">
      ${art(p)}
      <div class="page-head">
        ${closeTitle(name, 'cover')}
        <button class="count" type="button" data-contents aria-label="${t('figures')} · ${n}/${set.length}" title="${t('figures')}">
          <span aria-live="polite">${n}/${set.length}</span>
        </button>
      </div>
      ${navigation()}
      <footer class="cover-band">
        ${byline()}
        <div class="folio-line">
          ${group ? `<a id="enter" href="${link('project')}" class="enter" aria-label="${t('open')} · ${current.title}">
            <span class="caption">${caption}</span><span lang="en">${current.title}${icon('out')}</span></a>`
          : `<button type="button" class="figure-name ${long}" data-contents title="${t('figures')}">${caption}</button>`}
          ${arrows()}
        </div>
      </footer>
    </article>`;
  }
  function leaf(body) {
    return `<article class="folio leaf">
      <div class="page-head">${closeTitle(t(state.view),state.from,'return')}</div>
      <div class="body-copy">${body}</div>
      ${navigation()}
      <footer class="cover-band">${byline()}<a class="back" href="${link(state.from)}">${icon('next','reverse')}${t(state.from === 'project' ? 'back' : state.from)}</a></footer>
    </article>`;
  }
  function indexView() {
    return leaf(`<ol class="directory">${Object.entries(projects).map(([key,item]) => {
      const target = state.p.project === key ? state.p : first(key);
      return `<li><a class="entry" id="project-${key}" href="${link('project',target)}">
        <div><h2 lang="en">${item.title}</h2><p lang="en">${item.subtitle}</p></div>
        <span class="entry-place">${read(item.place)}</span>
        <span class="project-key">${key}</span></a></li>`;
    }).join('')}</ol>`);
  }
  const sourceLink = ([name, href]) => href
    ? `<a href="${href}" target="_blank" rel="noopener noreferrer" lang="en">${name}${icon('out')}</a>`
    : `<span lang="en">${name}</span>`;
  function colophon() {
    return leaf(`<div class="credits">
      <div><h2>${t('author')}</h2><p lang="en">Qiuyue Chen</p><p lang="zh-Hans">陈秋岳</p></div>
      <div class="credit-groups"><h2>${t('sources')}</h2>
        ${Object.entries(projects).map(([key,item]) => `<section>
          <h3 lang="en">${item.title}</h3>
          <ul>${item.sources.map(s => '<li>' + sourceLink(s) + '</li>').join('')}</ul>
        </section>`).join('')}
      </div>
    </div>`);
  }
  function preview(key) {
    coverKey = key;
    if ($('cover')) $('cover').dataset.cover = key;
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
    $('menu').setAttribute('aria-label', t('portfolio') + ' · ' + t(open ? 'close' : 'menu'));
    $('navigation').inert = !open;
    for (const el of frame.querySelectorAll('.stage,.page-head,.folio-line,.body-copy,.back,.switch-cover')) el.inert = open;
    if (!open && openedBy?.isConnected && !document.activeElement.closest('.byline')) {
      openedBy.focus({preventScroll:true});
    }
  }
  function bindPage() {
    const frame = main.querySelector('.folio');
    // No hover, focus or page load can enable the glass. It belongs to the menu.
    for (const button of frame.querySelectorAll('#menu,[data-contents]')) {
      button.onclick = event => {
        const open = !menuOpen();
        showMenu(open, button);
        if (open && !event.detail) {
          const selector = button.id === 'menu' ? '#menu-links a' : '.figure-list [aria-current]';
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
      if (!event.target.closest('a,.details')) showMenu(false);
    };
    $('cover-language').onclick = () => {
      const keep = menuOpen();
      const fromContents = keep && openedBy?.matches('[data-contents]');
      const scroll = $('navigation').scrollTop;
      replace(link(state.view, state.p, state.from, !state.zh));
      if (keep) {
        showMenu(true, fromContents ? main.querySelector('.count') : $('menu'));
        $('navigation').scrollTop = scroll;
        if (fromContents || scroll) revealCurrentPlate();
      }
    };
    frame.querySelector('.figure-list [aria-current]')?.addEventListener('click', e => {
      e.preventDefault(); showMenu(false);
    });
    if (state.view !== 'cover') return;
    $('switch-cover').onclick = () => turn(1);
    for (const row of frame.querySelectorAll('[data-portfolio]')) {
      row.onpointerenter = e => {
        if (e.pointerType === 'mouse') preview(row.dataset.portfolio);
      };
      row.onfocus = () => preview(row.dataset.portfolio);
    }
  }
  const views = {cover, plates: reader, project: reader, index: indexView, colophon};
  function render(restoreId) {
    const {view, p, zh} = state;
    document.documentElement.lang = zh ? 'zh-Hans' : 'en';
    document.title = (isReading() ? [projects[p.project].title, read(p.title)] : [t(view)]).concat(t('portfolio')).join(' · ');
    main.className = 'page-' + view;
    main.innerHTML = views[view]();
    bindPage();
    if (restoreId && $(restoreId)) $(restoreId).focus({preventScroll:true});
    if (isReading()) {
      coverKey = p.project;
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
    render(maintainFocus && same ? focusId : '');
    if (maintainFocus && document.activeElement === document.body) main.focus({preventScroll: true});
    if (!same) window.scrollTo({top:0,behavior:'instant'});
  }
  function replace(hash) {
    if (location.hash === hash) return;
    try { history.replaceState(null, '', hash); navigate(); }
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
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); turn(1); }
      return;
    }
    if (e.key === 'Escape') {
      location.hash = link(['project','plates'].includes(state.view) ? 'cover' : state.from);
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
    dialog.setAttribute('aria-label', read(p.title));
    $('view-name').textContent = read(p.title);
    for (const [id,key] of [['exit','close'],['fit','fit'],['minus','zoomOut'],['plus','zoomIn']]) {
      $(id).title = t(key);
      $(id).setAttribute('aria-label', t(key));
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
