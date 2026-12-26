(() => {
'use strict';

/* Build the data-driven parts of the deck before anything queries the DOM.
   Park figures live in parks.js, markup in park-templates.js, translations in i18n.js. */
document.getElementById('regionalMapMount').innerHTML = SOIP_REGIONAL_MAP_SVG;
SOIP_PARKS.forEach((park) => {
  document.querySelector(`[data-slide-id="${park.id}-masterplan"]`).insertAdjacentHTML('beforebegin', renderOverviewSlide(park));
});

/* Masterplans live inside each overview (Masterplan tab): move the interactive canvas
   out of the legacy masterplan slide, then drop that slide from the deck. */
const MASTERPLAN_SOURCES = {
  'phuoc-binh': ['#masterplanVisual', '.lot-inspector'],
  'giang-dien': ['#giangMasterplanCanvas'],
  'hiep-phuoc': ['.hiep-masterplan-reference'],
  'phuoc-an': ['#phuocAnMasterplanCanvas'],
  'dat-do': ['#datDoMasterplanCanvas'],
  'ong-keo': ['#ongKeoMasterplanCanvas'],
};
const hiepPlotData = [];
SOIP_PARKS.forEach((park) => {
  const source = document.querySelector(`[data-slide-id="${park.id}-masterplan"]`);
  const host = document.querySelector(`[data-masterplan-host="${park.id}"]`);
  if (!source) return;
  if (host) {
    (MASTERPLAN_SOURCES[park.id] || []).forEach((selector) => {
      const node = source.querySelector(selector);
      if (node) host.appendChild(node);
    });
  }
  if (park.id === 'hiep-phuoc') {
    source.querySelectorAll('.hiep-plot-list li').forEach((item) => {
      hiepPlotData.push({
        code: item.querySelector('span')?.textContent.trim() || '',
        hectares: item.querySelector('strong')?.textContent.trim() || '',
        area: item.querySelector('small')?.textContent.trim() || '',
      });
    });
  }
  source.remove();
});
document.querySelector('.opportunity-grid').innerHTML = SOIP_PARKS.map(renderSelectorCard).join('');
document.querySelector('.established-rows').innerHTML = SOIP_ESTABLISHED_PARKS.map(renderEstablishedRow).join('');
document.querySelector('.comparison-matrix').insertAdjacentHTML('beforeend', SOIP_PARKS.map(renderComparisonRow).join(''));
document.querySelector('.closing-ticker-track').innerHTML = renderTickerGroup(SOIP_PARKS, false) + renderTickerGroup(SOIP_PARKS, true);

const STAGE_WIDTH = 1920;
const STAGE_HEIGHT = 1080;
const stage = document.getElementById('presentationStage');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let currentLanguage = localStorage.getItem('soip-language') === 'vi' ? 'vi' : 'en';

const originalTextNodes = new WeakMap();

function t(english) {
  return currentLanguage === 'vi' ? (vietnameseText.get(english) || english) : english;
}

function applyStaticLanguage() {
  document.documentElement.lang = currentLanguage === 'vi' ? 'vi' : 'en';
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || parent.closest('svg, script, style, #navLanguageCode')) return NodeFilter.FILTER_REJECT;
      return node.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    },
  });

  let node = walker.nextNode();
  while (node) {
    const value = node.nodeValue;
    const trimmed = value.trim();
    if (!originalTextNodes.has(node)) originalTextNodes.set(node, trimmed);
    const source = originalTextNodes.get(node);
    node.nodeValue = value.replace(trimmed, t(source));
    node = walker.nextNode();
  }

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
}

const overviewMapControllers = {};
const masterplanControllers = [];

const mobileDeckQuery = window.matchMedia('(max-width: 1024px)');
function isMobileDeck() {
  return mobileDeckQuery.matches;
}

function updateStageScale() {
  const mobile = isMobileDeck();
  document.documentElement.classList.toggle('is-mobile-deck', mobile);
  if (mobile) {
    document.documentElement.style.setProperty('--stage-scale', '1');
    stage.style.transform = 'none';
    return;
  }
  const scale = Math.min(window.innerWidth / STAGE_WIDTH, window.innerHeight / STAGE_HEIGHT);
  document.documentElement.style.setProperty('--stage-scale', String(scale));
  const x = (window.innerWidth - STAGE_WIDTH * scale) / 2;
  const y = (window.innerHeight - STAGE_HEIGHT * scale) / 2;
  stage.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
}

updateStageScale();
window.addEventListener('resize', updateStageScale, { passive: true });
mobileDeckQuery.addEventListener?.('change', updateStageScale);

const vietnameseName = (name) => vietnameseText.get(name) || name;
const slideDefinitions = [
  { id: 'hero', title: { en: 'Introduction', vi: 'Mở đầu' } },
  { id: 'dong-nai-overview', title: { en: 'Dong Nai Province', vi: 'Tổng quan Đồng Nai' } },
  { id: 'portfolio-map', title: { en: 'Portfolio Map', vi: 'Bản đồ danh mục' } },
  { id: 'portfolio-selector', title: { en: 'Who We Are', vi: 'Về chúng tôi' } },
  ...SOIP_PARKS.flatMap((park) => [
    { id: `${park.id}-overview`, title: { en: `${park.name} Overview`, vi: `Tổng quan ${vietnameseName(park.name)}` } },
  ]),
  { id: 'phuoc-an-port', title: { en: 'Phuoc An Port', vi: 'Cảng Phước An' } },
  { id: 'jsc-vietnam', title: { en: 'JSC Vietnam', vi: 'Nhà xưởng JSC' } },
  { id: 'portfolio-comparison', title: { en: 'Portfolio Comparison', vi: 'So sánh danh mục' } },
  { id: 'closing', title: { en: 'Closing', vi: 'Kết thúc' } },
];

const slides = slideDefinitions.map((definition) => ({
  ...definition,
  element: document.querySelector(`[data-slide-id="${definition.id}"]`),
}));

const navHome = document.getElementById('navHome');
const navPrev = document.getElementById('navPrev');
const navNext = document.getElementById('navNext');
const navMenu = document.getElementById('navMenu');
const navPdf = document.getElementById('navPdf');
const navLanguage = document.getElementById('navLanguage');
const navLanguageFlag = document.getElementById('navLanguageFlag');
const navLanguageCode = document.getElementById('navLanguageCode');
const flagMarkupByLanguage = {
  vi: '<rect width="44" height="30" fill="#da251d"/><path d="M22 7.5 24.35 14.59 31.8 14.59 25.72 18.91 28.07 26 22 21.68 15.93 26 18.28 18.91 12.2 14.59 19.65 14.59Z" fill="#ff0"/>',
  en: '<rect width="44" height="30" fill="#00247d"/><path d="M0 0 44 30M44 0 0 30" stroke="#fff" stroke-width="6"/><path d="M0 0 44 30M44 0 0 30" stroke="#cf142b" stroke-width="2"/><path d="M22 0V30M0 15H44" stroke="#fff" stroke-width="10"/><path d="M22 0V30M0 15H44" stroke="#cf142b" stroke-width="6"/>',
};
const navNumber = document.getElementById('navNumber');
const navTitle = document.getElementById('navTitle');
const slideMenu = document.getElementById('slideMenu');
const navFullscreen = document.getElementById('navFullscreen');
const deckProgress = document.getElementById('deckProgress');
let currentSlideIndex = 0;
const slideIndexById = Object.fromEntries(slideDefinitions.map((slide, index) => [slide.id, index]));

function showSlideById(id, options) {
  showSlide(slideIndexById[id], options);
}

/* Menu: deck sections as chips, then one row per park with its overview and masterplan. */
function renderSlideMenu() {
  const chip = (id) => {
    const index = slideIndexById[id];
    return `<button type="button" role="menuitem" data-menu-slide="${index}"><span class="menu-index">${String(index + 1).padStart(2, '0')}</span><span>${slideDefinitions[index].title[currentLanguage]}</span></button>`;
  };
  const parkButton = (park, kind) => {
    const index = slideIndexById[`${park.id}-${kind}`];
    const label = kind === 'overview' ? t('Overview') : t('Masterplan');
    return `<button type="button" role="menuitem" data-menu-slide="${index}" aria-label="${t(park.name)} · ${label}"><span class="menu-index">${String(index + 1).padStart(2, '0')}</span><span>${label}</span></button>`;
  };
  const opening = ['hero', 'dong-nai-overview', 'portfolio-map', 'portfolio-selector'];
  const ecosystem = ['phuoc-an-port', 'jsc-vietnam'];
  const closing = ['portfolio-comparison', 'closing'];

  slideMenu.innerHTML = `
    <div class="menu-section" role="group" aria-label="${t('Portfolio')}">
      <p>${t('Portfolio')}</p>
      <div class="menu-chips">${opening.map(chip).join('')}</div>
    </div>
    <div class="menu-section" role="group" aria-label="${t('Industrial parks')}">
      <p>${t('Industrial parks')}</p>
      ${SOIP_PARKS.map((park) => `
        <div class="menu-park" data-menu-park="${park.id}">
          <img src="${park.card.thumb}" alt="" loading="lazy">
          <span class="menu-park-name"><strong>${t(park.name)}</strong><small>${t(park.province)}</small></span>
          ${parkButton(park, 'overview')}
        </div>`).join('')}
    </div>
    <div class="menu-section" role="group" aria-label="${t('Ecosystem infrastructure')}">
      <p>${t('Ecosystem infrastructure')}</p>
      <div class="menu-chips" style="--menu-chips: 2">${ecosystem.map(chip).join('')}</div>
    </div>
    <div class="menu-section" role="group" aria-label="${t('Summary')}">
      <div class="menu-chips" style="--menu-chips: 2">${closing.map(chip).join('')}</div>
    </div>`;

  slideMenu.querySelectorAll('[data-menu-slide]').forEach((button) => {
    button.addEventListener('click', () => showSlide(Number(button.dataset.menuSlide)));
  });
}

