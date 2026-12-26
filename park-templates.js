/* HTML templates for everything that is generated from parks.js.
   Pure string functions: no DOM access, so they can be tested outside the browser. */

/* A metric reference is either a fact key ('totalArea') or [key, labelOverride]. */
function parkFact(park, reference) {
  const [key, label] = Array.isArray(reference) ? reference : [reference];
  const fact = park.facts[key];
  return { value: fact.value, unit: fact.unit || '', label: label || fact.label };
}

function parkFactText(fact) {
  return fact.unit ? `${fact.value} ${fact.unit}` : fact.value;
}

function renderRationaleCard(items, offset) {
  return `<div class="park-rationale-card">${items.map((item, index) => `
    <article class="park-rationale-item">${item.icon
      ? `<span aria-hidden="true">${item.icon}</span>`
      : `<span>${String(offset + index + 1).padStart(2, '0')}</span>`}<p><strong>${item.title}</strong>${item.text}</p></article>`).join('')}
  </div>`;
}

function renderParkImage(image) {
  return `<figure class="park-image-card ${image.className}">
    <img src="${image.src}" alt="${image.alt}">
    <figcaption><span>${image.caption}</span><strong>${image.credit}</strong></figcaption>
  </figure>`;
}

function renderPricingText(row) {
  return row.note ? `${row.text} <small>${row.note}</small>` : row.text;
}

function renderOverviewSlide(park) {
  const metrics = park.overviewMetrics.map((reference) => {
    const fact = parkFact(park, reference);
    const long = (fact.value + fact.unit).length > 8;
    return `<div${long ? ' class="is-long"' : ''}><strong>${fact.value}${fact.unit ? ` <small>${fact.unit}</small>` : ''}</strong><span>${fact.label}</span></div>`;
  }).join('');

  return `
      <section class="slide slide-overview ${park.slideClass}" data-slide-id="${park.id}-overview" aria-label="${park.name} overview" aria-hidden="true">
        <div class="overview-layout">
          <div class="overview-main">
            <header class="overview-header">
              <h2>${park.name}</h2>
              <p class="overview-location">${park.location}</p>
            </header>

            <section class="metric-strip" aria-label="Investment snapshot">${metrics}</section>

            <section class="advantages-section">
              <div class="section-line-heading"><h3>Why this location</h3><span>Investment rationale</span></div>
              <div class="advantage-grid park-story-grid">
                ${renderRationaleCard(park.rationale.slice(0, 2), 0)}
                ${renderParkImage(park.images[0])}
                ${renderRationaleCard(park.rationale.slice(2, 4), 2)}
                ${renderParkImage(park.images[1])}
              </div>
            </section>
          </div>

          <div class="overview-side">
            <div class="overview-visual-stage" data-overview-stage="${park.id}">
              <div class="overview-view-toggle" role="tablist" aria-label="Map view">
                <button type="button" role="tab" class="overview-tab is-active" data-overview-tab="regional" aria-selected="true">Regional position</button>
                <button type="button" role="tab" class="overview-tab" data-overview-tab="masterplan" aria-selected="false">Masterplan</button>
              </div>

              <figure class="regional-position overview-view-panel" data-overview-panel="regional">
                <svg id="miniMap-${park.id}" class="regional-map mini-map" viewBox="${park.map.viewBox.join(' ')}" preserveAspectRatio="xMidYMid meet" tabindex="0" role="img" aria-label="Interactive regional map centered on ${park.name}. Drag to move, scroll to zoom, use arrow keys to pan, or press zero to recenter."></svg>
                <button id="miniMapReset-${park.id}" class="mini-map-reset" type="button" aria-label="Recenter map on ${park.name}">
                  <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="5.75"></circle><path d="M10 2.25v3M10 14.75v3M2.25 10h3M14.75 10h3"></path></svg>
                  Recenter
                </button>
                <div class="map-coordinate"><i></i> Drag to explore · Scroll to zoom</div>
              </figure>

              <div class="overview-masterplan-panel overview-view-panel" data-overview-panel="masterplan" data-masterplan-host="${park.id}" hidden></div>
            </div>
          </div>
        </div>
      </section>
`;
}

function renderSelectorCard(park, index) {
  const fact = parkFact(park, park.cardMetric);
  return `
              <button class="portfolio-card" type="button" data-selector-park="${park.id}">
                <span class="portfolio-thumb portfolio-thumb-${park.id}" aria-hidden="true"><img src="${park.card.thumb}" alt=""></span>
                <span class="portfolio-index">${String(index + 1).padStart(2, '0')}</span><strong>${park.name}</strong>
                <span class="portfolio-type-icon" aria-hidden="true">${park.card.icon}</span>
                <span class="portfolio-meta"><b>${park.province}</b><em><small>${fact.label}</small>${parkFactText(fact)}</em></span>
                <span class="portfolio-arrow" aria-hidden="true">↗</span>
              </button>`;
}

function renderEstablishedRow(park, index) {
  return `
              <button type="button" data-selector-park="${park.id}"><span>${String(index + 1).padStart(2, '0')}</span><strong>${park.name}</strong></button>`;
}

function renderComparisonRow(park, index) {
  const fee = park.pricing.landFee;
  const cells = park.comparisonMetrics.map((reference) => parkFact(park, reference))
    .concat({ value: fee.value, unit: fee.unit, label: fee.note })
    .map((fact) => `
            <div class="comparison-metric" role="cell"><strong>${fact.value}${fact.unit ? ` <em>${fact.unit}</em>` : ''}</strong><small>${fact.label}</small></div>`).join('');
  return `
          <div class="comparison-row comparison-grid" role="button" tabindex="0" data-comparison-park="${park.id}" aria-label="Open ${park.name} overview">
            <div class="comparison-park" role="cell"><span>${String(index + 1).padStart(2, '0')}</span><p><strong>${park.name}</strong><small>${park.location}</small></p><i aria-hidden="true">↗</i></div>${cells}
          </div>`;
}

function renderTickerGroup(parks, hidden) {
  return `
            <div class="closing-ticker-group"${hidden ? ' aria-hidden="true"' : ''}>
              ${parks.map((park) => `<span>${park.name}</span><i>•</i>`).join('')}
            </div>`;
}
