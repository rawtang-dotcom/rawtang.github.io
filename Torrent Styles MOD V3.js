(function () {
  'use strict';

  var config = {
    version: '4.0.0',
    name: 'Torrent Styles & Smart Parser MOD',
    pluginId: 'torrent_styles_smart_mod'
  };

  // Пороги для оригинальных бейджей
  var TH = {
    seeds: { danger_below: 5, good_from: 10, top_from: 20 },
    bitrate: { warn_from: 50, danger_from: 100 },
    size: { mid_from_gb: 50, high_from_gb: 100, top_from_gb: 200 },
    debounce_ms: 60
  };

  // Стили оформления (расширенные вашими фирменными цветами)
  var styles = {
    // Базовый вид для ВСЕХ бейджей (и старых, и наших новых)
    '.torrent-item__bitrate > span.ts-bitrate, .torrent-item__seeds > span.ts-seeds, .torrent-item__grabs > span.ts-grabs, .torrent-item__size.ts-size, .ts-custom-badge': {
      'display': 'inline-flex',
      '-webkit-box-align': 'center',
      '-webkit-align-items': 'center',
      '-moz-box-align': 'center',
      '-ms-flex-align': 'center',
      'align-items': 'center',
      '-webkit-box-pack': 'center',
      '-webkit-justify-content': 'center',
      '-moz-box-pack': 'center',
      '-ms-flex-pack': 'center',
      'justify-content': 'center',
      'box-sizing': 'border-box',
      'min-height': '1.7em',
      'padding': '0.15em 0.45em',
      'border-radius': '0.5em',
      'font-weight': '700',
      'font-size': '0.9em',
      'line-height': '1',
      'white-space': 'nowrap',
      'vertical-align': 'middle',
      'font-variant-numeric': 'tabular-nums',
      'margin-right': '0.55em'
    },

    '.torrent-item__bitrate, .torrent-item__grabs, .torrent-item__seeds': {
      'margin-right': '0.55em'
    },

    // --- Оригинальные стили из вашего шаблона ---
    '.torrent-item__seeds > span.ts-seeds': { color: '#5cd4b0', 'background-color': 'rgba(92, 212, 176, 0.14)', border: '0.15em solid rgba(92, 212, 176, 0.90)', 'box-shadow': '0 0 0.75em rgba(92, 212, 176, 0.28)' },
    '.torrent-item__seeds > span.ts-seeds.low-seeds': { color: '#ff5f6d', 'background-color': 'rgba(255, 95, 109, 0.14)', border: '0.15em solid rgba(255, 95, 109, 0.82)', 'box-shadow': '0 0 0.65em rgba(255, 95, 109, 0.26)' },
    '.torrent-item__seeds > span.ts-seeds.good-seeds': { color: '#43cea2', 'background-color': 'rgba(67, 206, 162, 0.16)', border: '0.15em solid rgba(67, 206, 162, 0.92)', 'box-shadow': '0 0 0.9em rgba(67, 206, 162, 0.34)' },
    '.torrent-item__seeds > span.ts-seeds.high-seeds': { color: '#ffc371', background: 'linear-gradient(135deg, rgba(255, 195, 113, 0.28), rgba(67, 206, 162, 0.10))', border: '0.15em solid rgba(255, 195, 113, 0.92)', 'box-shadow': '0 0 0.95em rgba(255, 195, 113, 0.38)' },
    '.torrent-item__grabs > span.ts-grabs': { color: '#4db6ff', 'background-color': 'rgba(77, 182, 255, 0.12)', border: '0.15em solid rgba(77, 182, 255, 0.82)' },
    '.torrent-item__bitrate > span.ts-bitrate': { color: '#5cd4b0', 'background-color': 'rgba(67, 206, 162, 0.10)', border: '0.15em solid rgba(92, 212, 176, 0.78)' },
    '.torrent-item__bitrate > span.ts-bitrate.high-bitrate': { color: '#ffc371', background: 'linear-gradient(135deg, rgba(255, 195, 113, 0.28), rgba(67, 206, 162, 0.10))', border: '0.15em solid rgba(255, 195, 113, 0.92)' },
    '.torrent-item__bitrate > span.ts-bitrate.very-high-bitrate': { color: '#ff5f6d', background: 'linear-gradient(135deg, rgba(255, 95, 109, 0.28), rgba(67, 206, 162, 0.08))', border: '0.15em solid rgba(255, 95, 109, 0.92)' },
    '.torrent-item__size.ts-size': { color: '#5cd4b0', 'background-color': 'rgba(92, 212, 176, 0.12)', border: '0.15em solid rgba(92, 212, 176, 0.82)' },
    '.torrent-item__size.ts-size.mid-size': { color: '#43cea2', 'background-color': 'rgba(67, 206, 162, 0.16)', border: '0.15em solid rgba(67, 206, 162, 0.92)' },
    '.torrent-item__size.ts-size.high-size': { color: '#ffc371', background: 'linear-gradient(135deg, rgba(255, 195, 113, 0.28), rgba(67, 206, 162, 0.10))', border: '0.15em solid rgba(255, 195, 113, 0.95)' },
    '.torrent-item__size.ts-size.top-size': { color: '#ff5f6d', background: 'linear-gradient(135deg, rgba(255, 95, 109, 0.28), rgba(67, 206, 162, 0.08))', border: '0.15em solid rgba(255, 95, 109, 0.95)' },

    // --- НОВЫЕ СТИЛИ ДЛЯ СВЕЖИХ БЕЙДЖЕЙ ---
    
    // Тип медиа (Аниме, Концерт и т.д.) — Насыщенный сине-голубой
    '.ts-badge-type': { color: '#4db6ff', 'background-color': 'rgba(77, 182, 255, 0.12)', border: '0.15em solid rgba(77, 182, 255, 0.82)', 'box-shadow': '0 0 0.5em rgba(77, 182, 255, 0.2)' },
    
    // Год выпуска — Нейтральный белый/серый контур
    '.ts-badge-year': { color: '#ffffff', 'background-color': 'rgba(255, 255, 255, 0.06)', border: '0.15em solid rgba(255, 255, 255, 0.35)' },
    
    // Качество и форматы (HDR, DV, Remux) — Фиолетово-пурпурный градиент
    '.ts-badge-format': { color: '#e040fb', 'background-color': 'rgba(224, 64, 251, 0.12)', border: '0.15em solid rgba(224, 64, 251, 0.82)', 'box-shadow': '0 0 0.5em rgba(224, 64, 251, 0.2)' },
    
    // Цветовая сетка рейтингов и качества (Золото / Изумруд / Красный)
    '.ts-gold-badge': { color: '#ffc371', background: 'linear-gradient(135deg, rgba(255, 195, 113, 0.25), rgba(67, 206, 162, 0.08))', border: '0.15em solid rgba(255, 195, 113, 0.92)', 'box-shadow': '0 0 0.8em rgba(255, 195, 113, 0.3)' },
    '.ts-emerald-badge': { color: '#5cd4b0', 'background-color': 'rgba(92, 212, 176, 0.12)', border: '0.15em solid rgba(92, 212, 176, 0.85)' },
    '.ts-red-badge': { color: '#ff5f6d', 'background-color': 'rgba(255, 95, 109, 0.12)', border: '0.15em solid rgba(255, 95, 109, 0.82)' },

    '.torrent-item.selector.focus': { 'box-shadow': '0 0 0 0.3em rgba(67, 206, 162, 0.4)' },
    '.torrent-item.focus::after': { border: '0.24em solid #5cd4b0', 'box-shadow': '0 0 0.6em rgba(92, 212, 176, 0.18)', 'border-radius': '0.9em' },
    '.scroll__body': { margin: '5px' }
  };

  // Функция глубокого текстового анализа раздачи
  function parseTorrentTitle(title) {
    var res = { type: 'Фильм', year: '', rating: '', quality: '', formats: [] };
    var text = title.toLowerCase();

    // 1. Определение точного ТИПА контента (Иерархическая проверка)
    if (/\b(аниме|anime|manga)\b/i.test(text)) res.type = 'Аниме';
    else if (/\b(концерт|concert|live\s*in|выступление)\b/i.test(text)) res.type = 'Концерт';
    else if (/\b(передача|шоу|show|tv-show|тв-шоу|телепередача|документальный|doc)\b/i.test(text)) res.type = 'Передача';
    else if (/s\d+e\d+|\b(сезон|серии|серия|s\d+|сериал|tv-series|tv|complete)\b/i.test(text)) res.type = 'Сериал';
    else if (/\b(фильмы|фильм|movie|кино)\b/i.test(text)) res.type = 'Фильм';

    // 2. Поиск ГОДА выпуска (Ищет 4 цифры подряд, исключая битрейты и разрешения типа 2160)
    var yearMatch = title.match(/\b(19\d{2}|20[0-2]\d)\b/);
    if (yearMatch && yearMatch[1] !== '2160') res.year = yearMatch[1];

    // 3. Поиск РЕЙТИНГА (Если релизеры вшили оценку IMDb или Кинопоиска в название)
    var ratMatch = title.match(/(?:imdb|кп|kp)[:\s]*(\d[\.,]\d)/i);
    if (ratMatch) res.rating = ratMatch[1].replace(',', '.');

    // 4. Определение КАЧЕСТВА видео
    if (/\b(4k|2160p|uhd)\b/i.test(text)) res.quality = '4K';
    else if (/\b(1080p|fhd|bdrip|hdlight)\b/i.test(text)) res.quality = '1080p';
    else if (/\b(720p|hd)\b/i.test(text)) res.quality = '720p';

    // 5. Извлечение ФОРМАТОВ видео и специфических тегов
    if (/\b(dv|dolby\s*vision)\b/i.test(text)) res.formats.push('DV');
    if (/\b(hdr10\+)\b/i.test(text)) res.formats.push('HDR10+');
    else if (/\b(hdr)\b/i.test(text)) res.formats.push('HDR');
    if (/\bremux\b/i.test(text)) res.formats.push('Remux');
    if (/\bweb[- ](dl|rip)\b/i.test(text)) res.formats.push('WEB-DL');

    return res;
  }

  function injectStyles() {
    try {
      var style = document.createElement('style');
      var css = Object.keys(styles).map(function (sel) {
        var props = styles[sel];
        var rules = Object.keys(props).map(function (p) { return p + ': ' + props[p] + ' !important'; }).join('; ');
        return sel + ' { ' + rules + ' }';
      }).join('\n');
      style.setAttribute('data-' + config.pluginId + '-styles', 'true');
      style.innerHTML = css;
      document.head.appendChild(style);
    } catch (e) { console.error(config.name, 'style error:', e); }
  }

  var tsUpdateTimer = null;
  function scheduleUpdate(delayMs) {
    if (tsUpdateTimer) clearTimeout(tsUpdateTimer);
    tsUpdateTimer = setTimeout(function () {
      tsUpdateTimer = null;
      updateTorrentStyles();
    }, delayMs || TH.debounce_ms);
  }

  function tsParseFloat(t) { var m = ((t || '') + '').trim().match(/(\d+(?:[.,]\d+)?)/); return m ? (parseFloat(m[1].replace(',', '.')) || 0) : 0; }
  function tsParseInt(t) { var v = parseInt(((t || '') + '').trim(), 10); return isNaN(v) ? 0 : v; }
  function tsApplyTier(el, clsClear, clsAdd) { try { clsClear.forEach(function (c) { el.classList.remove(c); }); if (clsAdd) el.classList.add(clsAdd); } catch (e) { } }

  function tsParseSizeToGb(text) {
    try {
      var t = ((text || '') + '').replace(/\u00A0/g, ' ').trim();
      var m = t.match(/(\d+(?:[.,]\d+)?)\s*(kb|mb|gb|tb|кб|мб|гб|тб)/i);
      if (!m) return null;
      var num = parseFloat((m[1] || '0').replace(',', '.')), unit = (m[2] || '').toLowerCase(), gb = 0;
      if (unit === 'tb' || unit === 'тб') gb = num * 1024;
      else if (unit === 'gb' || unit === 'гб') gb = num;
      else if (unit === 'mb' || unit === 'мб') gb = num / 1024;
      return gb;
    } catch (e) { return null; }
  }

  var torrentRenderHooked = false;

  function updateTorrentStyles(root) {
    try {
      var scope = root && typeof root.querySelectorAll === 'function' ? root : document;
      var targetItems = root ? [root] : scope.querySelectorAll('.torrent-item');

      targetItems.forEach(function (item) {
        if (!item || !item.querySelector) return;

        // --- БЛОК АВТОМАТИЧЕСКОГО ПАРСИНГА НАЗВАНИЯ ---
        if (!item.classList.contains('ts-parsed-addons')) {
          var titleEl = item.querySelector('.torrent-item__title');
          var infoEl = item.querySelector('.torrent-item__info');

          if (titleEl && infoEl) {
            var rawTitle = titleEl.textContent || '';
            var meta = parseTorrentTitle(rawTitle);
            var badgesQueue = [];

            // 1. Добавляем тип медиа (Фильм, Аниме...)
            badgesQueue.push({ text: meta.type, cls: 'ts-badge-type' });

            // 2. Добавляем год
            if (meta.year) badgesQueue.push({ text: meta.year, cls: 'ts-badge-year' });

            // 3. Добавляем рейтинг (если найден в строке)
            if (meta.rating) {
              var r = parseFloat(meta.rating);
              var rClass = r >= 8 ? 'ts-gold-badge' : (r >= 6 ? 'ts-emerald-badge' : 'ts-red-badge');
              badgesQueue.push({ text: '★ ' + meta.rating, cls: rClass });
            }

            // 4. Добавляем качество видео (4K, 1080p)
            if (meta.quality) {
              var qClass = meta.quality === '4K' ? 'ts-gold-badge' : 'ts-emerald-badge';
              badgesQueue.push({ text: meta.quality, cls: qClass });
            }

            // 5. Добавляем форматы (HDR, DV, Remux)
            if (meta.formats.length > 0) {
              meta.formats.forEach(function (f) {
                badgesQueue.push({ text: f, cls: 'ts-badge-format' });
              });
            }

            // Рендерим созданную очередь бейджей с левой стороны информационной строки
            for (var i = badgesQueue.length - 1; i >= 0; i--) {
              var b = badgesQueue[i];
              var span = document.createElement('span');
              span.className = 'ts-custom-badge ' + b.cls;
              span.textContent = b.text;
              infoEl.insertBefore(span, infoEl.firstChild);
            }
            item.classList.add('ts-parsed-addons');
          }
        }

        // --- Ваша оригинальная обработка сидов/пиров/размера ---
        item.querySelectorAll('.torrent-item__seeds span').forEach(function (span) {
          var value = tsParseInt(span.textContent); span.classList.add('ts-seeds');
          var tier = ''; if (value < TH.seeds.danger_below) tier = 'low-seeds'; else if (value >= TH.seeds.top_from) tier = 'high-seeds'; else if (value >= TH.seeds.good_from) tier = 'good-seeds';
          tsApplyTier(span, ['low-seeds', 'good-seeds', 'high-seeds'], tier);
        });

        item.querySelectorAll('.torrent-item__bitrate span').forEach(function (span) {
          var value = tsParseFloat(span.textContent); span.classList.add('ts-bitrate');
          var tier = ''; if (value > TH.bitrate.danger_from) tier = 'very-high-bitrate'; else if (value >= TH.bitrate.warn_from) tier = 'high-bitrate';
          tsApplyTier(span, ['high-bitrate', 'very-high-bitrate'], tier);
        });

        item.querySelectorAll('.torrent-item__grabs span').forEach(function (span) {
          var value = tsParseInt(span.textContent); span.classList.add('ts-grabs');
          tsApplyTier(span, ['high-grabs'], value > 10 ? 'high-grabs' : '');
        });

        item.querySelectorAll('.torrent-item__size').forEach(function (el) {
          el.classList.add('ts-size'); var gb = tsParseSizeToGb(el.textContent);
          if (gb === null) { tsApplyTier(el, ['mid-size', 'high-size', 'top-size'], ''); return; }
          var tier = ''; if (gb > TH.size.top_from_gb) tier = 'top-size'; else if (gb >= TH.size.high_from_gb) tier = 'high-size'; else if (gb >= TH.size.mid_from_gb) tier = 'mid-size';
          tsApplyTier(el, ['mid-size', 'high-size', 'top-size'], tier);
        });

      });
    } catch (e) { console.error(config.name, 'update error:', e); }
  }

  function attachTorrentRenderHook() {
    if (torrentRenderHooked) return;
    if (typeof Lampa === 'undefined' || !Lampa.Listener || typeof Lampa.Listener.follow !== 'function') return;
    torrentRenderHooked = true;

    Lampa.Listener.follow('torrent', function (e) {
      if (!e || e.type !== 'render' || !e.item) return;
      var node = e.item[0];
      if (!node && e.item.get && typeof e.item.get === 'function') node = e.item.get(0);
      if (node) updateTorrentStyles(node);
    });
    scheduleUpdate(0);
  }

  function registerPlugin() {
    try {
      if (typeof Lampa !== 'undefined') {
        Lampa.Manifest = Lampa.Manifest || {};
        Lampa.Manifest.plugins = Lampa.Manifest.plugins || {};
        Lampa.Manifest.plugins[config.pluginId] = {
          type: 'other', name: config.name, version: config.version,
          description: 'Мод разметки торрентов: автоопределение типов, качества, года и форматов.'
        };
      }
    } catch (e) { } finally { window['plugin_' + config.pluginId + '_ready'] = true; }
  }

  function init() {
    injectStyles();
    attachTorrentRenderHook();
    if (window.appready) { registerPlugin(); scheduleUpdate(200); } 
    else if (typeof Lampa !== 'undefined' && Lampa.Listener) {
      Lampa.Listener.follow('app', function (e) { if (e.type === 'ready') { registerPlugin(); scheduleUpdate(200); } });
    }
  }

  init();
})();