function menuButtons() {
  return [...slideMenu.querySelectorAll('[data-menu-slide]')];
}

function openSlideMenu() {
  slideMenu.classList.add('is-open');
  navMenu.setAttribute('aria-expanded', 'true');
  (slideMenu.querySelector('button.is-current') || menuButtons()[0])?.focus({ preventScroll: true });
}

slideMenu.addEventListener('keydown', (event) => {
  const buttons = menuButtons();
  const position = buttons.indexOf(document.activeElement);
  const moves = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
  if (event.key in moves) {
    event.preventDefault();
    event.stopPropagation();
    buttons[(position + moves[event.key] + buttons.length) % buttons.length].focus();
  } else if (event.key === 'Home' || event.key === 'End') {
    event.preventDefault();
    event.stopPropagation();
    buttons[event.key === 'Home' ? 0 : buttons.length - 1].focus();
  } else if (event.key === 'Escape' || event.key === 'Tab') {
    if (event.key === 'Escape') event.preventDefault();
    event.stopPropagation();
    closeSlideMenu();
    navMenu.focus({ preventScroll: true });
  }
});

/* Fullscreen: hidden where the browser does not allow it (e.g. iPhone Safari). */
function toggleFullscreen() {
  if (document.fullscreenElement) document.exitFullscreen?.();
  else document.documentElement.requestFullscreen?.().catch(() => {});
}

function updateFullscreenButton() {
  const active = Boolean(document.fullscreenElement);
  navFullscreen.setAttribute('aria-pressed', String(active));
  navFullscreen.setAttribute('aria-label', t(active ? 'Exit fullscreen' : 'Fullscreen'));
  navFullscreen.title = navFullscreen.getAttribute('aria-label');
}

navFullscreen.hidden = !document.fullscreenEnabled;

/* Portrait phones: offer landscape fullscreen (Android) or let the viewer continue as is. */
const rotateHintFullscreen = document.getElementById('rotateHintFullscreen');
rotateHintFullscreen.hidden = !document.fullscreenEnabled;
rotateHintFullscreen.addEventListener('click', async () => {
  try {
    await document.documentElement.requestFullscreen();
    await screen.orientation?.lock?.('landscape');
  } catch (_) { /* orientation lock is not available everywhere */ }
});
document.getElementById('rotateHintDismiss').addEventListener('click', () => {
  document.documentElement.classList.add('rotate-dismissed');
  try { sessionStorage.setItem('soip-rotate-dismissed', '1'); } catch (_) { /* storage unavailable */ }
});
try {
  if (sessionStorage.getItem('soip-rotate-dismissed') === '1') document.documentElement.classList.add('rotate-dismissed');
} catch (_) { /* storage unavailable */ }
navFullscreen.addEventListener('click', toggleFullscreen);
document.addEventListener('fullscreenchange', updateFullscreenButton);

function closeSlideMenu() {
  slideMenu.classList.remove('is-open');
  navMenu.setAttribute('aria-expanded', 'false');
}

function updateNavigator() {
  const current = slideDefinitions[currentSlideIndex];
  navNumber.textContent = `${String(currentSlideIndex + 1).padStart(2, '0')} / ${String(slideDefinitions.length).padStart(2, '0')}`;
  navTitle.textContent = current.title[currentLanguage];
  navHome.disabled = currentSlideIndex === 0;
  navPrev.disabled = currentSlideIndex === 0;
  navNext.disabled = currentSlideIndex === slideDefinitions.length - 1;

  menuButtons().forEach((button) => {
    const isCurrent = Number(button.dataset.menuSlide) === currentSlideIndex;
    button.classList.toggle('is-current', isCurrent);
    button.setAttribute('aria-current', isCurrent ? 'page' : 'false');
  });
  slideMenu.querySelectorAll('[data-menu-park]').forEach((row) => {
    row.classList.toggle('is-current', current.id.startsWith(`${row.dataset.menuPark}-`));
  });
  deckProgress.parentElement.style.setProperty('--deck-progress', String((currentSlideIndex + 1) / slideDefinitions.length));
}

function animateCounters(container) {
  if (!container || reducedMotion.matches) return;
  container.querySelectorAll('.metric-strip > div > strong, .comparison-metric > strong, .bento-stat-value[data-count]').forEach((strong) => {
    const node = strong.childNodes[0];
    if (!node || node.nodeType !== Node.TEXT_NODE) return;
    const original = node.textContent;
    const leadingWhitespace = original.match(/^\s*/)[0];
    const match = original.slice(leadingWhitespace.length).match(/^(\d[\d,]*(?:\.\d+)?)/);
    if (!match) return;
    const numberText = match[1];
    const target = parseFloat(numberText.replace(/,/g, ''));
    if (!Number.isFinite(target)) return;
    const trailing = original.slice(leadingWhitespace.length + numberText.length);
    if (trailing.startsWith('/')) return;
    /* Years are dates, not quantities: leave them static. */
    if (/^\d{4}$/.test(numberText) && target >= 1900 && target <= 2100 && !trailing.trim()) return;
    const padLength = /^0\d/.test(numberText) ? numberText.length : 0;
    const grouped = numberText.includes(',');
    const decimals = numberText.includes('.') ? numberText.split('.')[1].length : 0;
    const duration = 900;
    const startTime = performance.now();
    function tick(now) {
      const progress = Math.min(1, Math.max(0, (now - startTime) / duration));
      const eased = 1 - Math.pow(1 - progress, 3);
      if (progress < 1) {
        const value = target * eased;
        const text = grouped
          ? value.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
          : value.toFixed(decimals).padStart(padLength, '0');
        node.textContent = `${leadingWhitespace}${text}${trailing}`;
        requestAnimationFrame(tick);
      } else {
        node.textContent = original;
      }
    }
    requestAnimationFrame(tick);
  });
}

