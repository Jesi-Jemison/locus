'use strict';
(() => {
  const chosen = [];
  let compareReady = false;
  let compareBusy = false;
  const labelForState = code => STATE_NAMES[String(code)] || String(code || 'Unknown state');
  const keyFor = row => row.type + ':' + row.code;

  function initComparison() {
    if (compareReady || !censusIndex) return;
    compareReady = true;
    for (const [code, name] of Object.entries(STATE_NAMES)) $('compareState').add(new Option(name, code));
    $('compareType').onchange = () => {
      chosen.splice(0, chosen.length);
      $('compareState').value = '';
      $('compareSearch').value = '';
      renderChosen();
      renderChoices();
      renderMetricChoices();
    };
    $('compareState').onchange = renderChoices;
    $('compareSearch').oninput = renderChoices;
    $('compareMetric').onchange = renderComparison;
    $('compareValueMode').onchange = renderComparison;
    $('compareClear').onclick = () => {
      chosen.splice(0, chosen.length);
      renderChosen();
      renderChoices();
      renderMetricChoices();
      $('compareOutput').hidden = true;
      $('compareExport').disabled = true;
      $('compareStatus').textContent = 'Choose 2–4 areas from the same Census geography and compare published 2021 measures.';
    };
    $('compareExport').onclick = exportComparison;
    renderChoices();
    renderMetricChoices();
    renderChosen();
    $('compareStatus').textContent = 'Choose 2–4 areas from the same Census geography and compare published 2021 measures.';
  }

  function compareType() { return $('compareType').value; }

  function renderChoices() {
    if (!censusIndex) return;
    const type = compareType();
    const state = $('compareState').value;
    const query = $('compareSearch').value.trim().toLowerCase();
    const rows = (censusIndex.geographies[type] || []).filter(row =>
      (!state || String(row.state) === state) &&
      (!query || row.name.toLowerCase().includes(query) || row.code.toLowerCase().includes(query))
    );
    const available = rows.filter(row => !chosen.some(item => keyFor(item) === keyFor({...row, type}))).slice(0, 20);
    $('compareChoices').innerHTML = available.length
      ? available.map(row => '<button type="button" class="comparison-choice" data-compare-add="' + esc(row.code) + '" aria-label="Add ' + esc(row.name) + ', ' + esc(labelForState(row.state)) + ' to comparison">' +
          '<span>' + esc(row.name) + '</span><small>' + esc(labelForState(row.state)) + ' · ' + esc(row.code) + '</small></button>').join('')
      : '<p class="comparison-empty">' + (rows.length ? 'All matching areas are already selected.' : 'No areas match this search.') + '</p>';
    $('compareChoiceStatus').textContent = rows.length.toLocaleString() + ' matching ' + (type === 'SAL' ? 'localities' : 'SA4s') + (rows.length > 20 ? ' · showing first 20; narrow the search to find more.' : '.');
    $('compareChoices').querySelectorAll('[data-compare-add]').forEach(button => button.onclick = () => addArea(button.dataset.compareAdd));
  }

  function addArea(code) {
    if (chosen.length >= 4) {
      $('compareStatus').textContent = 'A comparison can include up to four areas. Remove one to add another.';
      return;
    }
    if (chosen.length >= 1 && chosen.length < 4) {
      // The minimum of two is enforced at render/export time.
    }
    const row = (censusIndex.geographies[compareType()] || []).find(item => item.code === code);
    if (!row || chosen.some(item => keyFor(item) === compareType() + ':' + code)) return;
    chosen.push({...row, type: compareType()});
    renderChosen();
    renderChoices();
    renderMetricChoices();
    if (chosen.length >= 2) renderComparison();
    else $('compareStatus').textContent = 'Add one more area to begin the comparison.';
  }

  function removeArea(code) {
    const index = chosen.findIndex(item => item.code === code);
    if (index < 0) return;
    chosen.splice(index, 1);
    renderChosen();
    renderChoices();
    renderMetricChoices();
    if (chosen.length >= 2) renderComparison();
    else {
      $('compareOutput').hidden = true;
      $('compareExport').disabled = true;
      $('compareStatus').textContent = chosen.length ? 'Add one more area to begin the comparison.' : 'Choose 2–4 areas from the same Census geography and compare published 2021 measures.';
    }
  }

  function renderChosen() {
    $('compareSelected').innerHTML = chosen.length
      ? chosen.map(row => '<li><span><strong>' + esc(row.name) + '</strong><small>' + esc(labelForState(row.state)) + ' · ' + esc(row.type) + ' ' + esc(row.code) + '</small></span><button type="button" class="comparison-remove" data-compare-remove="' + esc(row.code) + '" aria-label="Remove ' + esc(row.name) + '">Remove</button></li>').join('')
      : '<li class="comparison-empty">No areas selected yet.</li>';
    $('compareSelected').querySelectorAll('[data-compare-remove]').forEach(button => button.onclick = () => removeArea(button.dataset.compareRemove));
    $('compareSelectedCount').textContent = chosen.length + ' of 4 selected';
    $('compareClear').disabled = chosen.length === 0;
    $('compareExport').disabled = chosen.length < 2 || compareBusy;
  }

  function renderMetricChoices() {
    const previous = $('compareMetric').value;
    const metricMap = new Map();
    if (chosen.length) {
      const row = chosen[0];
      const shardFile = row.type === 'SAL' ? 'SAL_' + row.state + '.json.gz' : 'SA4.json.gz';
      censusJSON(shardFile).then(shard => {
        const profile = shard[row.code];
        if (!profile) return;
        const options = profile.metrics.map(metric => '<option value="' + esc(metric.id) + '">' + esc(metric.label) + '</option>').join('');
        $('compareMetric').innerHTML = options;
        if (profile.metrics.some(metric => metric.id === previous)) $('compareMetric').value = previous;
        if (chosen.length >= 2) renderComparison();
      }).catch(error => {
        $('compareStatus').textContent = 'Could not load the selected profile measures: ' + error.message;
      });
    } else {
      $('compareMetric').innerHTML = '<option value="">Add two areas to choose a measure</option>';
    }
  }

  async function selectedProfiles() {
    const type = chosen[0]?.type;
    if (chosen.length < 2 || chosen.length > 4 || chosen.some(item => item.type !== type)) return [];
    return Promise.all(chosen.map(async row => {
      const file = type === 'SAL' ? 'SAL_' + row.state + '.json.gz' : 'SA4.json.gz';
      const shard = await censusJSON(file);
      return {area: row, profile: shard[row.code]};
    }));
  }

  function percentText(value) {
    return typeof value === 'number' && Number.isFinite(value) ? value.toFixed(1) + '%' : 'Not reported';
  }

  function dataRows(profiles, metric) {
    const categories = new Map();
    for (const item of profiles) {
      const areaMetric = item.profile?.metrics?.find(entry => entry.id === metric.id);
      for (const category of areaMetric?.categories || []) {
        const label = String(category.label ?? 'Unlabelled category');
        if (!categories.has(label)) categories.set(label, new Array(profiles.length).fill(null));
        categories.get(label)[profiles.indexOf(item)] = {value: category.value, source_field: category.source_field || ''};
      }
    }
    return [...categories.entries()].map(([label, values]) => ({label, values}));
  }

  function renderComparison() {
    if (compareBusy) return;
    if (chosen.length < 2) {
      $('compareOutput').hidden = true;
      $('compareExport').disabled = true;
      return;
    }
    compareBusy = true;
    $('compareStatus').textContent = 'Loading comparable 2021 profiles…';
    $('compareExport').disabled = true;
    selectedProfiles().then(profiles => {
      if (chosen.length < 2 || profiles.length !== chosen.length || profiles.some(item => !item.profile)) {
        $('compareStatus').textContent = 'A selected area has no profile in the current release.';
        $('compareOutput').hidden = true;
        return;
      }
      const metricId = $('compareMetric').value;
      const metrics = profiles.map(item => item.profile.metrics.find(metric => metric.id === metricId));
      if (!metricId || metrics.some(metric => !metric)) {
        $('compareStatus').textContent = 'Choose a measure shared by every selected area.';
        $('compareOutput').hidden = true;
        return;
      }
      const metric = metrics[0];
      const rows = dataRows(profiles, metric);
      const mode = $('compareValueMode').value;
      const graphRows = [...rows].sort((a, b) => {
        const maxShare = row => Math.max(0, ...row.values.map((cell, index) => {
          const denominator = metrics[index].denominator;
          return cell && typeof cell.value === 'number' && denominator > 0 ? 100 * cell.value / denominator : 0;
        }));
        return maxShare(b) - maxShare(a);
      }).slice(0, 12);
      const largestCount = Math.max(1, ...rows.flatMap(row => row.values.map(cell => typeof cell?.value === 'number' ? cell.value : 0)));
      const geographyNames = profiles.map(item => item.profile.name);
      $('compareTitleOutput').textContent = metric.label;
      $('compareMeta').innerHTML = '<strong>ABS Census 2021 · ASGS Edition 3 (2021 boundaries)</strong><br>' +
        'Source universe and denominator are shown for every area below. ' +
        (metric.multiple_response ? 'Multiple responses are allowed; category shares may sum above 100%.' : 'Counts are perturbed; category shares may not sum to exactly 100%.') +
        (metric.partial_distribution ? ' This is a partial distribution; omitted groups are not inferred.' : '') +
        ' Missing categories stay “Not reported”, not zero. ' +
        '<a href="' + esc(metric.source_url) + '" target="_blank" rel="noopener">' + esc(metric.source_table) + ' source ↗</a>';
      $('compareGraphCaption').textContent = mode === 'percent'
        ? 'Bars show percent of each area’s stated source universe. Chart shows the 12 categories with the largest share in any selected area; the table and CSV include every category.'
        : 'Counts use a within-category scale so areas can be compared. Chart shows the 12 most represented categories; the table and CSV include every category.';
      $('compareGraph').innerHTML = graphRows.map(row => {
        const bars = row.values.map((cell, index) => {
          const denominator = metrics[index].denominator;
          const count = cell?.value;
          const share = typeof count === 'number' && denominator > 0 ? 100 * count / denominator : null;
          const width = mode === 'percent' ? share : typeof count === 'number' ? 100 * count / largestCount : null;
          return '<div class="comparison-bar-row"><span class="comparison-area-label">' + esc(geographyNames[index]) + '</span>' +
            '<span class="comparison-track" aria-hidden="true"><span class="comparison-bar area-' + index + '" style="width:' + (width == null ? 0 : Math.min(100, Math.max(0, width))) + '%"></span></span>' +
            '<span class="comparison-bar-value">' + (mode === 'percent' ? percentText(share) : (typeof count === 'number' ? esc(censusNumber(count)) : 'Not reported')) + '</span></div>';
        }).join('');
        return '<article class="comparison-category"><h4>' + esc(row.label) + '</h4>' + bars + '</article>';
      }).join('');
      $('compareTableCaption').textContent = metric.label + ' · ' + metric.source_table + ' · ABS Census 2021';
      $('compareTableHead').innerHTML = '<tr><th scope="col">Category</th>' + profiles.map(item => '<th scope="col">' + esc(item.profile.name) + '<br><small>' + esc(item.area.type + ' ' + item.area.code) + '</small></th>').join('') + '</tr>';
      $('compareTableBody').innerHTML = rows.map(row => '<tr><th scope="row">' + esc(row.label) + '</th>' + row.values.map((cell, index) => {
        const count = cell?.value;
        const denominator = metrics[index].denominator;
        const share = typeof count === 'number' && denominator > 0 ? 100 * count / denominator : null;
        return '<td>' + (typeof count === 'number' ? esc(censusNumber(count)) : 'Not reported') + '<small>' + percentText(share) + ' · denominator ' + esc(censusNumber(denominator)) + ' ' + esc(metrics[index].unit || '') + '</small></td>';
      }).join('') + '</tr>').join('');
      $('compareSource').innerHTML = 'Source: <a href="' + esc(metric.source_url) + '" target="_blank" rel="noopener">' + esc(metric.source_table) + ' ↗</a>. ' +
        'Census year 2021; ASGS Edition 3 boundaries. Geography codes: ' +
        profiles.map(item => esc(item.area.type + ' ' + item.area.code)).join('; ') + '. ' +
        esc(metric.universe) + '. Counts are published values, not estimates.';
      $('compareOutput').hidden = false;
      $('compareExport').disabled = false;
      $('compareStatus').textContent = 'Comparing ' + profiles.length + ' areas using the same Census 2021 measure.';
      $('compareExport').dataset.metric = metric.id;
      $('compareExport').dataset.universe = metric.universe;
      $('compareExport').dataset.source = metric.source_table;
      $('compareExport').dataset.sourceUrl = metric.source_url;
      $('compareExport').dataset.unit = metric.unit || '';
      $('compareExport').dataset.multiple = String(!!metric.multiple_response);
      $('compareExport').dataset.notes = (metric.notes || []).join(' | ');
      $('compareExport').dataset.partial = String(!!metric.partial_distribution);
      $('compareExport').dataset.boundary = profiles[0].profile.boundary_year;
      $('compareExport').dataset.year = profiles[0].profile.year;
      $('compareExport').dataset.label = metric.label;
      $('compareOutput').scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
    }).catch(error => {
      $('compareStatus').textContent = 'Could not compare these areas: ' + error.message;
      $('compareOutput').hidden = true;
    }).finally(() => {
      compareBusy = false;
      renderChosen();
      $('compareExport').disabled = chosen.length < 2;
    });
  }

  function exportComparison() {
    if (chosen.length < 2) return;
    selectedProfiles().then(profiles => {
      const metricId = $('compareMetric').value;
      const metrics = profiles.map(item => item.profile.metrics.find(metric => metric.id === metricId));
      if (profiles.length !== chosen.length || metrics.some(metric => !metric)) return;
      const rows = dataRows(profiles, metrics[0]).flatMap(category =>
        profiles.map((item, index) => {
          const cell = category.values[index];
          const value = cell?.value;
          const denominator = metrics[index].denominator;
          return {
            geography_type: item.area.type,
            geography_code: item.area.code,
            geography_name: item.profile.name,
            state: labelForState(item.area.state),
            census_year: item.profile.year,
            boundary_edition: item.profile.boundary_year,
            metric_id: metrics[index].id,
            measure: metrics[index].label,
            category: category.label,
            count: typeof value === 'number' ? value : '',
            percent_of_universe: typeof value === 'number' && denominator > 0 ? (100 * value / denominator).toFixed(4) : '',
            denominator,
            denominator_unit: metrics[index].unit || '',
            source_universe: metrics[index].universe,
            source_table: metrics[index].source_table,
            source_url: metrics[index].source_url,
            source_field: cell?.source_field || '',
            multiple_response: !!metrics[index].multiple_response,
            partial_distribution: !!metrics[index].partial_distribution,
            notes: (metrics[index].notes || []).join(' | '),
            value_status: cell ? (typeof value === 'number' ? 'published' : 'not reported') : 'not reported',
            method: 'Published Census 2021 value for selected 2021 geography; no conversion to 2026 boundaries'
          };
        })
      );
      exportCSV(rows, 'Locus_Area_Comparison_Census2021.csv');
    }).catch(error => {
      $('compareStatus').textContent = 'CSV export failed: ' + error.message;
    });
  }

  if (censusIndex) initComparison();
  else document.addEventListener('locus:censusready', initComparison, {once:true});
})();