(function () {
  'use strict';

  const cities = window.CHINA_102_CITIES || [];
  const pack = window.CHINA_102_PIXEL_PACK || {};
  const player = window.China102Pixel.createPlayer({ cacheLimit: 24, fps: 13 });
  player.loadPack(pack);

  const REGIONS = ['全部', '东北', '华北', '西北', '华东', '华中', '华南', '西南', '港澳台'];
  const EFFECT_LIST = ['clouds', 'night', 'snow', 'autumn', 'mist', 'waterfall', 'aurora', 'bluetears', 'desert', 'none'];
  const EFFECT_LABELS = Object.assign({ none: '静态无动效' }, pack.effectLabels || {});

  let mode = 'code'; // 'code' | 'webp'
  let modalMode = 'code';
  let activeRegion = '全部';
  let query = '';
  let modalCity = null;
  let modalEffect = null;

  const elGrid = document.getElementById('grid');
  const elCount = document.getElementById('count-label');
  const elRegionBar = document.getElementById('region-bar');
  const elSearch = document.getElementById('search-input');
  const btnCode = document.getElementById('btn-mode-code');
  const btnWebp = document.getElementById('btn-mode-webp');

  const elModal = document.getElementById('modal');
  const elModalBackdrop = document.getElementById('modal-backdrop');
  const elModalClose = document.getElementById('modal-close');
  const elModalCanvas = document.getElementById('modal-canvas');
  const elModalImg = document.getElementById('modal-img');
  const elModalTitle = document.getElementById('modal-title');
  const elModalLandmark = document.getElementById('modal-landmark');
  const elModalId = document.getElementById('modal-id');
  const elModalEffects = document.getElementById('modal-effects');
  const elModalSnippet = document.getElementById('modal-snippet');
  const elModalBtnCode = document.getElementById('modal-btn-code');
  const elModalBtnWebp = document.getElementById('modal-btn-webp');
  const elModalRawLink = document.getElementById('modal-raw-link');

  const observer = typeof IntersectionObserver !== 'undefined'
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          const cv = entry.target;
          const id = cv.dataset.cityId;
          if (entry.isIntersecting && mode === 'code') {
            player.play(cv, id);
          } else {
            player.stop(cv);
          }
        });
      }, { rootMargin: '120px' })
    : null;

  function syncUrlParams(cityId, activeMode) {
    try {
      const url = new URL(window.location.href);
      if (cityId) {
        url.searchParams.set('city', cityId);
        url.searchParams.set('mode', activeMode || 'code');
      } else {
        url.searchParams.delete('city');
        url.searchParams.delete('effect');
        if (activeMode === 'webp') url.searchParams.set('mode', 'webp');
        else url.searchParams.delete('mode');
      }
      window.history.replaceState(null, '', url.toString());
    } catch (_) {}
  }

  function updateGlobalModeButtons() {
    btnCode.classList.toggle('active', mode === 'code');
    btnWebp.classList.toggle('active', mode === 'webp');
  }

  function renderRegions() {
    elRegionBar.innerHTML = '';
    REGIONS.forEach(function (reg) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'region-btn' + (reg === activeRegion ? ' active' : '');
      btn.textContent = reg;
      btn.addEventListener('click', function () {
        activeRegion = reg;
        renderRegions();
        renderGrid();
      });
      elRegionBar.appendChild(btn);
    });
  }

  function getFilteredCities() {
    const q = query.trim().toLowerCase();
    return cities.filter(function (c) {
      if (activeRegion !== '全部' && c.region !== activeRegion) return false;
      if (!q) return true;
      return (
        c.id.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q) ||
        c.provName.toLowerCase().includes(q) ||
        c.landmark.toLowerCase().includes(q) ||
        c.pinyin.toLowerCase().includes(q)
      );
    });
  }

  function renderGrid() {
    if (observer) observer.disconnect();
    player.stopAll();
    elGrid.innerHTML = '';
    const list = getFilteredCities();
    elCount.textContent = '共 ' + list.length + ' 座城市';

    const frag = document.createDocumentFragment();
    list.forEach(function (c) {
      const card = document.createElement('article');
      card.className = 'card';
      card.addEventListener('click', function () { openModal(c, mode); });

      const media = document.createElement('div');
      media.className = 'media-box';

      if (mode === 'code') {
        const cv = document.createElement('canvas');
        cv.className = 'pixel-canvas';
        cv.width = 192;
        cv.height = 108;
        cv.dataset.cityId = c.id;
        player.drawStatic(cv, c.id);
        if (observer) observer.observe(cv);
        else player.play(cv, c.id);
        media.appendChild(cv);
      } else {
        const img = document.createElement('img');
        img.className = 'webp-img';
        img.loading = 'lazy';
        img.src = 'webp/' + encodeURIComponent(c.webp);
        img.alt = c.city + ' · ' + c.landmark;
        media.appendChild(img);
      }

      const tag = document.createElement('span');
      tag.className = 'tag-id';
      tag.textContent = c.id;
      media.appendChild(tag);

      const info = document.createElement('div');
      info.className = 'card-info';
      info.innerHTML =
        '<div class="card-title"><span>' + c.city + '</span><span class="card-prov">' + c.provName + '</span></div>' +
        '<div class="card-landmark">' + c.landmark + '</div>';

      card.appendChild(media);
      card.appendChild(info);
      frag.appendChild(card);
    });
    elGrid.appendChild(frag);
  }

  function updateModalSnippet() {
    if (!modalCity) return;
    if (modalMode === 'code') {
      const fxArg = modalEffect && modalEffect !== modalCity.effect ? ", { effect: '" + modalEffect + "' }" : '';
      elModalSnippet.textContent =
        "// 16-bit 动态代码画调用示例（整包 data.all.js + player.js，或单城 by-city/" + modalCity.code16bit + "）\n" +
        "const player = China102Pixel.createPlayer();\n" +
        "player.loadPack(window.CHINA_102_PIXEL_PACK);\n" +
        "player.play(document.getElementById('canvas'), '" + modalCity.id + "'" + fxArg + ");";
    } else {
      elModalSnippet.textContent =
        "<!-- 480×270 高清 WebP 直接引用 -->\n" +
        "<img src=\"webp/" + modalCity.webp + "\" alt=\"" + modalCity.city + " · " + modalCity.landmark + "\" />";
    }
  }

  function renderModalEffects() {
    elModalEffects.innerHTML = '';
    if (modalMode !== 'code') return;
    EFFECT_LIST.forEach(function (fx) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'fx-chip' + (fx === modalEffect ? ' active' : '');
      btn.textContent = EFFECT_LABELS[fx] || fx;
      btn.addEventListener('click', function () {
        modalEffect = fx;
        player.play(elModalCanvas, modalCity.id, { effect: fx });
        renderModalEffects();
        updateModalSnippet();
      });
      elModalEffects.appendChild(btn);
    });
  }

  function renderModalMedia() {
    if (!modalCity) return;
    elModalBtnCode.classList.toggle('active', modalMode === 'code');
    elModalBtnWebp.classList.toggle('active', modalMode === 'webp');

    if (modalMode === 'code') {
      elModalCanvas.classList.remove('hidden');
      elModalImg.classList.add('hidden');
      player.play(elModalCanvas, modalCity.id, { effect: modalEffect });
      elModalRawLink.href = 'code16bit/by-city/' + encodeURIComponent(modalCity.code16bit);
      elModalRawLink.textContent = '查看 16-bit JSON 原文件 ↗';
    } else {
      player.stop(elModalCanvas);
      elModalCanvas.classList.add('hidden');
      elModalImg.classList.remove('hidden');
      elModalImg.src = 'webp/' + encodeURIComponent(modalCity.webp);
      elModalImg.alt = modalCity.city + ' · ' + modalCity.landmark;
      elModalRawLink.href = 'webp/' + encodeURIComponent(modalCity.webp);
      elModalRawLink.textContent = '查看 WebP 原图 ↗';
    }
    renderModalEffects();
    updateModalSnippet();
    syncUrlParams(modalCity.id, modalMode);
  }

  function openModal(city, targetMode, effectOverride) {
    modalCity = city;
    modalMode = targetMode === 'webp' ? 'webp' : 'code';
    modalEffect = (effectOverride && EFFECT_LIST.includes(effectOverride)) ? effectOverride : (city.effect || 'clouds');
    elModalTitle.textContent = city.city + ' · ' + city.provName;
    elModalLandmark.textContent = city.landmark + '（' + city.region + ' · ' + city.code + '）';
    elModalId.textContent = city.id;
    renderModalMedia();
    elModal.classList.remove('hidden');
  }

  function closeModal() {
    player.stop(elModalCanvas);
    elModal.classList.add('hidden');
    modalCity = null;
    syncUrlParams(null, mode);
  }

  btnCode.addEventListener('click', function () {
    if (mode === 'code') return;
    mode = 'code';
    updateGlobalModeButtons();
    syncUrlParams(modalCity ? modalCity.id : null, mode);
    renderGrid();
  });
  btnWebp.addEventListener('click', function () {
    if (mode === 'webp') return;
    mode = 'webp';
    updateGlobalModeButtons();
    syncUrlParams(modalCity ? modalCity.id : null, mode);
    renderGrid();
  });
  elModalBtnCode.addEventListener('click', function () {
    if (modalMode === 'code') return;
    modalMode = 'code';
    renderModalMedia();
  });
  elModalBtnWebp.addEventListener('click', function () {
    if (modalMode === 'webp') return;
    modalMode = 'webp';
    renderModalMedia();
  });
  elSearch.addEventListener('input', function () {
    query = elSearch.value;
    renderGrid();
  });
  elModalBackdrop.addEventListener('click', closeModal);
  elModalClose.addEventListener('click', closeModal);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !elModal.classList.contains('hidden')) closeModal();
  });
  document.addEventListener('visibilitychange', function () {
    player.setPaused(document.hidden);
  });

  // Read initial URL params (?city=c001&mode=webp|code&effect=...)
  let initCityId = null;
  let initEffect = null;
  try {
    const params = new URLSearchParams(window.location.search);
    const pMode = (params.get('mode') || '').toLowerCase();
    if (pMode === 'webp' || pMode === 'code') mode = pMode;
    initCityId = (params.get('city') || '').trim().toLowerCase();
    initEffect = (params.get('effect') || '').trim().toLowerCase();
  } catch (_) {}

  updateGlobalModeButtons();
  renderRegions();
  renderGrid();

  if (initCityId) {
    const found = cities.find(function (c) {
      return c.id.toLowerCase() === initCityId || c.city.toLowerCase() === initCityId;
    });
    if (found) openModal(found, mode, initEffect);
  }
})();