function showSlide(index, options = {}) {
  const nextIndex = Math.max(0, Math.min(slides.length - 1, index));
  currentSlideIndex = nextIndex;
  stage.classList.toggle('is-closing', slideDefinitions[nextIndex].id === 'closing');

  slides.forEach((slide, slideIndex) => {
    const active = slideIndex === nextIndex;
    slide.element.classList.toggle('is-active', active);
    slide.element.classList.toggle('active', active);
    slide.element.classList.toggle('visible', active);
    slide.element.setAttribute('aria-hidden', active ? 'false' : 'true');
    if (active && isMobileDeck()) slide.element.scrollTop = 0;

    slide.element.querySelectorAll('video').forEach((video) => {
      if (active && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  });

  animateCounters(slides[nextIndex].element);

  closeSlideMenu();
  updateNavigator();

  const overviewMapController = overviewMapControllers[slideDefinitions[nextIndex].id];
  if (overviewMapController) {
    overviewMapController.initialize();
    overviewMapController.reset(false);
  }

  masterplanControllers.forEach((controller) => {
    if (controller.slideId === slideDefinitions[nextIndex].id) controller.reset();
  });

  if (slideDefinitions[nextIndex].id === 'portfolio-map' && options.focusParkId) {
    requestAnimationFrame(() => focusPark(options.focusParkId));
  }
}

renderSlideMenu();
updateNavigator();

document.getElementById('enterPortfolio').addEventListener('click', () => showSlide(1));
navHome.addEventListener('click', () => showSlide(0));
navPrev.addEventListener('click', () => showSlide(currentSlideIndex - 1));
navNext.addEventListener('click', () => showSlide(currentSlideIndex + 1));
navMenu.addEventListener('click', (event) => {
  event.stopPropagation();
  if (slideMenu.classList.contains('is-open')) closeSlideMenu();
  else openSlideMenu();
});
document.querySelector('.nav-current')?.addEventListener('click', (event) => {
  if (!isMobileDeck()) return;
  event.stopPropagation();
  if (slideMenu.classList.contains('is-open')) closeSlideMenu();
  else openSlideMenu();
});

document.addEventListener('pointerdown', (event) => {
  if (!slideMenu.contains(event.target) && !navMenu.contains(event.target)) closeSlideMenu();
});

/* Regional map: geometry and interaction behavior retained from the prior map. */
const portfolioParks = [
  ...SOIP_PARKS.map((park) => ({ id: park.id, name: park.name, status: 'opportunity', bbox: park.map.bbox })),
  ...SOIP_ESTABLISHED_PARKS.map((park) => ({ ...park, status: 'established' })),
];

const parksById = Object.fromEntries(portfolioParks.map((park) => [park.id, park]));
const regionalMap = document.getElementById('regionalMap');
const mapSlide = document.querySelector('[data-slide-id="portfolio-map"]');
const mapInitialViewBox = [17, 113, 1400, 787];
let mapViewBox = mapInitialViewBox.slice();
let activeParkId = null;
let mapAnimationFrame = 0;
let mapDragging = false;
let mapDragStart = null;
let mapDragStartViewBox = null;

const roadTooltip = document.getElementById('roadTooltip');
const parkTooltip = document.getElementById('parkTooltip');
const parkTooltipStatus = document.getElementById('parkTooltipStatus');
const parkTooltipName = document.getElementById('parkTooltipName');
const parkTooltipLocation = document.getElementById('parkTooltipLocation');
const parkTooltipRows = document.getElementById('parkTooltipRows');

/* Hover facts per park, read from the same facts the overview and comparison slides use. */
const parkFacts = Object.fromEntries(SOIP_PARKS.map((park) => [park.id, {
  location: park.location,
  rows: park.mapTooltip.map((reference) => {
    const fact = parkFact(park, reference);
    return [fact.label, parkFactText(fact)];
  }),
}]));

function cancelMapAnimation() {
  if (mapAnimationFrame) cancelAnimationFrame(mapAnimationFrame);
  mapAnimationFrame = 0;
}

function setMapViewBox(viewBox) {
  mapViewBox = viewBox;
  regionalMap.setAttribute('viewBox', viewBox.join(' '));
  updateMapLabelVisibility();
}

function updateMapLabelVisibility() {
  const zoomRatio = mapInitialViewBox[2] / mapViewBox[2];
  regionalMap.querySelectorAll('.opportunity-label').forEach((label) => {
    label.style.opacity = activeParkId && label.dataset.label !== activeParkId ? '0.12' : '1';
  });
  regionalMap.querySelectorAll('.established-label').forEach((label) => {
    let opacity = 0;
    if (zoomRatio >= 1.18) opacity = 0.76;
    if (zoomRatio >= 1.75) opacity = 1;
    if (activeParkId) opacity = label.dataset.label === activeParkId ? 1 : 0.08;
    label.style.opacity = String(opacity);
  });
  regionalMap.querySelectorAll('.poi-label').forEach((label) => {
    label.style.opacity = zoomRatio >= 1.45 ? '1' : '0.78';
  });

}

function animateMapTo(target, duration = 860) {
  cancelMapAnimation();
  if (reducedMotion.matches) {
    setMapViewBox(target.slice());
    return;
  }

  const start = mapViewBox.slice();
  const startTime = performance.now();
  const easeOutQuint = (value) => 1 - Math.pow(1 - value, 5);

  const tick = (now) => {
    const progress = Math.min(1, (now - startTime) / duration);
    const eased = easeOutQuint(progress);
    setMapViewBox(start.map((value, index) => value + (target[index] - value) * eased));
    if (progress < 1) mapAnimationFrame = requestAnimationFrame(tick);
    else mapAnimationFrame = 0;
  };

  mapAnimationFrame = requestAnimationFrame(tick);
}

function updateParkDimming(hoveredPark = null) {
  regionalMap.querySelectorAll('.park').forEach((parkElement) => {
    const shouldDim = activeParkId
      ? parkElement.dataset.park !== activeParkId
      : hoveredPark
        ? parkElement !== hoveredPark
        : false;
    parkElement.classList.toggle('is-dimmed', shouldDim);
  });
}

function focusPark(id) {
  const park = parksById[id];
  if (!park) return;
  activeParkId = id;

  const [x1, y1, x2, y2] = park.bbox;
  const boxWidth = x2 - x1;
  const boxHeight = y2 - y1;
  const padX = Math.max(boxWidth * 0.7, 360);
  const padY = Math.max(boxHeight * 0.9, 220);
  let x = x1 - padX;
  let y = y1 - padY;
  let width = boxWidth + padX * 2;
  let height = boxHeight + padY * 2;
  const ratio = mapInitialViewBox[2] / mapInitialViewBox[3];

  if (width / height < ratio) {
    const correctedWidth = height * ratio;
    x -= (correctedWidth - width) / 2;
    width = correctedWidth;
  } else {
    const correctedHeight = width / ratio;
    y -= (correctedHeight - height) / 2;
    height = correctedHeight;
  }

  updateParkDimming();
  if (isMobileDeck()) showParkTooltip(id);
  animateMapTo([x, y, width, height]);
}

function resetMap() {
  activeParkId = null;
  updateParkDimming();
  hideParkTooltip();
  animateMapTo(mapInitialViewBox.slice());
}

function clientToMapPoint(clientX, clientY) {
  const rect = regionalMap.getBoundingClientRect();
  return [
    mapViewBox[0] + ((clientX - rect.left) / rect.width) * mapViewBox[2],
    mapViewBox[1] + ((clientY - rect.top) / rect.height) * mapViewBox[3],
  ];
}

function clientToSlidePoint(clientX, clientY) {
  const rect = mapSlide.getBoundingClientRect();
  const slideW = mapSlide.clientWidth || STAGE_WIDTH;
  const slideH = mapSlide.clientHeight || STAGE_HEIGHT;
  return [
    ((clientX - rect.left) / rect.width) * slideW,
    ((clientY - rect.top) / rect.height) * slideH,
  ];
}

function showParkTooltip(id) {
  const park = parksById[id];
  if (!park) return;
  const facts = parkFacts[id];
  const opportunity = park.status === 'opportunity';
  parkTooltip.classList.toggle('is-established', !opportunity);
  parkTooltipStatus.textContent = t(opportunity ? 'Investment attraction project' : 'Fully occupied');
  parkTooltipName.textContent = t(park.name);
  parkTooltipLocation.textContent = t(facts ? facts.location : 'Dong Nai · Vietnam');
  parkTooltipRows.replaceChildren();
  (facts ? facts.rows : []).forEach(([label, value]) => {
    const term = document.createElement('dt');
    term.textContent = t(label);
    const detail = document.createElement('dd');
    detail.textContent = value;
    parkTooltipRows.append(term, detail);
  });
  parkTooltip.classList.add('is-visible');
}

function positionParkTooltip(clientX, clientY) {
  if (isMobileDeck()) return;
  const slideW = mapSlide.clientWidth || STAGE_WIDTH;
  const slideH = mapSlide.clientHeight || STAGE_HEIGHT;
  const [x, y] = clientToSlidePoint(clientX, clientY);
  const width = parkTooltip.offsetWidth;
  const height = parkTooltip.offsetHeight;
  const left = x + 30 + width > slideW - 24 ? x - 30 - width : x + 30;
  const top = Math.min(Math.max(24, y - height / 2), slideH - height - 24);
  parkTooltip.style.left = `${Math.max(24, left)}px`;
  parkTooltip.style.top = `${top}px`;
}

function hideParkTooltip() {
  parkTooltip.classList.remove('is-visible');
}

regionalMap.tabIndex = 0;
regionalMap.setAttribute('role', 'img');
regionalMap.setAttribute('aria-label', 'Interactive portfolio map. Use arrow keys to pan after selecting the map, or press zero to reset.');
regionalMap.querySelectorAll('.park').forEach((parkElement) => {
  parkElement.addEventListener('click', () => focusPark(parkElement.dataset.park));
  parkElement.addEventListener('pointerenter', (event) => {
    if (!activeParkId) updateParkDimming(parkElement);
    showParkTooltip(parkElement.dataset.park);
    positionParkTooltip(event.clientX, event.clientY);
  });
  parkElement.addEventListener('pointermove', (event) => {
    positionParkTooltip(event.clientX, event.clientY);
  });
  parkElement.addEventListener('pointerleave', () => {
    if (!activeParkId) updateParkDimming();
    hideParkTooltip();
  });
  parkElement.addEventListener('focus', () => {
    showParkTooltip(parkElement.dataset.park);
    const [x1, y1, x2, y2] = parksById[parkElement.dataset.park].bbox;
    const rect = regionalMap.getBoundingClientRect();
    const centerX = rect.left + ((( x1 + x2) / 2 - mapViewBox[0]) / mapViewBox[2]) * rect.width;
    const centerY = rect.top + (((y1 + y2) / 2 - mapViewBox[1]) / mapViewBox[3]) * rect.height;
    positionParkTooltip(centerX, centerY);
  });
  parkElement.addEventListener('blur', hideParkTooltip);
  parkElement.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      focusPark(parkElement.dataset.park);
    }
  });
});

regionalMap.querySelectorAll('.road[data-road]').forEach((road) => {
  road.addEventListener('pointerenter', () => {
    roadTooltip.textContent = road.dataset.road;
    roadTooltip.style.display = 'block';
  });
  road.addEventListener('pointermove', (event) => {
    const [x, y] = clientToSlidePoint(event.clientX, event.clientY);
    roadTooltip.style.left = `${x}px`;
    roadTooltip.style.top = `${y}px`;
  });
  road.addEventListener('pointerleave', () => {
    roadTooltip.style.display = 'none';
  });
});

regionalMap.addEventListener('pointerdown', (event) => {
  hideParkTooltip();
  regionalMap.focus({ preventScroll: true });
  if (event.target.classList?.contains('park')) return;
  cancelMapAnimation();
  mapDragging = true;
  mapDragStart = [event.clientX, event.clientY];
  mapDragStartViewBox = mapViewBox.slice();
  regionalMap.setPointerCapture(event.pointerId);
  regionalMap.classList.add('is-dragging');
});

regionalMap.addEventListener('pointermove', (event) => {
  if (!mapDragging || !mapDragStartViewBox) return;
  const rect = regionalMap.getBoundingClientRect();
  const dx = ((event.clientX - mapDragStart[0]) / rect.width) * mapDragStartViewBox[2];
  const dy = ((event.clientY - mapDragStart[1]) / rect.height) * mapDragStartViewBox[3];
  setMapViewBox([
    mapDragStartViewBox[0] - dx,
    mapDragStartViewBox[1] - dy,
    mapDragStartViewBox[2],
    mapDragStartViewBox[3],
  ]);
});

function endMapDrag(event) {
  if (!mapDragging) return;
  mapDragging = false;
  mapDragStart = null;
  mapDragStartViewBox = null;
  regionalMap.classList.remove('is-dragging');
  try { regionalMap.releasePointerCapture(event.pointerId); } catch (_) { /* already released */ }
}

regionalMap.addEventListener('pointerup', endMapDrag);
regionalMap.addEventListener('pointercancel', endMapDrag);
regionalMap.addEventListener('pointerleave', (event) => {
  if (mapDragging && event.buttons === 0) endMapDrag(event);
});

regionalMap.addEventListener('wheel', (event) => {
  event.preventDefault();
  cancelMapAnimation();
  const [mouseX, mouseY] = clientToMapPoint(event.clientX, event.clientY);
  const factor = Math.max(0.86, Math.min(1.16, Math.exp(event.deltaY * 0.0015)));
  const minWidth = mapInitialViewBox[2] * 0.08;
  const maxWidth = mapInitialViewBox[2] * 1.75;
  const nextWidth = Math.max(minWidth, Math.min(maxWidth, mapViewBox[2] * factor));
  const nextHeight = nextWidth * (mapInitialViewBox[3] / mapInitialViewBox[2]);
  const ratioX = (mouseX - mapViewBox[0]) / mapViewBox[2];
  const ratioY = (mouseY - mapViewBox[1]) / mapViewBox[3];
  setMapViewBox([
    mouseX - ratioX * nextWidth,
    mouseY - ratioY * nextHeight,
    nextWidth,
    nextHeight,
  ]);
}, { passive: false });

regionalMap.addEventListener('dblclick', (event) => {
  if (!event.target.classList?.contains('park')) resetMap();
});

document.getElementById('mapReset').addEventListener('click', resetMap);
const googleEarthProjectUrl = 'https://earth.google.com/earth/d/12maT-4-wUhSggPAM1zudcetHyXsmnTCg?usp=sharing';
document.getElementById('openGoogleEarth').addEventListener('click', () => {
  const availableWidth = window.screen?.availWidth || 1440;
  const availableHeight = window.screen?.availHeight || 900;
  const width = Math.max(720, Math.min(1440, availableWidth - 64));
  const height = Math.max(620, Math.min(920, availableHeight - 64));
  const left = Math.max(0, Math.round((availableWidth - width) / 2));
  const top = Math.max(0, Math.round((availableHeight - height) / 2));
  const features = `popup=yes,width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes`;
  const earthWindow = window.open(googleEarthProjectUrl, 'soipGoogleEarth', features);

  if (earthWindow) {
    earthWindow.opener = null;
    earthWindow.focus();
    return;
  }

  const fallbackLink = document.createElement('a');
  fallbackLink.href = googleEarthProjectUrl;
  fallbackLink.target = '_blank';
  fallbackLink.rel = 'noopener noreferrer';
  fallbackLink.click();
});
updateMapLabelVisibility();

/* Selector routing. Completed park pairs open their overview; others remain map-first. */
const parkOverviewSlideIndex = Object.fromEntries(portfolioParks
  .map((park) => [park.id, slideIndexById[`${park.id}-overview`]])
  .filter(([, index]) => index !== undefined));
document.querySelectorAll('[data-selector-park]').forEach((control) => {
  control.addEventListener('click', () => {
    const id = control.dataset.selectorPark;
    if (parkOverviewSlideIndex[id] !== undefined) showSlide(parkOverviewSlideIndex[id]);
    else showSlideById('portfolio-map', { focusParkId: id });
  });
});

document.querySelectorAll('[data-jump-slide]').forEach((control) => {
  control.addEventListener('click', () => {
    showSlideById(control.dataset.jumpSlide);
  });
});

document.querySelectorAll('[data-comparison-park]').forEach((row) => {
  const openPark = () => {
    const overviewIndex = parkOverviewSlideIndex[row.dataset.comparisonPark];
    if (overviewIndex !== undefined) showSlide(overviewIndex);
  };

  row.addEventListener('click', openPark);
  row.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openPark();
    }
  });
});

document.getElementById('closingGoogleEarth').addEventListener('click', () => {
  document.getElementById('openGoogleEarth').click();
});
document.getElementById('closingBackToPortfolio').addEventListener('click', () => showSlideById('portfolio-selector'));

function appendDistanceBadge(poi, distance) {
  const namespace = 'http://www.w3.org/2000/svg';
  const badge = document.createElementNS(namespace, 'g');
  const background = document.createElementNS(namespace, 'rect');
  const label = document.createElementNS(namespace, 'text');
  badge.classList.add('poi-distance-badge');
  badge.setAttribute('transform', 'translate(13 12)');
  badge.setAttribute('aria-hidden', 'true');
  background.setAttribute('width', '48');
  background.setAttribute('height', '19');
  background.setAttribute('rx', '9.5');
  label.setAttribute('x', '24');
  label.setAttribute('y', '13');
  label.setAttribute('text-anchor', 'middle');
  label.textContent = distance;
  badge.append(background, label);
  poi.append(badge);
}

function createOverviewMap(config) {
  const map = document.getElementById(config.mapId);
  const resetButton = document.getElementById(config.resetId);
  const initialViewBox = config.initialViewBox.slice();
  const aspect = initialViewBox[3] / initialViewBox[2];
  const maximumWidth = Math.min(config.maximumWidth || 880, 900 / aspect);
  const minimumWidth = config.minimumWidth || 210;
  let viewBox = initialViewBox.slice();
  let initialized = false;
  let animationFrame = 0;
  let dragging = false;
  let dragStart = null;
  let dragStartViewBox = null;

  function clampViewBox(candidate) {
    const width = Math.max(minimumWidth, Math.min(maximumWidth, candidate[2]));
    const height = width * aspect;
    const x = Math.max(0, Math.min(1600 - width, candidate[0]));
    const y = Math.max(0, Math.min(900 - height, candidate[1]));
    return [x, y, width, height];
  }

  function setViewBox(candidate) {
    viewBox = clampViewBox(candidate);
    map.setAttribute('viewBox', viewBox.join(' '));
  }

  function cancelAnimation() {
    if (animationFrame) cancelAnimationFrame(animationFrame);
    animationFrame = 0;
  }

  function animateTo(target, duration = 480) {
    cancelAnimation();
    const destination = clampViewBox(target);
    if (reducedMotion.matches) {
      setViewBox(destination);
      return;
    }
    const start = viewBox.slice();
    const startTime = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 5);
      setViewBox(start.map((value, index) => value + (destination[index] - value) * eased));
      if (progress < 1) animationFrame = requestAnimationFrame(tick);
      else animationFrame = 0;
    };
    animationFrame = requestAnimationFrame(tick);
  }

  function reset(animate = true) {
    if (animate) animateTo(initialViewBox.slice());
    else {
      cancelAnimation();
      setViewBox(initialViewBox.slice());
    }
  }

  function initialize() {
    if (initialized) return;
    map.innerHTML = regionalMap.innerHTML;
    map.querySelectorAll('[id]').forEach((node) => node.removeAttribute('id'));
    map.querySelectorAll('[tabindex]').forEach((node) => node.removeAttribute('tabindex'));
    map.querySelectorAll('[style]').forEach((node) => node.removeAttribute('style'));
    map.querySelectorAll('.park').forEach((node) => node.classList.remove('is-dimmed'));

    const focusPark = map.querySelector(`[data-park="${config.focusId}"]`);
    const focusLabel = map.querySelector(`[data-label="${config.focusId}"]`);
    focusPark?.classList.add('is-overview-focus');
    focusLabel?.classList.add('is-overview-focus');

    if (focusLabel) {
      const namespace = 'http://www.w3.org/2000/svg';
      const halo = document.createElementNS(namespace, 'g');
      const outer = document.createElementNS(namespace, 'circle');
      const inner = document.createElementNS(namespace, 'circle');
      halo.classList.add('site-halo');
      halo.setAttribute('transform', `translate(${config.focusPoint.join(' ')})`);
      halo.setAttribute('aria-hidden', 'true');
      outer.classList.add('site-halo-outer');
      outer.setAttribute('r', '24');
      inner.classList.add('site-halo-inner');
      inner.setAttribute('r', '12');
      halo.append(outer, inner);
      focusLabel.parentElement.insertBefore(halo, focusLabel);
    }

    map.querySelectorAll('.poi-label').forEach((label) => {
      const connection = config.connections.find((item) => label.textContent.trim() === item.match);
      const poi = label.parentElement;
      if (!connection) {
        poi.classList.add('is-context-poi');
        return;
      }
      label.textContent = connection.label;
      poi.classList.add('is-connected-poi');
      appendDistanceBadge(poi, connection.distance);
    });

    setViewBox(initialViewBox.slice());
    initialized = true;
  }

  function clientToMapPoint(clientX, clientY) {
    const rect = map.getBoundingClientRect();
    return [
      viewBox[0] + ((clientX - rect.left) / rect.width) * viewBox[2],
      viewBox[1] + ((clientY - rect.top) / rect.height) * viewBox[3],
    ];
  }

  map.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    event.preventDefault();
    map.focus({ preventScroll: true });
    cancelAnimation();
    dragging = true;
    dragStart = [event.clientX, event.clientY];
    dragStartViewBox = viewBox.slice();
    map.setPointerCapture(event.pointerId);
    map.classList.add('is-dragging');
  });

  map.addEventListener('pointermove', (event) => {
    if (!dragging || !dragStartViewBox) return;
    const rect = map.getBoundingClientRect();
    const dx = ((event.clientX - dragStart[0]) / rect.width) * dragStartViewBox[2];
    const dy = ((event.clientY - dragStart[1]) / rect.height) * dragStartViewBox[3];
    setViewBox([dragStartViewBox[0] - dx, dragStartViewBox[1] - dy, dragStartViewBox[2], dragStartViewBox[3]]);
  });

  function endDrag(event) {
    if (!dragging) return;
    dragging = false;
    dragStart = null;
    dragStartViewBox = null;
    map.classList.remove('is-dragging');
    try { map.releasePointerCapture(event.pointerId); } catch (_) { /* already released */ }
  }

  map.addEventListener('pointerup', endDrag);
  map.addEventListener('pointercancel', endDrag);
  map.addEventListener('lostpointercapture', endDrag);

  map.addEventListener('wheel', (event) => {
    event.preventDefault();
    cancelAnimation();
    const [pointerX, pointerY] = clientToMapPoint(event.clientX, event.clientY);
    const factor = Math.max(0.86, Math.min(1.16, Math.exp(event.deltaY * 0.0014)));
    const nextWidth = Math.max(minimumWidth, Math.min(maximumWidth, viewBox[2] * factor));
    const nextHeight = nextWidth * aspect;
    const ratioX = (pointerX - viewBox[0]) / viewBox[2];
    const ratioY = (pointerY - viewBox[1]) / viewBox[3];
    setViewBox([pointerX - ratioX * nextWidth, pointerY - ratioY * nextHeight, nextWidth, nextHeight]);
  }, { passive: false });

  map.addEventListener('dblclick', () => reset(true));
  map.addEventListener('keydown', (event) => {
    const stepX = viewBox[2] * 0.08;
    const stepY = viewBox[3] * 0.08;
    if (event.key === 'ArrowLeft') setViewBox([viewBox[0] - stepX, viewBox[1], viewBox[2], viewBox[3]]);
    if (event.key === 'ArrowRight') setViewBox([viewBox[0] + stepX, viewBox[1], viewBox[2], viewBox[3]]);
    if (event.key === 'ArrowUp') setViewBox([viewBox[0], viewBox[1] - stepY, viewBox[2], viewBox[3]]);
    if (event.key === 'ArrowDown') setViewBox([viewBox[0], viewBox[1] + stepY, viewBox[2], viewBox[3]]);
    if (event.key === '0') reset(true);
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', '0'].includes(event.key)) {
      event.preventDefault();
      event.stopPropagation();
    }
  });

  resetButton.addEventListener('click', () => reset(true));
  return { initialize, reset, getViewBox: () => viewBox.slice(), element: map };
}

SOIP_PARKS.forEach((park) => {
  overviewMapControllers[`${park.id}-overview`] = createOverviewMap({
    mapId: `miniMap-${park.id}`,
    resetId: `miniMapReset-${park.id}`,
    focusId: park.id,
    focusPoint: park.map.focusPoint,
    initialViewBox: park.map.viewBox,
    maximumWidth: park.map.maximumWidth,
    connections: park.map.connections,
  });

  const stageEl = document.querySelector(`[data-overview-stage="${park.id}"]`);
  if (stageEl) {
    const tabs = [...stageEl.querySelectorAll('[data-overview-tab]')];
    const panels = [...stageEl.querySelectorAll('[data-overview-panel]')];
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.overviewTab;
        tabs.forEach((item) => {
          const active = item === tab;
          item.classList.toggle('is-active', active);
          item.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        panels.forEach((panel) => {
          panel.hidden = panel.dataset.overviewPanel !== target;
        });
      });
    });
  }
});

/* Masterplan: hover previews, click locks selection. */
function createMasterplanController(config) {
  const visual = document.getElementById(config.visualId);
  const tooltip = document.getElementById(config.tooltipId);
  const lots = [...visual.querySelectorAll('.masterplan-lot')];
  const state = document.getElementById(config.stateId);
  const code = document.getElementById(config.codeId);
  const area = document.getElementById(config.areaId);
  const type = document.getElementById(config.typeId);
  const copy = document.getElementById(config.copyId);
  let selectedLot = lots.find((lot) => lot.dataset.code === config.initialCode) || lots[0];

  function render(lot, preview = false) {
    if (!lot) return;
    state.textContent = t(preview ? config.previewLabel : config.selectedLabel);
    code.textContent = lot.dataset.code;
    area.textContent = lot.dataset.area;
    type.textContent = t(lot.dataset.type);
    copy.textContent = t(config.description(lot.dataset.type));
  }

  function select(lot) {
    selectedLot = lot;
    lots.forEach((item) => item.classList.toggle('is-selected', item === selectedLot));
    render(selectedLot, false);
  }

  function positionTooltip(event) {
    const rect = visual.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * visual.clientWidth;
    const y = ((event.clientY - rect.top) / rect.height) * visual.clientHeight;
    const tooltipX = Math.min(visual.clientWidth - 124, Math.max(8, x + 14));
    const preferredY = y > 96 ? y - 82 : y + 16;
    const tooltipY = Math.min(visual.clientHeight - 76, Math.max(8, preferredY));
    tooltip.style.left = `${tooltipX}px`;
    tooltip.style.top = `${tooltipY}px`;
  }

  lots.forEach((lot) => {
    lot.setAttribute('aria-label', `${lot.dataset.code}, ${lot.dataset.area}, ${lot.dataset.type}`);
    lot.addEventListener('pointerenter', (event) => {
      lot.classList.add('is-hovered');
      render(lot, lot !== selectedLot);
      tooltip.querySelector('strong').textContent = lot.dataset.code;
      tooltip.querySelector('span').textContent = lot.dataset.area;
      const typeLabel = tooltip.querySelector('em');
      if (typeLabel) typeLabel.textContent = t(lot.dataset.type);
      tooltip.classList.add('is-visible');
      positionTooltip(event);
    });
    lot.addEventListener('pointermove', positionTooltip);
    lot.addEventListener('pointerleave', () => {
      lot.classList.remove('is-hovered');
      tooltip.classList.remove('is-visible');
      render(selectedLot, false);
    });
    lot.addEventListener('click', (event) => {
      select(lot);
      tooltip.querySelector('strong').textContent = lot.dataset.code;
      tooltip.querySelector('span').textContent = lot.dataset.area;
      const typeLabel = tooltip.querySelector('em');
      if (typeLabel) typeLabel.textContent = t(lot.dataset.type);
      tooltip.classList.add('is-visible');
      positionTooltip(event);
    });
    lot.addEventListener('focus', () => render(lot, lot !== selectedLot));
    lot.addEventListener('blur', () => render(selectedLot, false));
    lot.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        select(lot);
      }
    });
  });

  select(selectedLot);
  const controller = { renderLanguage: () => render(selectedLot, false), getSelected: () => selectedLot };
  masterplanControllers.push(controller);
  return controller;
}

createMasterplanController({
  visualId: 'masterplanVisual',
  tooltipId: 'masterplanTooltip',
  stateId: 'lotInspectorState',
  codeId: 'lotInspectorCode',
  areaId: 'lotInspectorArea',
  typeId: 'lotInspectorType',
  copyId: 'lotInspectorCopy',
  initialCode: 'B-8',
  selectedLabel: 'Selected lot',
  previewLabel: 'Previewing lot',
  description(type) {
    if (type === 'Factory lot') return 'Factory plot within the Phuoc Binh masterplan.';
    if (type === 'Warehouse land') return 'Warehouse land within the Phuoc Binh masterplan.';
    if (type === 'Green space') return 'Planned green space within the masterplan.';
    if (type === 'Service / administration') return 'Service and administration land within the masterplan.';
    return 'Infrastructure facility land within the masterplan.';
  },
});

function createEditorialMasterplanInteractions(config) {
  const canvas = document.getElementById(config.canvasId);
  const tooltip = document.getElementById(config.tooltipId);
  const status = document.getElementById(config.statusId);
  const label = document.getElementById(config.labelId);
  const area = document.getElementById(config.areaId);
  const hectares = document.getElementById(config.hectaresId);
  if (!canvas || !tooltip || !status || !label || !area || !hectares) return;
  const plots = [...canvas.querySelectorAll(config.plotSelector || '.giang-interactive-plot')];
  if (!plots.length) return;

  let selectedPlot = null;
  let visiblePlot = null;

  function localizedLabel(plot) {
    return currentLanguage === 'vi' ? plot.dataset.labelVi : plot.dataset.labelEn;
  }

  function localizedValue(plot, key) {
    return currentLanguage === 'vi' ? plot.dataset[`${key}Vi`] : plot.dataset[`${key}En`];
  }

  function positionTooltip(plot) {
    const canvasRect = canvas.getBoundingClientRect();
    const plotRect = plot.getBoundingClientRect();
    const scaleX = canvas.clientWidth / canvasRect.width;
    const scaleY = canvas.clientHeight / canvasRect.height;
    const plotCenterX = ((plotRect.left + plotRect.width / 2) - canvasRect.left) * scaleX;
    const plotTop = (plotRect.top - canvasRect.top) * scaleY;
    const plotBottom = (plotRect.bottom - canvasRect.top) * scaleY;
    const tooltipWidth = tooltip.offsetWidth || 172;
    const tooltipHeight = tooltip.offsetHeight || 92;
    const x = Math.min(canvas.clientWidth - tooltipWidth - 18, Math.max(18, plotCenterX - tooltipWidth / 2));
    const preferredY = plotTop - tooltipHeight - 16;
    const y = preferredY > 18 ? preferredY : Math.min(canvas.clientHeight - tooltipHeight - 18, plotBottom + 16);
    tooltip.style.setProperty('--tooltip-x', `${x}px`);
    tooltip.style.setProperty('--tooltip-y', `${y}px`);
  }

  function showTooltip(plot) {
    visiblePlot = plot;
    status.textContent = localizedValue(plot, 'status');
    label.textContent = localizedLabel(plot);
    area.textContent = plot.dataset.area;
    hectares.textContent = `${t(plot.dataset.hectares)} · ${localizedValue(plot, 'type')}`;
    positionTooltip(plot);
    tooltip.classList.add('is-visible');
    tooltip.setAttribute('aria-hidden', 'false');
  }

  function hideTooltip() {
    visiblePlot = null;
    tooltip.classList.remove('is-visible');
    tooltip.setAttribute('aria-hidden', 'true');
  }

  function selectPlot(plot) {
    selectedPlot = selectedPlot === plot ? null : plot;
    plots.forEach((item) => {
      const selected = item === selectedPlot;
      item.classList.toggle('is-selected', selected);
      item.setAttribute('aria-pressed', selected ? 'true' : 'false');
    });
    if (selectedPlot) showTooltip(selectedPlot);
    else hideTooltip();
  }

  plots.forEach((plot) => {
    plot.setAttribute('aria-pressed', 'false');
    plot.addEventListener('pointerenter', () => showTooltip(plot));
    plot.addEventListener('pointerleave', () => {
      plot.classList.remove('is-pressing');
      if (selectedPlot) showTooltip(selectedPlot);
      else hideTooltip();
    });
    plot.addEventListener('pointerdown', () => plot.classList.add('is-pressing'));
    plot.addEventListener('pointerup', () => plot.classList.remove('is-pressing'));
    plot.addEventListener('pointercancel', () => plot.classList.remove('is-pressing'));
    plot.addEventListener('click', () => selectPlot(plot));
    plot.addEventListener('focus', () => showTooltip(plot));
    plot.addEventListener('blur', () => {
      if (selectedPlot) showTooltip(selectedPlot);
      else hideTooltip();
    });
    plot.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        selectPlot(plot);
      }
      if (event.key === 'Escape') {
        event.preventDefault();
        selectedPlot = null;
        plots.forEach((item) => {
          item.classList.remove('is-selected');
          item.setAttribute('aria-pressed', 'false');
        });
        hideTooltip();
      }
    });
  });

  masterplanControllers.push({
    renderLanguage() {
      if (visiblePlot) showTooltip(visiblePlot);
    },
  });
}

const HIEP_PLOT_POINTS = {
  '79,131.9 m²': '580,227 650,231 650,293 627,297 626,338 585,328 576,318',
  '46,950 m²': '315,267 325,271 346,395 313,395 311,383 321,359 316,358 318,324 308,288',
  '11,250 m²': '346,395 352,432 347,445 335,447 320,439 309,398 316,414 313,395',
  '29,418 m²': '513,351 520,356 525,352 535,408 497,415 487,357',
  '35,694.6 m²': '530,347 551,349 588,366 584,411 539,409 526,351',
  '37,461.9 m²': '627,372 673,377 697,407 665,443 650,422 624,415',
  '202,725.5 m²': '544,419 643,431 653,446 669,538 519,539 499,428',
  '129,365.9 m²': '699,408 765,432 766,540 681,540 664,446',
  '201,954.5 m²': '891,380 903,380 912,539 779,541 780,431 809,425 857,384',
  '4,840 m²': '344,454 357,461 360,477 331,477 329,471 336,455',
  '22,966 m²': '360,477 372,540 345,539 343,525 347,539 348,531 331,477',
  '40,260 m²': '349,551 374,552 393,655 388,668 367,664 348,556 352,564 360,552',
  '9,826 m²': '425,614 430,614 434,636 400,642 402,621',
  '5,000 m²': '446,610 452,633 436,635 432,614',
  '103,903.9 m²': '501,664 514,670 521,709 516,727 391,752 383,712 390,686',
  '13,667.5 m²': '628,550 672,550 675,569 634,577',
  '50,405.2 m²': '683,550 767,550 766,588 758,598 700,608 692,603',
  '121,721 m²': '625,639 651,775 564,794 548,690 600,680 604,670 597,645',
  '113,552 m²': '758,613 767,619 769,676 782,722 732,734 700,758 679,630',
  '272,732.3 m²': '780,551 914,551 930,664 923,678 866,720 796,729 782,674 782,636 780,656',
  '74,106.6 m²': '428,839 440,845 467,1004 461,1016 422,972 402,851 409,843 431,842',
  '84,910.6 m²': '480,827 489,834 516,992 512,1005 485,1011 476,1005 449,846 454,835',
  '78,986.5 m²': '508,828 535,837 555,914 566,979 562,995 533,1000 525,991 499,841',
  '28,299.8 m²': '512,1017 521,1023 525,1043 530,1076 524,1085 516,1085 472,1035 479,1024',
  '33,841.8 m²': '563,1007 572,1014 580,1067 576,1075 548,1080 539,1074 531,1021 540,1012',
  '9,500 m²': '554,1088 586,1088 586,1105 566,1109 553,1101',
  '260,705.5 m²': '769,764 794,765 808,816 805,827 660,858 677,964 668,973 597,987 569,824 714,797 747,768 773,767',
  '177,018.9 m²': '806,838 816,844 839,927 835,938 697,967 688,962 674,889 677,867',
  '245,236 m²': '837,951 847,957 863,1018 797,1026 801,1056 610,1072 599,1000',
  '24,945.8 m²': '856,1021 865,1021 872,1051 803,1056 800,1028',
  '16,941.8 m²': '867,1055 875,1058 883,1092 853,1099 845,1060',
};

function createHiepLotLocator() {
  const marker = document.getElementById('hiepLotMarker');
  const items = [...document.querySelectorAll('.hiep-plot-list li')];
  if (!marker || !items.length) return;

  let pinnedItem = null;
  let visibleItem = null;

  function centroid(pointsText) {
    const points = pointsText.split(/\s+/).map((pair) => pair.split(',').map(Number));
    let twiceArea = 0;
    let weightedX = 0;
    let weightedY = 0;

    points.forEach(([x1, y1], index) => {
      const [x2, y2] = points[(index + 1) % points.length];
      const cross = x1 * y2 - x2 * y1;
      twiceArea += cross;
      weightedX += (x1 + x2) * cross;
      weightedY += (y1 + y2) * cross;
    });

    if (Math.abs(twiceArea) < 0.001) {
      return {
        x: points.reduce((sum, [x]) => sum + x, 0) / points.length,
        y: points.reduce((sum, [, y]) => sum + y, 0) / points.length,
      };
    }

    return {
      x: weightedX / (3 * twiceArea),
      y: weightedY / (3 * twiceArea),
    };
  }

  function locate(item) {
    const area = item.querySelector('small')?.textContent.trim();
    const points = HIEP_PLOT_POINTS[area];
    if (!points) return;
    const point = centroid(points);
    marker.setAttribute('transform', `translate(${point.x.toFixed(2)} ${point.y.toFixed(2)})`);
    marker.classList.add('is-visible');
    items.forEach((entry) => entry.classList.toggle('is-located', entry === item));
    visibleItem = item;
  }

  function hide() {
    marker.classList.remove('is-visible');
    items.forEach((entry) => entry.classList.remove('is-located'));
    visibleItem = null;
  }

  function restorePinned() {
    if (pinnedItem) locate(pinnedItem);
    else hide();
  }

  items.forEach((item) => {
    item.tabIndex = 0;
    item.setAttribute('role', 'button');
    item.setAttribute('aria-pressed', 'false');
    item.addEventListener('pointerenter', () => locate(item));
    item.addEventListener('pointerleave', restorePinned);
    item.addEventListener('focus', () => locate(item));
    item.addEventListener('blur', restorePinned);
    item.addEventListener('click', () => {
      pinnedItem = pinnedItem === item ? null : item;
      items.forEach((entry) => entry.setAttribute('aria-pressed', entry === pinnedItem ? 'true' : 'false'));
      restorePinned();
    });
    item.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        event.stopPropagation();
        item.click();
      }
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        pinnedItem = null;
        items.forEach((entry) => entry.setAttribute('aria-pressed', 'false'));
        hide();
      }
    });
  });

  masterplanControllers.push({
    renderLanguage() {
      items.forEach((item) => {
        const code = item.querySelector('span')?.textContent.trim() || '';
        const area = item.querySelector('strong')?.textContent.trim() || '';
        item.setAttribute('aria-label', `${t('Locate plot')} ${code}, ${area}`);
      });
      if (visibleItem) locate(visibleItem);
    },
  });
}

function createPanZoomMasterplan(config) {
  const viewport = document.getElementById(config.viewportId);
  const scene = document.getElementById(config.sceneId);
  const zoomOut = document.getElementById(config.zoomOutId);
  const zoomIn = document.getElementById(config.zoomInId);
  const zoomReset = document.getElementById(config.zoomResetId);
  const zoomValue = document.getElementById(config.zoomValueId);
  const tooltip = document.getElementById(config.tooltipId);
  if (!viewport || !scene || !zoomOut || !zoomIn || !zoomReset || !zoomValue) return;

  const minimumScale = 1;
  const maximumScale = 3.6;
  const pointers = new Map();
  let state = { x: 0, y: 0, scale: 1 };
  let gesture = null;
  let animationFrame = 0;
  let suppressClickUntil = 0;

  function localPoint(event) {
    const rect = viewport.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * (viewport.clientWidth / rect.width),
      y: (event.clientY - rect.top) * (viewport.clientHeight / rect.height),
    };
  }

  function boundsFor(scale) {
    return {
      minimumX: viewport.clientWidth - viewport.clientWidth * scale,
      maximumX: 0,
      minimumY: viewport.clientHeight - viewport.clientHeight * scale,
      maximumY: 0,
    };
  }

  function clamp(value, minimum, maximum) {
    return Math.min(maximum, Math.max(minimum, value));
  }

  function rubberband(distance, dimension, constant = 0.55) {
    return (distance * dimension * constant) / (dimension + constant * Math.abs(distance));
  }

  function elasticValue(value, minimum, maximum, dimension) {
    if (value < minimum) return minimum - rubberband(minimum - value, dimension);
    if (value > maximum) return maximum + rubberband(value - maximum, dimension);
    return value;
  }

  function constrained(next, elastic = false) {
    const scale = clamp(next.scale, minimumScale, maximumScale);
    const bounds = boundsFor(scale);
    return {
      scale,
      x: elastic
        ? elasticValue(next.x, bounds.minimumX, bounds.maximumX, viewport.clientWidth)
        : clamp(next.x, bounds.minimumX, bounds.maximumX),
      y: elastic
        ? elasticValue(next.y, bounds.minimumY, bounds.maximumY, viewport.clientHeight)
        : clamp(next.y, bounds.minimumY, bounds.maximumY),
    };
  }

  function render(next) {
    const viewChanged = Math.abs(next.x - state.x) > 0.01
      || Math.abs(next.y - state.y) > 0.01
      || Math.abs(next.scale - state.scale) > 0.0001;
    if (viewChanged && tooltip) {
      tooltip.classList.remove('is-visible');
      tooltip.setAttribute('aria-hidden', 'true');
    }
    state = next;
    scene.style.transform = `translate3d(${state.x}px, ${state.y}px, 0) scale(${state.scale})`;
    const percentage = Math.round(state.scale * 100);
    zoomValue.value = `${percentage}%`;
    zoomValue.textContent = `${percentage}%`;
    zoomOut.disabled = state.scale <= minimumScale + 0.01;
    zoomIn.disabled = state.scale >= maximumScale - 0.01;
    viewport.classList.toggle('is-detail-zoom', state.scale >= 1.35);
  }

  function cancelAnimation() {
    if (animationFrame) cancelAnimationFrame(animationFrame);
    animationFrame = 0;
  }

  function springTo(targetInput, velocity = {}) {
    cancelAnimation();
    const target = constrained(targetInput);
    if (reducedMotion.matches) {
      render(target);
      return;
    }

    let velocityX = velocity.x || 0;
    let velocityY = velocity.y || 0;
    let velocityScale = velocity.scale || 0;
    let previousTime = performance.now();
    const stiffness = 176;
    const damping = 2 * Math.sqrt(stiffness);

    function step(now) {
      const delta = Math.min(0.032, Math.max(0.001, (now - previousTime) / 1000));
      previousTime = now;

      velocityX += ((target.x - state.x) * stiffness - velocityX * damping) * delta;
      velocityY += ((target.y - state.y) * stiffness - velocityY * damping) * delta;
      velocityScale += ((target.scale - state.scale) * stiffness - velocityScale * damping) * delta;

      render({
        x: state.x + velocityX * delta,
        y: state.y + velocityY * delta,
        scale: state.scale + velocityScale * delta,
      });

      const settled = Math.abs(target.x - state.x) < 0.18
        && Math.abs(target.y - state.y) < 0.18
        && Math.abs(target.scale - state.scale) < 0.0008
        && Math.abs(velocityX) < 3
        && Math.abs(velocityY) < 3
        && Math.abs(velocityScale) < 0.008;

      if (settled) {
        render(target);
        animationFrame = 0;
        return;
      }
      animationFrame = requestAnimationFrame(step);
    }

    animationFrame = requestAnimationFrame(step);
  }

  function zoomState(targetScale, anchor) {
    const scale = clamp(targetScale, minimumScale, maximumScale);
    const contentX = (anchor.x - state.x) / state.scale;
    const contentY = (anchor.y - state.y) / state.scale;
    return constrained({
      scale,
      x: anchor.x - contentX * scale,
      y: anchor.y - contentY * scale,
    });
  }

  function zoomBy(amount, anchor, animated = true) {
    const target = zoomState(state.scale + amount, anchor);
    if (animated) springTo(target);
    else {
      cancelAnimation();
      render(target);
    }
  }

  function centerPoint() {
    return { x: viewport.clientWidth / 2, y: viewport.clientHeight / 2 };
  }

  function beginDrag(point) {
    gesture = {
      type: 'drag',
      startPoint: point,
      startState: { ...state },
      moved: false,
      history: [{ time: performance.now(), x: state.x, y: state.y }],
    };
  }

  function beginPinch() {
    const [first, second] = [...pointers.values()];
    const center = { x: (first.x + second.x) / 2, y: (first.y + second.y) / 2 };
    gesture = {
      type: 'pinch',
      startDistance: Math.hypot(first.x - second.x, first.y - second.y),
      startScale: state.scale,
      contentX: (center.x - state.x) / state.scale,
      contentY: (center.y - state.y) / state.scale,
      moved: true,
    };
    viewport.classList.add('is-dragging');
    if (tooltip) {
      tooltip.classList.remove('is-visible');
      tooltip.setAttribute('aria-hidden', 'true');
    }
  }

  viewport.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || event.target.closest('.hiep-zoom-controls')) return;
    cancelAnimation();
    viewport.focus({ preventScroll: true });
    const point = localPoint(event);
    pointers.set(event.pointerId, point);
    if (pointers.size === 1) beginDrag(point);
    else if (pointers.size === 2) beginPinch();
  });

  function handlePointerMove(event) {
    if (!pointers.has(event.pointerId)) return;
    event.preventDefault();
    const point = localPoint(event);
    pointers.set(event.pointerId, point);

    if (pointers.size >= 2) {
      if (gesture?.type !== 'pinch') beginPinch();
      const [first, second] = [...pointers.values()];
      const center = { x: (first.x + second.x) / 2, y: (first.y + second.y) / 2 };
      const distance = Math.hypot(first.x - second.x, first.y - second.y);
      const scale = clamp(gesture.startScale * distance / Math.max(1, gesture.startDistance), minimumScale, maximumScale);
      render(constrained({
        scale,
        x: center.x - gesture.contentX * scale,
        y: center.y - gesture.contentY * scale,
      }));
      return;
    }

    if (gesture?.type !== 'drag') return;
    const deltaX = point.x - gesture.startPoint.x;
    const deltaY = point.y - gesture.startPoint.y;
    if (!gesture.moved && Math.hypot(deltaX, deltaY) < 8) return;
    gesture.moved = true;
    viewport.classList.add('is-dragging');
    if (tooltip) {
      tooltip.classList.remove('is-visible');
      tooltip.setAttribute('aria-hidden', 'true');
    }
    render(constrained({
      scale: state.scale,
      x: gesture.startState.x + deltaX,
      y: gesture.startState.y + deltaY,
    }, true));
    const now = performance.now();
    gesture.history.push({ time: now, x: state.x, y: state.y });
    gesture.history = gesture.history.filter((item) => now - item.time <= 90);
  }

  function finishPointer(event, cancelled = false) {
    if (!pointers.has(event.pointerId)) return;
    pointers.delete(event.pointerId);

    if (pointers.size === 1 && gesture?.type === 'pinch') {
      const remaining = [...pointers.values()][0];
      beginDrag(remaining);
      return;
    }
    if (pointers.size > 0) return;

    viewport.classList.remove('is-dragging');
    viewport.querySelectorAll('.is-pressing').forEach((plot) => plot.classList.remove('is-pressing'));
    const finishedGesture = gesture;
    gesture = null;
    if (!finishedGesture?.moved || cancelled) {
      springTo(constrained(state));
      return;
    }

    suppressClickUntil = performance.now() + 220;
    if (finishedGesture.type !== 'drag' || finishedGesture.history.length < 2) {
      springTo(constrained(state));
      return;
    }

    const first = finishedGesture.history[0];
    const last = finishedGesture.history[finishedGesture.history.length - 1];
    const seconds = Math.max(0.016, (last.time - first.time) / 1000);
    const velocityX = (last.x - first.x) / seconds;
    const velocityY = (last.y - first.y) / seconds;
    springTo({
      scale: state.scale,
      x: state.x + velocityX * 0.1,
      y: state.y + velocityY * 0.1,
    }, { x: velocityX, y: velocityY });
  }

  window.addEventListener('pointermove', handlePointerMove, { capture: true, passive: false });
  window.addEventListener('pointerup', (event) => finishPointer(event), true);
  window.addEventListener('pointercancel', (event) => finishPointer(event, true), true);
  viewport.addEventListener('click', (event) => {
    if (performance.now() >= suppressClickUntil) return;
    event.preventDefault();
    event.stopImmediatePropagation();
  }, true);

  viewport.addEventListener('wheel', (event) => {
    event.preventDefault();
    event.stopPropagation();
    const anchor = localPoint(event);
    const multiplier = Math.exp(-event.deltaY * 0.00135);
    const target = zoomState(state.scale * multiplier, anchor);
    cancelAnimation();
    render(target);
  }, { passive: false });

  viewport.addEventListener('dblclick', (event) => {
    if (event.target.closest('.hiep-zoom-controls')) return;
    event.preventDefault();
    zoomBy(0.65, localPoint(event));
  });

  viewport.addEventListener('keydown', (event) => {
    const panStep = 86;
    let target = null;
    if (event.key === 'ArrowLeft') target = { ...state, x: state.x + panStep };
    if (event.key === 'ArrowRight') target = { ...state, x: state.x - panStep };
    if (event.key === 'ArrowUp') target = { ...state, y: state.y + panStep };
    if (event.key === 'ArrowDown') target = { ...state, y: state.y - panStep };
    if (event.key === '+' || event.key === '=') zoomBy(0.35, centerPoint());
    if (event.key === '-' || event.key === '_') zoomBy(-0.35, centerPoint());
    if (event.key === '0') springTo({ x: 0, y: 0, scale: 1 });
    if (!target && !['+', '=', '-', '_', '0'].includes(event.key)) return;
    event.preventDefault();
    event.stopPropagation();
    if (target) springTo(target);
  });

  zoomOut.addEventListener('click', (event) => {
    event.stopPropagation();
    zoomBy(-0.35, centerPoint());
  });
  zoomIn.addEventListener('click', (event) => {
    event.stopPropagation();
    zoomBy(0.35, centerPoint());
  });
  zoomReset.addEventListener('click', (event) => {
    event.stopPropagation();
    springTo({ x: 0, y: 0, scale: 1 });
  });

  render(state);
  masterplanControllers.push({
    slideId: config.slideId,
    reset() {
      cancelAnimation();
      render({ x: 0, y: 0, scale: 1 });
    },
    renderLanguage() {},
  });
}

document.querySelectorAll('.hiep-plot-list li').forEach((item, index) => {
  item.style.setProperty('--plot-order', String(index));
});
createHiepLotLocator();

/* Hiep Phuoc: turn the availability schedule into hoverable plots on the masterplan. */
(function buildHiepInteractivePlots() {
  const figure = document.querySelector('.hiep-masterplan-reference');
  const svg = figure?.querySelector('.hiep-lot-locator-overlay');
  if (!figure || !svg || !hiepPlotData.length) return;
  const svgNS = 'http://www.w3.org/2000/svg';
  const group = document.createElementNS(svgNS, 'g');
  group.setAttribute('class', 'giang-interactive-plots');
  hiepPlotData.forEach((plot) => {
    const points = HIEP_PLOT_POINTS[plot.area];
    if (!points) return;
    const polygon = document.createElementNS(svgNS, 'polygon');
    polygon.setAttribute('class', 'giang-interactive-plot hiep-interactive-plot');
    polygon.setAttribute('points', points);
    polygon.setAttribute('tabindex', '0');
    polygon.setAttribute('role', 'button');
    polygon.setAttribute('aria-label', `Plot ${plot.code}, ${plot.hectares}`);
    polygon.dataset.labelEn = `Plot ${plot.code}`;
    polygon.dataset.labelVi = `Lô ${plot.code}`;
    polygon.dataset.statusEn = 'Available land';
    polygon.dataset.statusVi = 'Đất trống';
    polygon.dataset.typeEn = plot.area;
    polygon.dataset.typeVi = plot.area;
    polygon.dataset.area = plot.hectares;
    polygon.dataset.hectares = 'Phase 2';
    group.appendChild(polygon);
  });
  svg.insertBefore(group, svg.firstChild);
  svg.removeAttribute('aria-hidden');
  figure.insertAdjacentHTML('beforeend', `
    <div id="hiepPlanTooltip" class="giang-plan-tooltip" role="tooltip" aria-hidden="true">
      <span id="hiepPlanTooltipStatus"></span>
      <strong id="hiepPlanTooltipLabel"></strong>
      <b id="hiepPlanTooltipArea"></b>
      <small id="hiepPlanTooltipHectares"></small>
    </div>`);
  figure.id = 'hiepMasterplanCanvas';
  createEditorialMasterplanInteractions({
    canvasId: 'hiepMasterplanCanvas',
    tooltipId: 'hiepPlanTooltip',
    statusId: 'hiepPlanTooltipStatus',
    labelId: 'hiepPlanTooltipLabel',
    areaId: 'hiepPlanTooltipArea',
    hectaresId: 'hiepPlanTooltipHectares',
    plotSelector: '.hiep-interactive-plot',
  });
}());

createEditorialMasterplanInteractions({
  canvasId: 'giangMasterplanCanvas',
  tooltipId: 'giangPlanTooltip',
  statusId: 'giangPlanTooltipStatus',
  labelId: 'giangPlanTooltipLabel',
  areaId: 'giangPlanTooltipArea',
  hectaresId: 'giangPlanTooltipHectares',
});

createEditorialMasterplanInteractions({
  canvasId: 'phuocAnMasterplanCanvas',
  tooltipId: 'phuocAnPlanTooltip',
  statusId: 'phuocAnPlanTooltipStatus',
  labelId: 'phuocAnPlanTooltipLabel',
  areaId: 'phuocAnPlanTooltipArea',
  hectaresId: 'phuocAnPlanTooltipHectares',
  plotSelector: '.phuoc-an-interactive-plot',
});

createPanZoomMasterplan({
  slideId: 'dat-do-overview',
  viewportId: 'datDoMasterplanMedia',
  sceneId: 'datDoMasterplanScene',
  zoomOutId: 'datDoZoomOut',
  zoomInId: 'datDoZoomIn',
  zoomResetId: 'datDoZoomReset',
  zoomValueId: 'datDoZoomLevel',
});

createPanZoomMasterplan({
  slideId: 'ong-keo-overview',
  viewportId: 'ongKeoMasterplanMedia',
  sceneId: 'ongKeoMasterplanScene',
  zoomOutId: 'ongKeoZoomOut',
  zoomInId: 'ongKeoZoomIn',
  zoomResetId: 'ongKeoZoomReset',
  zoomValueId: 'ongKeoZoomLevel',
});

window.addEventListener('keydown', (event) => {
  const tagName = document.activeElement?.tagName?.toLowerCase();
  const editingText = document.activeElement?.isContentEditable;
  if (['input', 'textarea', 'select'].includes(tagName) || editingText) return;
  if (tagName === 'button' && (event.key === ' ' || event.key === 'Enter')) return;

  if (currentSlideIndex === 0 && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    showSlide(1);
    return;
  }

  if (event.key === 'PageUp') {
    event.preventDefault();
    showSlide(currentSlideIndex - 1);
    return;
  }
  if (event.key === 'PageDown') {
    event.preventDefault();
    showSlide(currentSlideIndex + 1);
    return;
  }
  if (event.key === 'Home') {
    event.preventDefault();
    showSlide(0);
    return;
  }
  if (event.key === 'Escape') {
    closeSlideMenu();
    return;
  }
  if ((event.key === 'f' || event.key === 'F') && !event.ctrlKey && !event.metaKey && !event.altKey && !navFullscreen.hidden) {
    event.preventDefault();
    toggleFullscreen();
    return;
  }

  if (event.key === ' ') {
    event.preventDefault();
    showSlide(currentSlideIndex + 1);
    return;
  }

  if (slideDefinitions[currentSlideIndex].id === 'portfolio-map' && document.activeElement === regionalMap) {
    const stepX = mapViewBox[2] * 0.08;
    const stepY = mapViewBox[3] * 0.08;
    if (event.key === 'ArrowLeft') setMapViewBox([mapViewBox[0] - stepX, mapViewBox[1], mapViewBox[2], mapViewBox[3]]);
    if (event.key === 'ArrowRight') setMapViewBox([mapViewBox[0] + stepX, mapViewBox[1], mapViewBox[2], mapViewBox[3]]);
    if (event.key === 'ArrowUp') setMapViewBox([mapViewBox[0], mapViewBox[1] - stepY, mapViewBox[2], mapViewBox[3]]);
    if (event.key === 'ArrowDown') setMapViewBox([mapViewBox[0], mapViewBox[1] + stepY, mapViewBox[2], mapViewBox[3]]);
    if (event.key === '0') resetMap();
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', '0'].includes(event.key)) {
      event.preventDefault();
      return;
    }
  }

  if (event.key === 'ArrowLeft') {
    event.preventDefault();
    showSlide(currentSlideIndex - 1);
  }
  if (event.key === 'ArrowRight') {
    event.preventDefault();
    showSlide(currentSlideIndex + 1);
  }
});

/* Presentation gestures: preserve map/masterplan gestures and navigate elsewhere. */
const gestureExclusion = '.regional-map-frame, .regional-position, .overview-visual-stage, .masterplan-visual, .giang-masterplan-canvas, .presentation-nav, .slide-menu, button, [role="button"]';
let touchStart = null;
let wheelLockUntil = 0;

stage.addEventListener('touchstart', (event) => {
  if (event.touches.length !== 1 || event.target.closest(gestureExclusion)) {
    touchStart = null;
    return;
  }
  touchStart = [event.touches[0].clientX, event.touches[0].clientY];
}, { passive: true });

stage.addEventListener('touchend', (event) => {
  if (!touchStart || event.changedTouches.length !== 1) return;
  const dx = event.changedTouches[0].clientX - touchStart[0];
  const dy = event.changedTouches[0].clientY - touchStart[1];
  touchStart = null;
  const minSwipe = isMobileDeck() ? 58 : 72;
  if (Math.abs(dx) < minSwipe || Math.abs(dx) < Math.abs(dy) * 1.45) return;
  showSlide(currentSlideIndex + (dx < 0 ? 1 : -1));
}, { passive: true });

window.addEventListener('wheel', (event) => {
  if (isMobileDeck() || event.target.closest(gestureExclusion)) return;
  const now = performance.now();
  if (now < wheelLockUntil || Math.abs(event.deltaY) < 42) return;
  event.preventDefault();
  wheelLockUntil = now + 620;
  showSlide(currentSlideIndex + (event.deltaY > 0 ? 1 : -1));
}, { passive: false });

function applyLanguage() {
  const targetLanguage = currentLanguage === 'en' ? 'vi' : 'en';
  navLanguageCode.textContent = targetLanguage.toUpperCase();
  navLanguageFlag.innerHTML = flagMarkupByLanguage[targetLanguage];
  navLanguage.setAttribute('aria-label', currentLanguage === 'en' ? 'Switch to Vietnamese' : 'Chuyển sang tiếng Anh');
  navPdf.setAttribute('aria-label', t('Download PDF'));
  updateFullscreenButton();
  renderSlideMenu();
  updateNavigator();
  applyStaticLanguage();
  updateMapLabelVisibility();
  masterplanControllers.forEach((controller) => controller.renderLanguage());
}

navLanguage.addEventListener('click', () => {
  currentLanguage = currentLanguage === 'en' ? 'vi' : 'en';
  localStorage.setItem('soip-language', currentLanguage);
  applyLanguage();
});

/* Mini maps are built lazily; make sure every slide is complete before printing to PDF. */
window.addEventListener('beforeprint', () => {
  Object.values(overviewMapControllers).forEach((controller) => {
    controller.initialize();
    controller.reset(false);
  });
});

navPdf.addEventListener('click', () => window.print());

applyLanguage();
})();
