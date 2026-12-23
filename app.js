(function () {
  function boot() {
    var STORAGE_KEY = 'focus_studio_v1';
    var DIAL_CIRC = 2 * Math.PI * 106; // 666.02
    var GOAL_CIRC = 2 * Math.PI * 22;  // 138.23

    var TAGS = [
      { id: 'dev', label: '开发', c: '--c1' },
      { id: 'study', label: '学习', c: '--c2' },
      { id: 'read', label: '阅读', c: '--c3' },
      { id: 'life', label: '日常', c: '--c4' }
    ];

    var VAR_KEYS = [
      '--bg', '--sf', '--sf2', '--bd', '--bd2', '--rim',
      '--fg', '--mu', '--ac', '--ac2', '--af',
      '--c1', '--c2', '--c3', '--c4'
    ];

    var PALETTES = {
      classic: {
        light: ['#F5F5F7', '#FFFFFF', '#EAEAEF', 'rgba(0,0,0,0.07)', 'rgba(0,0,0,0.05)', 'rgba(255,255,255,0.9)', '#1D1D1F', '#6E6E73', '#0071E3', '#2997FF', '#FFFFFF', '#0071E3', '#30A14E', '#D97706', '#64748B'],
        dark:  ['#000000', '#161618', '#222225', 'rgba(255,255,255,0.09)', 'rgba(255,255,255,0.06)', 'rgba(255,255,255,0.09)', '#F5F5F7', '#8E8E93', '#2997FF', '#64D2FF', '#000000', '#2997FF', '#32D74B', '#FF9F0A', '#8E8E93']
      },
      titanium: {
        light: ['#F4F2EE', '#FFFFFF', '#EBE7E0', 'rgba(30,25,20,0.08)', 'rgba(30,25,20,0.05)', 'rgba(255,255,255,0.9)', '#1D1B19', '#6F6A63', '#C94A32', '#E57A5E', '#FFFFFF', '#C94A32', '#D9822B', '#467A62', '#6C7582'],
        dark:  ['#121110', '#1C1B19', '#272522', 'rgba(255,250,245,0.09)', 'rgba(255,250,245,0.06)', 'rgba(255,250,245,0.08)', '#F5F2EC', '#9E978E', '#EB674F', '#F3967E', '#121110', '#EB674F', '#E9A05B', '#5EB089', '#8E98A6']
      },
      pine: {
        light: ['#F2F5F2', '#FCFDFC', '#E6ECE7', 'rgba(18,32,22,0.08)', 'rgba(18,32,22,0.05)', 'rgba(255,255,255,0.9)', '#162019', '#5D6C61', '#2D6A4F', '#52B788', '#FFFFFF', '#2D6A4F', '#6B9B64', '#C4873A', '#587A8C'],
        dark:  ['#0D120F', '#151D18', '#1F2A23', 'rgba(235,255,240,0.09)', 'rgba(235,255,240,0.06)', 'rgba(235,255,240,0.08)', '#EEF4EF', '#8FA194', '#52B788', '#80D4AB', '#0B110D', '#52B788', '#8EC07C', '#E0A854', '#7DAEA3']
      },
      starlight: {
        light: ['#F9F6F0', '#FFFEFC', '#EFEAE0', 'rgba(38,30,18,0.08)', 'rgba(38,30,18,0.05)', 'rgba(255,255,255,0.9)', '#221C14', '#74695A', '#B86B1B', '#DF9A42', '#FFFFFF', '#B86B1B', '#CF9732', '#4F7A63', '#7A6F62'],
        dark:  ['#14110D', '#1F1B15', '#2A241C', 'rgba(255,248,235,0.09)', 'rgba(255,248,235,0.06)', 'rgba(255,248,235,0.08)', '#F6F0E6', '#A69A8A', '#E59A42', '#F0BE73', '#14110D', '#E59A42', '#E4BE63', '#69A886', '#9F9182']
      },
      obsidian: {
        light: ['#F5F5F5', '#FFFFFF', '#E9E9EB', 'rgba(0,0,0,0.08)', 'rgba(0,0,0,0.05)', 'rgba(255,255,255,0.9)', '#141416', '#6C6C70', '#1D1D1F', '#515154', '#FFFFFF', '#1D1D1F', '#58585C', '#86868B', '#AEAEB2'],
        dark:  ['#09090A', '#151517', '#212124', 'rgba(255,255,255,0.09)', 'rgba(255,255,255,0.06)', 'rgba(255,255,255,0.09)', '#F5F5F7', '#8E8E93', '#F5F5F7', '#AEAEB2', '#09090A', '#F5F5F7', '#AEAEB2', '#7C7C82', '#545458']
      }
    };

    var LEGACY_MAP = {
      tomato: 'titanium',
      matcha: 'pine',
      amber: 'starlight',
      sea: 'classic',
      mono: 'obsidian'
    };

    var PRESETS = [
      { id: 'system',    n: '跟随系统',   d: '原生自适应', bg: '#F5F5F7', sf: '#FFFFFF', ac: '#0071E3' },
      { id: 'classic',   n: '银白铝金',   d: 'Apple 经典', bg: '#F5F5F7', sf: '#FFFFFF', ac: '#0071E3' },
      { id: 'titanium',  n: '原色钛金',   d: '暖石匠心',   bg: '#F4F2EE', sf: '#FFFFFF', ac: '#C94A32' },
      { id: 'pine',      n: '山林松青',   d: '沉静森系',   bg: '#F2F5F2', sf: '#FCFDFC', ac: '#2D6A4F' },
      { id: 'starlight', n: '星光暖金',   d: '温润书卷',   bg: '#F9F6F0', sf: '#FFFEFC', ac: '#B86B1B' },
      { id: 'obsidian',  n: '深空黑曜',   d: '纯净单色',   bg: '#151517', sf: '#212124', ac: '#F5F5F7' }
    ];

    var SWATCHES = ['#0071E3', '#2997FF', '#C94A32', '#D97706', '#2D6A4F', '#1F6F8B', '#B84A62', '#1D1D1F'];

    function $(id) { return document.getElementById(id); }
    function qa(sel) { return document.querySelectorAll(sel); }
    function esc(s) {
      return String(s).replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
      });
    }
    function storeGet(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
    function storeSet(k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} }

    function dateKey(off) {
      var d = new Date();
      d.setDate(d.getDate() + (off || 0));
      return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }
    function shortDate(iso) { var a = iso.split('-'); return Number(a[1]) + '月' + Number(a[2]) + '日'; }
    function wdLabel(iso) { var a = iso.split('-').map(Number); return '日一二三四五六'[new Date(a[0], a[1] - 1, a[2]).getDay()]; }

    function seed() {
      var pat = [
        [-20, 3, 'dev'], [-18, 4, 'study'], [-16, 2, 'read'], [-14, 5, 'dev'],
        [-13, 3, 'study'], [-11, 4, 'dev'], [-9, 2, 'life'], [-8, 4, 'dev'],
        [-6, 5, 'dev'], [-5, 3, 'study'], [-4, 6, 'dev'], [-3, 4, 'read'],
        [-2, 5, 'dev'], [-1, 4, 'study'], [0, 3, 'dev']
      ];
      var titles = {
        dev: '重构移动端交互与视觉细节',
        study: '精读系统架构设计章节',
        read: '整理每周技术洞察与笔记',
        life: '梳理本周关键目标与日程'
      };
      var se = [], id = 1;
      pat.forEach(function (r) {
        var d = dateKey(r[0]);
        for (var i = 0; i < r[1]; i++) {
          var g = (i === r[1] - 1 && r[0] === 0) ? 'read' : r[2];
          se.push({
            id: 's' + (id++),
            date: d,
            time: String(9 + i * 2).padStart(2, '0') + ':' + (i % 2 ? '50' : '25'),
            m: 25,
            tag: g,
            t: titles[g]
          });
        }
      });
      return {
        th: 'system',
        ap: 'auto',
        ca: null,
        dl: 'ticks',
        cfg: { f: 25, s: 5, l: 15, i: 4, g: 6, ch: true, au: false, wl: true, am: 'off', v: 40 },
        aid: 't1',
        td: [
          { id: 't1', t: '打磨番茄钟与统计看板视觉体验', tag: 'dev', e: 3, p: 2, d: false },
          { id: 't2', t: '整理本周核心技术阅读笔记', tag: 'read', e: 2, p: 1, d: false },
          { id: 't3', t: '深入学习并发模型与设计模式', tag: 'study', e: 2, p: 0, d: false },
          { id: 't4', t: '核对本周待办与重点日程', tag: 'life', e: 1, p: 1, d: true }
        ],
        se: se
      };
    }

    function normalizeState(p) {
      var base = seed();
      if (!p || typeof p !== 'object') return base;
      var th = p.th || p.theme || 'system';
      if (LEGACY_MAP[th]) th = LEGACY_MAP[th];
      if (th !== 'system' && !PALETTES[th]) th = 'system';
      var td = Array.isArray(p.td) ? p.td : (Array.isArray(p.todos) ? p.todos.map(function (x) {
        return { id: x.id || ('t' + Math.random()), t: x.title || x.t || '未命名任务', tag: x.tag || 'dev', e: Number(x.est || x.e) || 2, p: Number(x.donePomos || x.p) || 0, d: !!(x.completed || x.d) };
      }) : base.td);
      var se = Array.isArray(p.se) ? p.se : (Array.isArray(p.sessions) ? p.sessions.map(function (x) {
        return { id: x.id || ('s' + Math.random()), date: x.date || dateKey(0), time: x.time || '09:00', m: Number(x.minutes || x.m) || 25, tag: x.tag || 'dev', t: x.taskTitle || x.t || '专注' };
      }) : base.se);
      return {
        th: th,
        ap: p.ap || p.appearance || 'auto',
        ca: p.ca !== undefined ? p.ca : (p.customAccent || null),
        dl: p.dl || p.dialStyle || 'ticks',
        cfg: Object.assign({}, base.cfg, p.cfg || {}),
        aid: p.aid !== undefined ? p.aid : (p.activeTaskId || base.aid),
        td: td,
        se: se
      };
    }

    function load() {
      var raw = storeGet(STORAGE_KEY);
      if (!raw) return seed();
      try { return normalizeState(JSON.parse(raw)); } catch (e) { return seed(); }
    }

    var S = load();
    function save() { storeSet(STORAGE_KEY, JSON.stringify(S)); }

    var U = {
      mt: 'timer',
      dt: 'todos',
      fl: 'all',
      tg: 'dev',
      es: 2,
      un: 'mins',
      sd: dateKey(0),
      md: 'focus',
      cy: 1,
      run: false,
      tot: S.cfg.f * 60,
      rem: S.cfg.f * 60,
      totMs: S.cfg.f * 60 * 1000,
      remMs: S.cfg.f * 60 * 1000,
      endAt: null,
      h: null,
      raf: null,
      dm: false,
      wipeArmed: false
    };

    // Screen Wake Lock Manager (keeps iPad awake on desk stand during active timer)
    var Wake = {
      sentinel: null,
      acquire: function () {
        if (!S.cfg.wl || !U.run) return;
        if (!navigator.wakeLock || !navigator.wakeLock.request) return;
        if (this.sentinel) return;
        var self = this;
        navigator.wakeLock.request('screen').then(function (lock) {
          self.sentinel = lock;
          lock.addEventListener('release', function () { self.sentinel = null; });
        }).catch(function () {});
      },
      release: function () {
        if (this.sentinel) {
          try { this.sentinel.release(); } catch (e) {}
          this.sentinel = null;
        }
      }
    };

    // Offline Web Audio Synthesizer
    var AudioEngine = {
      c: null, n: null, g: null, tk: null,
      ctx: function () {
        if (!this.c) {
          var X = window.AudioContext || window.webkitAudioContext;
          if (X) this.c = new X();
        }
        if (this.c && this.c.state === 'suspended') {
          try { this.c.resume(); } catch (e) {}
        }
        return this.c;
      },
      chime: function () {
        if (!S.cfg.ch) return;
        var c = this.ctx(); if (!c) return;
        var t = c.currentTime, v = Math.max(0.05, (S.cfg.v / 100) * 0.22);
        [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) {
          var o = c.createOscillator(), g = c.createGain();
          o.type = 'sine';
          o.frequency.setValueAtTime(f, t + i * 0.11);
          g.gain.setValueAtTime(0.0001, t + i * 0.11);
          g.gain.exponentialRampToValueAtTime(v * (i === 3 ? 0.65 : 1), t + i * 0.11 + 0.03);
          g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.11 + 0.95);
          o.connect(g); g.connect(c.destination);
          o.start(t + i * 0.11); o.stop(t + i * 0.11 + 1.0);
        });
      },
      tick: function () {
        var c = this.ctx(); if (!c) return;
        var t = c.currentTime, o = c.createOscillator(), g = c.createGain();
        o.type = 'triangle';
        o.frequency.setValueAtTime(1180, t);
        o.frequency.exponentialRampToValueAtTime(320, t + 0.022);
        g.gain.setValueAtTime(Math.max(0.001, (S.cfg.v / 100) * 0.07), t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.028);
        o.connect(g); g.connect(c.destination);
        o.start(t); o.stop(t + 0.032);
      },
      stop: function () {
        if (this.n) { try { this.n.stop(); } catch (e) {} this.n.disconnect(); this.n = null; }
        if (this.g) { this.g.disconnect(); this.g = null; }
        if (this.tk) { clearInterval(this.tk); this.tk = null; }
      },
      sync: function () {
        this.stop();
        var m = S.cfg.am;
        if (!U.run || m === 'off') return;
        var c = this.ctx(); if (!c) return;
        if (m === 'tick') {
          var self = this;
          this.tk = setInterval(function () { self.tick(); }, 1000);
          return;
        }
        var sz = c.sampleRate * 2, b = c.createBuffer(1, sz, c.sampleRate), d = b.getChannelData(0), la = 0;
        for (var i = 0; i < sz; i++) {
          var w = Math.random() * 2 - 1;
          if (m === 'brown') { d[i] = (la + 0.02 * w) / 1.02; la = d[i]; d[i] *= 3.2; }
          else { d[i] = (la * 0.65 + w * 0.35) * 0.7; la = d[i]; }
        }
        var src = c.createBufferSource(); src.buffer = b; src.loop = true;
        var fl = c.createBiquadFilter();
        fl.type = m === 'rain' ? 'bandpass' : 'lowpass';
        fl.frequency.value = m === 'rain' ? 1100 : 380;
        if (m === 'rain') fl.Q.value = 0.6;
        var g = c.createGain();
        g.gain.value = (S.cfg.v / 100) * (m === 'rain' ? 0.14 : 0.22);
        src.connect(fl); fl.connect(g); g.connect(c.destination);
        src.start();
        this.n = src; this.g = g;
      },
      vol: function () {
        if (this.g && this.c) {
          this.g.gain.setTargetAtTime((S.cfg.v / 100) * (S.cfg.am === 'rain' ? 0.14 : 0.22), this.c.currentTime, 0.05);
        }
      }
    };

    function contrastText(hex) {
      if (!hex || hex.length !== 7) return '#FFFFFF';
      var lum = (0.299 * parseInt(hex.slice(1, 3), 16) + 0.587 * parseInt(hex.slice(3, 5), 16) + 0.114 * parseInt(hex.slice(5, 7), 16)) / 255;
      return lum > 0.62 ? '#141416' : '#FFFFFF';
    }
    function lightenHex(hex, amount) {
      if (!hex || hex.length !== 7) return '#2997FF';
      var r = Math.min(255, Math.round(parseInt(hex.slice(1, 3), 16) + (255 - parseInt(hex.slice(1, 3), 16)) * amount));
      var g = Math.min(255, Math.round(parseInt(hex.slice(3, 5), 16) + (255 - parseInt(hex.slice(3, 5), 16)) * amount));
      var b = Math.min(255, Math.round(parseInt(hex.slice(5, 7), 16) + (255 - parseInt(hex.slice(5, 7), 16)) * amount));
      return '#' + [r, g, b].map(function (n) { return n.toString(16).padStart(2, '0'); }).join('');
    }
    function isDarkHost() {
      if (document.documentElement.classList.contains('light')) return false;
      if (document.documentElement.classList.contains('dark')) return true;
      try { return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches; } catch (e) { return false; }
    }

    function moveThumb(thumbId, index, count) {
      var el = $(thumbId);
      if (!el) return;
      el.style.width = 'calc((100% - 6px) / ' + count + ')';
      el.style.transform = 'translateX(' + (index * 100) + '%)';
    }

    function syncMetaThemeColor(ap) {
      var meta = $('meta-theme-color');
      if (!meta) return;
      if (S.th === 'system') {
        meta.setAttribute('content', ap === 'dark' ? '#000000' : '#F5F5F7');
      } else {
        var pal = PALETTES[S.th] || PALETTES.classic;
        meta.setAttribute('content', pal[ap][0]);
      }
    }

    function applyTheme() {
      var app = $('app');
      var ap = S.ap === 'auto' ? (isDarkHost() ? 'dark' : 'light') : S.ap;
      app.setAttribute('data-t', S.th);
      app.setAttribute('data-a', ap);

      if (S.th === 'system') {
        VAR_KEYS.forEach(function (k) { app.style.removeProperty(k); });
      } else {
        var pal = PALETTES[S.th] || PALETTES.classic;
        pal[ap].forEach(function (v, i) { app.style.setProperty(VAR_KEYS[i], v); });
      }

      if (S.ca) {
        app.style.setProperty('--ac', S.ca);
        app.style.setProperty('--ac2', lightenHex(S.ca, 0.28));
        app.style.setProperty('--af', contrastText(S.ca));
      }

      syncMetaThemeColor(ap);
      renderTicks();
      renderThemeModal();
      renderStats();
    }

    var toastT = null;
    function toast(msg) {
      var el = $('toast');
      el.textContent = msg;
      el.classList.remove('opacity-0', 'translate-y-2');
      el.classList.add('opacity-100', 'translate-y-0');
      clearTimeout(toastT);
      toastT = setTimeout(function () {
        el.classList.add('opacity-0', 'translate-y-2');
        el.classList.remove('opacity-100', 'translate-y-0');
      }, 2200);
    }

    // Cached Dial DOM references (zero DOM queries inside 60/120fps rAF loop)
    var D = {
      stage: $('dial-stage'),
      ring: $('ring'),
      ringGlow: $('ring-glow'),
      head: $('ring-head'),
      sweep: $('sweep-group'),
      haloOrbit: $('dial-halo-orbit'),
      ripple: $('dial-ripple'),
      ticksG: $('ticks'),
      tval: $('tval'),
      colon: $('d-colon'),
      adj: $('adj'),
      runMeta: $('run-meta'),
      eta: $('eta-txt')
    };

    // Precision 60-Tick Watch Bezel (built once, updated incrementally with optical light-wave)
    var TickBezel = {
      els: [],
      lastOp: [],
      lastCol: [],
      built: false,
      ensure: function () {
        if (this.built) return;
        var ns = 'http://www.w3.org/2000/svg';
        var frag = document.createDocumentFragment();
        for (var i = 0; i < 60; i++) {
          var major = i % 5 === 0;
          var a = (i * 6 * Math.PI) / 180;
          var r1 = major ? 120.5 : 124.5;
          var r2 = major ? 131 : 130.5;
          var ln = document.createElementNS(ns, 'line');
          ln.setAttribute('x1', (140 + r1 * Math.cos(a)).toFixed(2));
          ln.setAttribute('y1', (140 + r1 * Math.sin(a)).toFixed(2));
          ln.setAttribute('x2', (140 + r2 * Math.cos(a)).toFixed(2));
          ln.setAttribute('y2', (140 + r2 * Math.sin(a)).toFixed(2));
          ln.setAttribute('stroke', 'currentColor');
          ln.setAttribute('stroke-width', major ? '1.85' : '1.15');
          ln.setAttribute('stroke-linecap', 'round');
          ln.setAttribute('opacity', major ? '0.24' : '0.11');
          frag.appendChild(ln);
          this.els.push(ln);
          this.lastOp.push(-1);
          this.lastCol.push('');
        }
        D.ticksG.innerHTML = '';
        D.ticksG.appendChild(frag);
        this.built = true;
      },
      syncVisibility: function () {
        this.ensure();
        D.ticksG.style.display = S.dl === 'minimal' ? 'none' : '';
      },
      update: function (ratio, sweepDeg, isRunning, hasElapsed) {
        if (S.dl === 'minimal') return;
        this.ensure();
        var progIdx = ratio * 60;
        var sweepIdx = (((sweepDeg % 360) + 360) % 360) / 6;
        var waveScale = isRunning ? 1 : (hasElapsed ? 0.34 : 0);

        for (var i = 0; i < 60; i++) {
          var major = i % 5 === 0;
          var prog = ratio > 0 ? Math.max(0, Math.min(1, progIdx - i)) : 0;
          var wave = 0;
          if (waveScale > 0) {
            var behind = (sweepIdx - i + 60) % 60;
            var ahead = 60 - behind;
            if (behind < 9.5) {
              var t = 1 - behind / 9.5;
              wave = t * t * Math.sqrt(t);
            } else if (ahead < 1.6) {
              var t2 = 1 - ahead / 1.6;
              wave = t2 * t2 * 0.52;
            }
            wave *= waveScale;
          }

          var base = major ? 0.24 : 0.11;
          var progTarget = major ? 0.70 : 0.44;
          var waveTarget = major ? 0.98 : 0.86;
          var op = base + (progTarget - base) * prog;
          if (wave > 0) op = op + (waveTarget - op) * wave;

          var col = wave > 0.36 ? 'var(--ac2)' : ((wave > 0.08 || prog > 0.25) ? 'var(--ac)' : 'currentColor');
          var opKey = Math.round(op * 100);
          var el = this.els[i];
          if (this.lastOp[i] !== opKey) {
            this.lastOp[i] = opKey;
            el.setAttribute('opacity', (opKey / 100).toFixed(2));
          }
          if (this.lastCol[i] !== col) {
            this.lastCol[i] = col;
            el.setAttribute('stroke', col);
          }
        }
      }
    };

    // SwiftUI .numericText-Inspired Rolling Digit Cylinders
    var DigitClock = {
      slots: {},
      vals: {},
      init: function () {
        var self = this;
        ['m0', 'm1', 'm2', 's1', 's2'].forEach(function (k) {
          var el = D.tval.querySelector('[data-slot="' + k + '"]');
          self.slots[k] = el;
          self.vals[k] = el ? el.textContent.trim() : '';
        });
      },
      setSlot: function (key, ch, dir) {
        var slot = this.slots[key];
        if (!slot) return;
        var prevVal = this.vals[key];
        if (prevVal === ch && slot.querySelector('.digit-cur')) return;
        this.vals[key] = ch;

        if (!dir || prevVal === '') {
          slot.innerHTML = '<span class="digit-cur">' + ch + '</span>';
          return;
        }

        // Remove any lingering outgoing digit before starting the new glide
        var oldPrevs = slot.querySelectorAll('.digit-prev');
        for (var i = 0; i < oldPrevs.length; i++) oldPrevs[i].remove();

        var cur = slot.querySelector('.digit-cur');
        if (cur) {
          cur.className = 'digit-prev ' + (dir < 0 ? 'digit-out-down' : 'digit-out-up');
          var doomed = cur;
          var cleaned = false;
          var cleanup = function () {
            if (cleaned) return;
            cleaned = true;
            if (doomed.parentNode) doomed.parentNode.removeChild(doomed);
          };
          doomed.addEventListener('animationend', cleanup, { once: true });
          setTimeout(cleanup, 380);
        }

        var next = document.createElement('span');
        next.className = 'digit-cur ' + (dir < 0 ? 'digit-in-down' : 'digit-in-up');
        next.textContent = ch;
        slot.appendChild(next);
      },
      set: function (totalSec, dir) {
        var mins = Math.floor(totalSec / 60);
        var secs = totalSec % 60;
        var mStr = String(mins).padStart(2, '0');
        var sStr = String(secs).padStart(2, '0');
        var tStr = mStr + ':' + sStr;

        var hasHundreds = mins >= 100;
        D.tval.setAttribute('aria-label', tStr);
        D.tval.classList.toggle('is-compact', hasHundreds);
        if (this.slots.m0) {
          this.slots.m0.classList.toggle('hidden', !hasHundreds);
          this.slots.m0.style.display = hasHundreds ? '' : 'none';
        }

        this.setSlot('m0', hasHundreds ? mStr[0] : '0', hasHundreds ? dir : 0);
        this.setSlot('m1', hasHundreds ? mStr[1] : mStr[0], dir);
        this.setSlot('m2', hasHundreds ? mStr[2] : mStr[1], dir);
        this.setSlot('s1', sStr[0], dir);
        this.setSlot('s2', sStr[1], dir);
        return tStr;
      }
    };
    DigitClock.init();

    function renderTicks() {
      TickBezel.syncVisibility();
      renderDialFrame();
    }

    function modeMins(m) { return m === 'focus' ? S.cfg.f : (m === 'short' ? S.cfg.s : S.cfg.l); }

    function formatEta(remMs) {
      if (U.dm) return '10 秒快速体验中';
      var end = new Date(Date.now() + Math.max(0, remMs));
      var hh = String(end.getHours()).padStart(2, '0');
      var mm = String(end.getMinutes()).padStart(2, '0');
      return '预计 ' + hh + ':' + mm + ' 结束';
    }

    function triggerCompletionRipple() {
      if (!D.ripple) return;
      D.ripple.classList.remove('is-burst');
      void D.ripple.offsetWidth;
      D.ripple.classList.add('is-burst');
    }

    function renderDialFrame() {
      var ratio = U.totMs > 0 ? Math.max(0, Math.min(1, (U.totMs - U.remMs) / U.totMs)) : 0;
      var elapsedSec = Math.max(0, (U.totMs - U.remMs) / 1000);
      var sweepDeg = ((elapsedSec % 60) / 60) * 360;
      var hasElapsed = elapsedSec > 0.04;

      var dashStr = DIAL_CIRC.toFixed(2);
      var offStr = (DIAL_CIRC * (1 - ratio)).toFixed(3);
      D.ring.style.strokeDasharray = dashStr;
      D.ring.style.strokeDashoffset = offStr;
      D.ringGlow.style.strokeDasharray = dashStr;
      D.ringGlow.style.strokeDashoffset = offStr;
      D.ringGlow.style.opacity = ratio > 0.0015 ? '' : '0';

      var headOp = (ratio <= 0.0004 || ratio >= 0.9996) ? 0 : Math.min(1, ratio * 240);
      D.head.style.opacity = headOp.toFixed(3);
      D.head.style.transform = 'rotate(' + (ratio * 360).toFixed(3) + 'deg)';

      var sweepOp = U.run ? 1 : (hasElapsed ? 0.36 : 0);
      D.sweep.style.opacity = String(sweepOp);
      D.sweep.style.transform = 'rotate(' + sweepDeg.toFixed(3) + 'deg)';

      D.haloOrbit.style.transform = 'rotate(' + sweepDeg.toFixed(2) + 'deg)';

      if (U.run) {
        var frac = (U.remMs % 1000) / 1000;
        var cop = 0.44 + 0.56 * (0.5 + 0.5 * Math.cos(frac * Math.PI * 2));
        D.colon.style.opacity = cop.toFixed(3);
      } else {
        D.colon.style.opacity = '1';
      }

      TickBezel.update(ratio, sweepDeg, U.run, hasElapsed);
    }

    function renderSecondChange(dir) {
      var tStr = DigitClock.set(U.rem, dir);
      if (U.run) {
        document.title = tStr + ' · ' + (U.md === 'focus' ? '专注中' : '休息中');
        D.eta.textContent = formatEta(U.remMs);
      }
    }

    function stopT() {
      if (U.run && U.endAt) {
        U.remMs = Math.max(0, U.endAt - Date.now());
        U.rem = Math.ceil(U.remMs / 1000);
      }
      U.run = false;
      U.endAt = null;
      if (U.h) { clearInterval(U.h); U.h = null; }
      if (U.raf) { cancelAnimationFrame(U.raf); U.raf = null; }
      AudioEngine.stop();
      Wake.release();
      document.title = '番茄专注 · Focus Studio';
    }

    function setMode(m) {
      var prevRem = U.rem;
      stopT();
      U.md = m; U.dm = false;
      U.tot = modeMins(m) * 60; U.rem = U.tot;
      U.totMs = U.tot * 1000; U.remMs = U.totMs;
      renderTimer(U.rem === prevRem ? 0 : (U.rem > prevRem ? 1 : -1));
    }

    function tickClock() {
      if (!U.run || !U.endAt) return;
      U.remMs = Math.max(0, U.endAt - Date.now());
      if (U.remMs <= 0) {
        U.rem = 0;
        finishPhase(true);
        return;
      }
      var nextRem = Math.ceil(U.remMs / 1000);
      if (nextRem !== U.rem) {
        var dir = nextRem < U.rem ? -1 : 1;
        U.rem = nextRem;
        renderSecondChange(dir);
      }
      renderDialFrame();
    }

    function rafLoop() {
      if (!U.run || !U.endAt) { U.raf = null; return; }
      tickClock();
      if (U.run) U.raf = requestAnimationFrame(rafLoop);
    }

    function runShortcut(seconds) {
      var name = String(S.cfg.scn || '').trim() || '番茄专注提醒';
      var sec = Math.max(1, Math.round(seconds));
      var url = 'shortcuts://run-shortcut?name=' + encodeURIComponent(name) + '&input=text&text=' + sec;
      try {
        var a = document.createElement('a');
        a.href = url;
        a.style.display = 'none';
        document.body.appendChild(a);
        a.click();
        a.remove();
        toast('已唤起快捷指令「' + name + '」（' + sec + ' 秒）');
      } catch (e) {
        toast('无法唤起快捷指令，请确认已在 iPad 安装');
      }
    }

    function startT(fromUser) {
      if (U.run) return;
      AudioEngine.ctx();
      U.run = true;
      U.endAt = Date.now() + U.remMs;
      AudioEngine.sync();
      Wake.acquire();
      renderTimer(0);
      U.h = setInterval(tickClock, 1000);
      U.raf = requestAnimationFrame(rafLoop);
      if (fromUser && S.cfg.sc && S.cfg.sca) {
        setTimeout(function () { if (U.run) runShortcut(U.remMs / 1000); }, 120);
      }
    }

    function finishPhase(natural) {
      stopT();
      triggerCompletionRipple();
      AudioEngine.chime();
      if (U.md === 'focus') {
        var tk = S.td.find(function (x) { return x.id === S.aid; });
        var mn = U.dm ? S.cfg.f : Math.max(1, Math.round(U.tot / 60));
        var nw = new Date();
        S.se.push({
          id: 's' + Date.now(),
          date: dateKey(0),
          time: String(nw.getHours()).padStart(2, '0') + ':' + String(nw.getMinutes()).padStart(2, '0'),
          m: mn,
          tag: tk ? tk.tag : 'dev',
          t: tk ? tk.t : '自由专注'
        });
        if (tk) tk.p = (tk.p || 0) + 1;
        save();
        var toLong = U.cy >= S.cfg.i;
        toast(toLong ? ('完成第 ' + U.cy + ' 轮，进入长休片刻') : ('完成 1 个番茄（+' + mn + ' 分钟）'));
        if (toLong) { U.cy = 1; setMode('long'); }
        else { U.cy += 1; setMode('short'); }
        renderAll();
        if (natural && S.cfg.au) startT(false);
      } else {
        toast('休息结束，继续下一轮专注');
        setMode('focus');
        renderAll();
        if (natural && S.cfg.au) startT(false);
      }
    }

    function updateHeadline() {
      var el = $('hero-headline');
      if (!el) return;
      if (U.run && U.md === 'focus') { el.textContent = '全神贯注，屏蔽干扰。'; return; }
      if (U.run && U.md !== 'focus') { el.textContent = '片刻小憩，蓄满下一程能量。'; return; }
      var hr = new Date().getHours();
      if (hr < 12) el.textContent = '早安，开启今日的深度专注。';
      else if (hr < 18) el.textContent = '保持节奏，专注当下。';
      else el.textContent = '静谧夜晚，沉淀今日成果。';
    }

    function renderTimer(digitDir) {
      var tStr = DigitClock.set(U.rem, digitDir || 0);
      if (U.run) {
        document.title = tStr + ' · ' + (U.md === 'focus' ? '专注中' : '休息中');
        D.eta.textContent = formatEta(U.remMs);
      }

      D.stage.classList.toggle('is-running', U.run);
      TickBezel.syncVisibility();
      renderDialFrame();

      var lbl = {
        focus: U.run ? '专注进行中' : '准备专注',
        short: U.run ? '短休放松中' : '准备短休',
        long: U.run ? '长休充电中' : '准备长休'
      };
      $('plbl').textContent = U.dm ? '10 秒快速体验' : lbl[U.md];
      $('ldot').classList.toggle('hidden', !U.run);
      $('ldot').classList.toggle('live-dot', U.run);

      $('ip').classList.toggle('hidden', U.run);
      $('iu').classList.toggle('hidden', !U.run);
      $('tbtn').textContent = U.run ? '暂停' : (U.remMs < U.totMs - 50 ? '继续' : (U.md === 'focus' ? '开始专注' : '开始休息'));

      D.adj.classList.toggle('is-hidden', U.run);
      D.runMeta.classList.toggle('is-hidden', !U.run);
      var scWrap = $('sc-sync-wrap');
      if (scWrap) scWrap.classList.toggle('hidden', !(S.cfg.sc && U.run));

      var mIdx = ['focus', 'short', 'long'].indexOf(U.md);
      moveThumb('mode-thumb', Math.max(0, mIdx), 3);
      qa('.mdb').forEach(function (b) {
        var on = b.dataset.md === U.md;
        b.style.color = on ? 'var(--fg)' : 'var(--mu)';
        b.setAttribute('aria-selected', String(on));
      });

      var dots = '';
      for (var i = 1; i <= S.cfg.i; i++) {
        var cur = i === U.cy, fill = i < U.cy || (cur && U.md === 'focus' && U.run);
        dots += '<span class="h-1.5 rounded-full transition-all duration-300" style="width:' + (cur ? '18px' : '6px') + ';background:' + ((fill || cur) ? 'var(--ac)' : 'var(--rk)') + ';opacity:' + (cur && !U.run ? '0.6' : '1') + ';"></span>';
      }
      $('cdots').innerHTML = dots;
      $('ctxt').textContent = '第 ' + U.cy + ' / ' + S.cfg.i + ' 轮';

      var sn = { off: '静音', rain: '细雨', brown: '暖棕噪', tick: '轻滴答' };
      $('snd-l').textContent = sn[S.cfg.am] || '静音';
      var activeSnd = S.cfg.am !== 'off';
      $('b-snd').style.color = activeSnd ? 'var(--ac)' : 'var(--fg)';
      $('snd-wave2').style.opacity = activeSnd ? '1' : '0.35';
      updateHeadline();
    }

    function renderActiveTask() {
      var w = $('atask');
      var t = S.td.find(function (x) { return x.id === S.aid && !x.d; });
      if (!t) {
        w.innerHTML = '<div class="text-xs py-1 mu">未绑定具体任务 · 自由专注中</div><span class="text-xs px-2.5 py-1 rounded-full apple-subsurface mu">自由</span>';
        return;
      }
      var g = TAGS.find(function (x) { return x.id === t.tag; }) || TAGS[0];
      w.innerHTML = '<div class="min-w-0 flex-1">'
        + '<div class="text-sm font-semibold truncate">' + esc(t.t) + '</div>'
        + '<div class="flex items-center gap-2.5 mt-1.5 text-xs mu">'
        + '<span class="inline-flex items-center gap-1.5"><span class="w-2 h-2 rounded-full" style="background:var(' + g.c + ')"></span>' + g.label + '</span>'
        + '<span class="tabular-nums">已完成 ' + (t.p || 0) + ' / ' + t.e + ' 番茄</span>'
        + '</div></div>'
        + '<button id="b-dc" type="button" class="h-8 px-3 rounded-full btn-pill text-xs font-medium shrink-0">完成</button>';
      if ($('b-dc')) $('b-dc').addEventListener('click', function () { toggleTodo(t.id); });
    }

    function toggleTodo(id) {
      var t = S.td.find(function (x) { return x.id === id; });
      if (!t) return;
      t.d = !t.d;
      if (t.d && S.aid === id) {
        var nx = S.td.find(function (x) { return !x.d; });
        S.aid = nx ? nx.id : null;
      }
      save();
      renderAll();
    }

    function renderTodos() {
      var openCnt = S.td.filter(function (x) { return !x.d; }).length;
      $('mb').textContent = openCnt;
      $('db').textContent = openCnt;

      $('tpick').innerHTML = TAGS.map(function (g) {
        var on = U.tg === g.id;
        return '<button type="button" data-nt="' + g.id + '" class="px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 transition-all" style="'
          + (on ? 'background:var(--as);color:var(--ac);' : 'background:var(--sf2);color:var(--mu);')
          + '"><span class="w-1.5 h-1.5 rounded-full" style="background:var(' + g.c + ')"></span>' + g.label + '</button>';
      }).join('');
      qa('[data-nt]').forEach(function (b) {
        b.addEventListener('click', function () { U.tg = b.dataset.nt; renderTodos(); });
      });

      qa('.eb').forEach(function (b) {
        var on = Number(b.dataset.e) === U.es;
        b.style.background = on ? 'var(--sf)' : 'transparent';
        b.style.color = on ? 'var(--fg)' : 'var(--mu)';
        b.style.boxShadow = on ? 'var(--shadow-thumb)' : 'none';
      });

      qa('.fb').forEach(function (b) {
        var on = b.dataset.f === U.fl;
        b.style.background = on ? 'var(--fg)' : 'var(--sf2)';
        b.style.color = on ? 'var(--bg)' : 'var(--mu)';
      });

      var list = S.td.filter(function (x) {
        return U.fl === 'active' ? !x.d : (U.fl === 'done' ? x.d : true);
      });

      var el = $('tlist');
      if (!list.length) {
        el.innerHTML = '<div class="apple-card rounded-[24px] p-10 text-center">'
          + '<p class="text-sm font-semibold mb-1">此刻清净无事</p>'
          + '<p class="text-xs mu">在上方写下一个目标，搭配番茄钟稳步推进</p></div>';
        return;
      }

      el.innerHTML = list.map(function (t) {
        var pin = t.id === S.aid && !t.d;
        var g = TAGS.find(function (x) { return x.id === t.tag; }) || TAGS[0];
        var dp = t.p || 0;
        var pct = Math.min(100, Math.round((dp / Math.max(1, t.e)) * 100));
        return '<div class="task-row rounded-[20px] p-4 flex items-center gap-3.5 ' + (pin ? 'is-pinned' : '') + '">'
          + '<button type="button" data-ck="' + t.id + '" aria-label="切换完成" class="w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-all" style="border-color:' + (t.d ? 'var(--ac)' : 'var(--bd)') + ';background:' + (t.d ? 'var(--ac)' : 'transparent') + ';color:var(--af);">'
          + (t.d ? '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>' : '')
          + '</button>'
          + '<div class="min-w-0 flex-1">'
          + '<div class="text-sm font-medium leading-snug break-words ' + (t.d ? 'line-through opacity-50' : '') + '">' + esc(t.t) + '</div>'
          + '<div class="flex flex-wrap items-center gap-x-3 gap-y-1.5 mt-1.5 text-xs mu">'
          + '<span class="inline-flex items-center gap-1.5"><span class="w-1.5 h-1.5 rounded-full" style="background:var(' + g.c + ')"></span>' + g.label + '</span>'
          + '<span class="inline-flex items-center gap-2 tabular-nums">'
          + '<span class="w-14 h-1.5 rounded-full overflow-hidden inline-block" style="background:var(--rk);"><span class="block h-full rounded-full" style="width:' + pct + '%;background:var(--ac);"></span></span>'
          + '<span>' + dp + '/' + t.e + ' 番茄</span></span>'
          + (pin ? '<span class="px-2 py-0.5 rounded-full text-xs font-medium" style="background:var(--as);color:var(--ac);">专注中</span>' : '')
          + '</div></div>'
          + '<div class="flex items-center gap-1.5 shrink-0">'
          + (!t.d ? '<button type="button" data-pn="' + t.id + '" class="h-8 px-3 rounded-full text-xs font-medium transition-all ' + (pin ? 'btn-primary' : 'btn-pill') + '">' + (pin ? '进行中' : '专注') + '</button>' : '')
          + '<button type="button" data-rm="' + t.id + '" aria-label="删除任务" class="w-8 h-8 rounded-full flex items-center justify-center mu opacity-55 hover:opacity-100 transition-opacity">✕</button>'
          + '</div></div>';
      }).join('');

      el.querySelectorAll('[data-ck]').forEach(function (b) {
        b.addEventListener('click', function () { toggleTodo(b.dataset.ck); });
      });
      el.querySelectorAll('[data-pn]').forEach(function (b) {
        b.addEventListener('click', function () {
          S.aid = b.dataset.pn; save(); renderActiveTask(); renderTodos();
          if (window.innerWidth < 768) setMobileTab('timer');
          toast('已切换当前专注任务');
        });
      });
      el.querySelectorAll('[data-rm]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.dataset.rm;
          S.td = S.td.filter(function (x) { return x.id !== id; });
          if (S.aid === id) {
            var n = S.td.find(function (x) { return !x.d; });
            S.aid = n ? n.id : null;
          }
          save(); renderAll();
        });
      });
    }

    function renderStats() {
      var byD = {}, cat = { dev: 0, study: 0, read: 0, life: 0 };
      S.se.forEach(function (s) {
        if (!byD[s.date]) byD[s.date] = { p: 0, m: 0 };
        byD[s.date].p += 1;
        byD[s.date].m += s.m;
        cat[cat[s.tag] !== undefined ? s.tag : 'dev'] += s.m;
      });

      var td = byD[dateKey(0)] || { p: 0, m: 0 };
      var goal = S.cfg.g;
      var gp = Math.min(100, Math.round((td.p / Math.max(1, goal)) * 100));

      $('h-sum').textContent = '今日 ' + td.p + ' 番茄 · ' + td.m + ' 分钟';
      $('gtxt').textContent = td.p + ' / ' + goal + ' 番茄';
      $('goal-pct').textContent = gp + '%';
      $('goal-ring').style.strokeDasharray = GOAL_CIRC.toFixed(2);
      $('goal-ring').style.strokeDashoffset = (GOAL_CIRC * (1 - gp / 100)).toFixed(2);
      var remP = Math.max(0, goal - td.p);
      $('g-caption').textContent = remP === 0
        ? ('今日目标已达成 · 累计专注 ' + td.m + ' 分钟')
        : ('还差 ' + remP + ' 个番茄达成目标 · 已专注 ' + td.m + ' 分钟');

      var wk = 0, last7 = [];
      for (var i = -6; i <= 0; i++) {
        var d = dateKey(i), e = byD[d] || { p: 0, m: 0 };
        wk += e.m;
        last7.push({ d: d, l: i === 0 ? '今天' : '周' + wdLabel(d), s: shortDate(d), p: e.p, m: e.m });
      }
      var streak = 0;
      for (var k = 0; k < 365; k++) {
        var d2 = dateKey(-k);
        if (byD[d2] && byD[d2].p > 0) streak += 1;
        else if (k > 0) break;
      }
      var tAll = S.td.length, tDone = S.td.filter(function (x) { return x.d; }).length;

      $('kp').textContent = td.p;
      $('kg').textContent = '目标 ' + goal + ' 个 · ' + gp + '%';
      $('km').textContent = td.m + 'm';
      $('kw').textContent = '近7天 ' + (wk / 60).toFixed(1) + 'h';
      $('kr').textContent = (tAll ? Math.round((tDone / tAll) * 100) : 0) + '%';
      $('kc').textContent = tDone + ' / ' + tAll + ' 项';
      $('ks').textContent = streak + '天';
      $('kt').textContent = '累计 ' + S.se.length + ' 番茄';

      moveThumb('unit-thumb', U.un === 'mins' ? 0 : 1, 2);
      $('um').style.color = U.un === 'mins' ? 'var(--fg)' : 'var(--mu)';
      $('up').style.color = U.un === 'pomos' ? 'var(--fg)' : 'var(--mu)';

      var vs = last7.map(function (x) { return U.un === 'mins' ? x.m : x.p; });
      var avg = vs.reduce(function (a, b) { return a + b; }, 0) / 7;
      var mx = Math.max.apply(null, [U.un === 'mins' ? 50 : 2].concat(vs));
      var W = 424, plotW = 352, H = 168, pt = 24, pb = 28, ph = H - pt - pb, sw = plotW / 7, bw = 26;
      var avgY = pt + ph - (avg / mx) * ph;
      var avgLbl = U.un === 'mins' ? ('均 ' + Math.round(avg) + 'm') : ('均 ' + avg.toFixed(1));

      var svg = '<defs>'
        + '<linearGradient id="bg-sel" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" style="stop-color:var(--ac2);"/><stop offset="100%" style="stop-color:var(--ac);"/></linearGradient>'
        + '<linearGradient id="bg-dim" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" style="stop-color:var(--ac);stop-opacity:0.42;"/><stop offset="100%" style="stop-color:var(--ac);stop-opacity:0.18;"/></linearGradient>'
        + '</defs>'
        + '<line x1="6" y1="' + (pt + ph) + '" x2="' + (plotW - 4) + '" y2="' + (pt + ph) + '" stroke="currentColor" opacity="0.1"/>';

      if (avg > 0) {
        svg += '<line x1="6" y1="' + avgY.toFixed(1) + '" x2="' + (plotW + 4) + '" y2="' + avgY.toFixed(1) + '" stroke="var(--ac)" opacity="0.42" stroke-dasharray="4 4" stroke-width="1.2"/>'
          + '<text x="' + (plotW + 10) + '" y="' + (avgY + 4).toFixed(1) + '" text-anchor="start" font-size="12" font-weight="500" fill="var(--ac)" opacity="0.9">' + avgLbl + '</text>';
      }

      last7.forEach(function (x, ix) {
        var v = U.un === 'mins' ? x.m : x.p;
        var h = Math.max(v > 0 ? 8 : 3, (v / mx) * ph);
        var cx = ix * sw + sw / 2, rx = cx - bw / 2, ry = pt + ph - h, sel = x.d === U.sd;
        svg += '<g class="cursor-pointer" data-bd="' + x.d + '">'
          + '<rect x="' + rx.toFixed(1) + '" y="' + ry.toFixed(1) + '" width="' + bw + '" height="' + h.toFixed(1) + '" rx="8" fill="' + (v === 0 ? 'var(--rk)' : (sel ? 'url(#bg-sel)' : 'url(#bg-dim)')) + '"/>'
          + (v > 0 ? '<text x="' + cx.toFixed(1) + '" y="' + (ry - 7).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="' + (sel ? 600 : 500) + '" fill="currentColor" opacity="' + (sel ? 1 : 0.58) + '">' + v + '</text>' : '')
          + '<text x="' + cx.toFixed(1) + '" y="' + (H - 7) + '" text-anchor="middle" font-size="12" font-weight="' + (sel ? 600 : 400) + '" fill="currentColor" opacity="' + (sel ? 1 : 0.55) + '">' + x.l + '</text>'
          + '<rect x="' + (ix * sw + 2) + '" y="0" width="' + (sw - 4) + '" height="' + H + '" fill="transparent"/></g>';
      });

      var wc = $('wchart');
      wc.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="w-full h-[168px] select-none" role="img" aria-label="近7天专注趋势柱状图">' + svg + '</svg>';
      var sdy = last7.find(function (x) { return x.d === U.sd; }) || last7[6];
      $('bdet').textContent = sdy.s + '（' + sdy.l + '）· ' + sdy.m + ' 分钟 · ' + sdy.p + ' 番茄';
      wc.querySelectorAll('[data-bd]').forEach(function (g) {
        g.addEventListener('click', function () { U.sd = g.dataset.bd; renderStats(); });
      });

      var totM = cat.dev + cat.study + cat.read + cat.life;
      $('cat-total').textContent = totM + ' 分钟';
      if (!totM) {
        $('cbar').innerHTML = '';
        $('cleg').innerHTML = '<p class="mu">完成第一个番茄后即可查看分类占比</p>';
      } else {
        $('cbar').innerHTML = TAGS.filter(function (g) { return cat[g.id] > 0; }).map(function (g) {
          return '<div class="h-full first:rounded-l-full last:rounded-r-full" style="width:' + ((cat[g.id] / totM) * 100).toFixed(1) + '%;background:var(' + g.c + ');"></div>';
        }).join('');
        $('cleg').innerHTML = TAGS.map(function (g) {
          var m = cat[g.id] || 0, pct = Math.round((m / totM) * 100);
          return '<div class="flex items-center justify-between gap-2">'
            + '<span class="flex items-center gap-2"><span class="w-2.5 h-2.5 rounded-full" style="background:var(' + g.c + ')"></span><span class="font-medium">' + g.label + '</span></span>'
            + '<span class="tabular-nums mu">' + m + 'm · ' + pct + '%</span></div>';
        }).join('');
      }

      var hm = '';
      for (var j = -27; j <= 0; j++) {
        var dj = dateKey(j), ej = byD[dj] || { p: 0, m: 0 };
        var bg = ej.p >= 5 ? 'var(--ac)' : (ej.p >= 3 ? 'color-mix(in srgb,var(--ac) 64%,transparent)' : (ej.p >= 1 ? 'color-mix(in srgb,var(--ac) 32%,transparent)' : 'var(--rk)'));
        hm += '<button type="button" data-hm="' + dj + '" data-hp="' + ej.p + '" data-hm2="' + ej.m + '" class="hm-cell aspect-square rounded-[7px]" style="background:' + bg + ';' + (j === 0 ? 'outline:2px solid var(--fg);outline-offset:1.5px;' : '') + '"></button>';
      }
      var hg = $('hgrid');
      hg.innerHTML = hm;
      hg.querySelectorAll('[data-hm]').forEach(function (b) {
        b.addEventListener('click', function () {
          $('hdet').textContent = shortDate(b.dataset.hm) + ' · ' + b.dataset.hp + ' 番茄 (' + b.dataset.hm2 + 'm)';
        });
      });

      var rec = S.se.slice().reverse().slice(0, 8);
      $('lcnt').textContent = '近 ' + rec.length + ' 条';
      $('slog').innerHTML = !rec.length
        ? '<p class="mu py-2">暂无专注记录，开启第一轮吧</p>'
        : rec.map(function (s) {
          var g = TAGS.find(function (x) { return x.id === s.tag; }) || TAGS[0];
          return '<div class="flex items-center justify-between gap-3 py-2.5 border-b last:border-b-0" style="border-color:var(--bd2);">'
            + '<div class="flex items-center gap-2.5 min-w-0">'
            + '<span class="w-2 h-2 rounded-full shrink-0" style="background:var(' + g.c + ')"></span>'
            + '<span class="truncate font-medium">' + esc(s.t) + '</span></div>'
            + '<div class="flex items-center gap-2 shrink-0 tabular-nums mu">'
            + '<span>' + (s.date === dateKey(0) ? '今天' : shortDate(s.date)) + ' ' + s.time + '</span>'
            + '<span class="px-2 py-0.5 rounded-full apple-subsurface font-medium" style="color:var(--fg);">+' + s.m + 'm</span></div></div>';
        }).join('');
    }

    function setMobileTab(t) { U.mt = t; if (t === 'todos' || t === 'stats') U.dt = t; renderLayout(); }
    function setDesktopTab(t) { U.dt = t; if (U.mt !== 'timer') U.mt = t; renderLayout(); }

    function renderLayout() {
      var desk = window.innerWidth >= 768;
      $('p-timer').classList.toggle('hidden', !desk && U.mt !== 'timer');
      $('p-right').classList.toggle('hidden', !desk && U.mt === 'timer');
      $('v-todos').classList.toggle('hidden', desk ? U.dt !== 'todos' : U.mt !== 'todos');
      $('v-stats').classList.toggle('hidden', desk ? U.dt !== 'stats' : U.mt !== 'stats');

      moveThumb('m-thumb', Math.max(0, ['timer', 'todos', 'stats'].indexOf(U.mt)), 3);
      qa('.mtb').forEach(function (b) { b.style.color = b.dataset.mt === U.mt ? 'var(--fg)' : 'var(--mu)'; });

      moveThumb('d-thumb', U.dt === 'todos' ? 0 : 1, 2);
      qa('.dtb').forEach(function (b) { b.style.color = b.dataset.dt === U.dt ? 'var(--fg)' : 'var(--mu)'; });
    }

    function renderThemeModal() {
      var g = $('tgrid');
      g.innerHTML = PRESETS.map(function (p) {
        var on = S.th === p.id;
        return '<button type="button" data-th="' + p.id + '" class="p-3 rounded-2xl text-left border transition-all" style="background:var(--sf2);border-color:' + (on ? 'var(--ac)' : 'var(--bd2)') + ';' + (on ? 'box-shadow:0 0 0 1px var(--ac);' : '') + '">'
          + '<div class="h-8 rounded-xl mb-2.5 p-1.5 flex items-center justify-between border" style="background:' + p.bg + ';border-color:rgba(128,128,128,0.16);">'
          + '<span class="w-8 h-3.5 rounded-md shadow-sm" style="background:' + p.sf + ';"></span>'
          + '<span class="w-3.5 h-3.5 rounded-full" style="background:' + p.ac + ';"></span></div>'
          + '<div class="flex items-center justify-between"><span class="text-xs font-semibold">' + p.n + '</span>' + (on ? '<span class="text-xs font-semibold" style="color:var(--ac);">✓</span>' : '') + '</div>'
          + '<div class="text-xs mu mt-0.5">' + p.d + '</div></button>';
      }).join('');
      g.querySelectorAll('[data-th]').forEach(function (b) {
        b.addEventListener('click', function () { S.th = b.dataset.th; S.ca = null; save(); applyTheme(); });
      });

      $('abox').classList.toggle('hidden', S.th === 'system');
      moveThumb('ap-thumb', Math.max(0, ['auto', 'light', 'dark'].indexOf(S.ap)), 3);
      qa('.ab').forEach(function (b) { b.style.color = b.dataset.am === S.ap ? 'var(--fg)' : 'var(--mu)'; });

      var sw = $('sw');
      sw.innerHTML = SWATCHES.map(function (hx) {
        var on = S.ca && S.ca.toLowerCase() === hx.toLowerCase();
        return '<button type="button" data-hx="' + hx + '" aria-label="强调色 ' + hx + '" class="w-7 h-7 rounded-full transition-transform active:scale-90" style="background:' + hx + ';box-shadow:inset 0 0 0 1px rgba(255,255,255,0.22);' + (on ? 'outline:2px solid var(--fg);outline-offset:2px;' : '') + '"></button>';
      }).join('');
      sw.querySelectorAll('[data-hx]').forEach(function (b) {
        b.addEventListener('click', function () { S.ca = b.dataset.hx; $('ainp').value = b.dataset.hx; save(); applyTheme(); });
      });

      moveThumb('dl-thumb', S.dl === 'ticks' ? 0 : 1, 2);
      qa('.dlb').forEach(function (b) { b.style.color = b.dataset.dl === S.dl ? 'var(--fg)' : 'var(--mu)'; });
    }

    function renderSettingsModal() {
      $('vf').textContent = S.cfg.f;
      $('vs').textContent = S.cfg.s;
      $('vl').textContent = S.cfg.l;
      $('vi').textContent = S.cfg.i;
      $('vg').textContent = S.cfg.g;
      $('sw-wake').setAttribute('aria-checked', String(!!S.cfg.wl));
      $('sw-chime').setAttribute('aria-checked', String(!!S.cfg.ch));
      $('sw-auto').setAttribute('aria-checked', String(!!S.cfg.au));
      $('sw-sc').setAttribute('aria-checked', String(!!S.cfg.sc));
      $('sw-sc-auto').setAttribute('aria-checked', String(!!S.cfg.sca));
      $('sc-box').classList.toggle('hidden', !S.cfg.sc);
      if (document.activeElement !== $('sc-name')) $('sc-name').value = S.cfg.scn || '番茄专注提醒';
      $('cv').value = S.cfg.v;
      $('cvt').textContent = S.cfg.v + '%';
      qa('.sdb').forEach(function (b) {
        var on = b.dataset.sd === S.cfg.am;
        b.style.background = on ? 'var(--ac)' : 'var(--sf2)';
        b.style.color = on ? 'var(--af)' : 'var(--mu)';
      });
      U.wipeArmed = false;
      $('b-wipe').textContent = '清空示例与历史数据';
      $('b-wipe').style.color = 'var(--mu)';
    }

    function openModal(id) {
      if (id === 'm-thm') renderThemeModal();
      if (id === 'm-set') renderSettingsModal();
      var e = $(id); e.classList.remove('hidden'); e.classList.add('flex');
    }
    function closeModal(id) { var e = $(id); e.classList.add('hidden'); e.classList.remove('flex'); }
    function renderAll() { renderTimer(); renderActiveTask(); renderTodos(); renderStats(); renderLayout(); }

    // Wire Event Listeners
    qa('.mtb').forEach(function (b) { b.addEventListener('click', function () { setMobileTab(b.dataset.mt); }); });
    qa('.dtb').forEach(function (b) { b.addEventListener('click', function () { setDesktopTab(b.dataset.dt); }); });
    qa('.mdb').forEach(function (b) { b.addEventListener('click', function () { setMode(b.dataset.md); }); });

    $('b-tog').addEventListener('click', function () { if (U.run) { stopT(); renderTimer(0); } else startT(true); });
    $('b-rst').addEventListener('click', function () { setMode(U.md); });
    $('b-fin').addEventListener('click', function () { finishPhase(false); });
    $('b-m5').addEventListener('click', function () {
      if (!U.run) {
        U.dm = false;
        U.tot = Math.max(1, Math.round(U.tot / 60) - 5) * 60;
        U.rem = U.tot; U.totMs = U.tot * 1000; U.remMs = U.totMs;
        renderTimer(-1);
      }
    });
    $('b-p5').addEventListener('click', function () {
      if (!U.run) {
        U.dm = false;
        U.tot = Math.min(120, Math.round(U.tot / 60) + 5) * 60;
        U.rem = U.tot; U.totMs = U.tot * 1000; U.remMs = U.totMs;
        renderTimer(1);
      }
    });
    $('b-pick').addEventListener('click', function () {
      if (window.innerWidth < 768) setMobileTab('todos'); else setDesktopTab('todos');
      $('tinp').focus();
    });

    var sndCycle = ['off', 'rain', 'brown', 'tick'];
    var sndNames = { off: '白噪音已关闭', rain: '白噪音：细雨', brown: '白噪音：暖棕噪', tick: '白噪音：轻滴答' };
    $('b-snd').addEventListener('click', function () {
      S.cfg.am = sndCycle[(sndCycle.indexOf(S.cfg.am) + 1) % 4];
      save(); AudioEngine.sync(); renderTimer(0); toast(sndNames[S.cfg.am]);
    });

    $('b-thm').addEventListener('click', function () { openModal('m-thm'); });
    $('b-set').addEventListener('click', function () { openModal('m-set'); });
    qa('[data-cl]').forEach(function (b) { b.addEventListener('click', function () { closeModal(b.dataset.cl); }); });
    ['m-thm', 'm-set'].forEach(function (id) {
      $(id).addEventListener('click', function (e) { if (e.target.id === id) closeModal(id); });
    });

    qa('.ab').forEach(function (b) { b.addEventListener('click', function () { S.ap = b.dataset.am; save(); applyTheme(); }); });
    $('ainp').addEventListener('input', function (e) { S.ca = e.target.value; save(); applyTheme(); });
    $('b-ra').addEventListener('click', function () { S.ca = null; save(); applyTheme(); });
    qa('.dlb').forEach(function (b) { b.addEventListener('click', function () { S.dl = b.dataset.dl; save(); applyTheme(); }); });

    var BOUNDS = { f: [5, 120, true], s: [1, 30, true], l: [5, 60, true], i: [2, 8, false], g: [1, 24, false] };
    qa('[data-step]').forEach(function (b) {
      b.addEventListener('click', function () {
        var parts = b.dataset.step.split(':'), k = parts[0], delta = Number(parts[1]), lim = BOUNDS[k];
        S.cfg[k] = Math.max(lim[0], Math.min(lim[1], S.cfg[k] + delta));
        save();
        if (lim[2] && !U.run) {
          U.tot = modeMins(U.md) * 60; U.rem = U.tot;
          U.totMs = U.tot * 1000; U.remMs = U.totMs;
        }
        renderSettingsModal();
        renderAll();
      });
    });

    $('sw-wake').addEventListener('click', function () {
      S.cfg.wl = !S.cfg.wl;
      save();
      if (S.cfg.wl) Wake.acquire(); else Wake.release();
      renderSettingsModal();
      toast(S.cfg.wl ? '已开启计时防息屏常亮' : '已关闭防息屏常亮');
    });
    $('sw-chime').addEventListener('click', function () { S.cfg.ch = !S.cfg.ch; save(); renderSettingsModal(); });
    $('sw-auto').addEventListener('click', function () { S.cfg.au = !S.cfg.au; save(); renderSettingsModal(); });
    $('sw-sc').addEventListener('click', function () {
      S.cfg.sc = !S.cfg.sc;
      save();
      renderSettingsModal();
      renderTimer(0);
      toast(S.cfg.sc ? '已开启快捷指令后台提醒' : '已关闭快捷指令联动');
    });
    $('sw-sc-auto').addEventListener('click', function () {
      S.cfg.sca = !S.cfg.sca;
      save();
      renderSettingsModal();
      toast(S.cfg.sca ? '开始计时时将自动同步提醒' : '已改为手动点击按钮同步');
    });
    $('sc-name').addEventListener('input', function (e) {
      S.cfg.scn = e.target.value;
      save();
    });
    $('b-sc-test').addEventListener('click', function () { runShortcut(60); });
    $('b-sc-guide').addEventListener('click', function () {
      var g = $('sc-guide');
      var hidden = g.classList.toggle('hidden');
      $('b-sc-guide').textContent = hidden ? '查看搭建步骤' : '收起搭建步骤';
    });
    $('b-sc-sync').addEventListener('click', function () {
      if (U.run) runShortcut(U.remMs / 1000);
    });
    $('cv').addEventListener('input', function (e) {
      S.cfg.v = Number(e.target.value);
      $('cvt').textContent = S.cfg.v + '%';
      save(); AudioEngine.vol();
    });
    qa('.sdb').forEach(function (b) {
      b.addEventListener('click', function () { S.cfg.am = b.dataset.sd; save(); AudioEngine.sync(); renderSettingsModal(); renderTimer(0); });
    });

    $('b-d10').addEventListener('click', function () {
      closeModal('m-set'); stopT(); U.md = 'focus'; U.dm = true;
      U.tot = 10; U.rem = 10; U.totMs = 10000; U.remMs = 10000;
      if (window.innerWidth < 768) setMobileTab('timer');
      startT(false); toast('已启动 10 秒快速体验');
    });

    // JSON Backup Export & Import
    $('b-exp').addEventListener('click', function () {
      try {
        var payload = JSON.stringify({ exportedAt: new Date().toISOString(), app: 'Focus Studio', data: S }, null, 2);
        var blob = new Blob([payload], { type: 'application/json' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'focus-studio-backup-' + dateKey(0) + '.json';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        toast('已导出备份文件');
      } catch (e) {
        toast('导出失败，请重试');
      }
    });

    $('b-imp').addEventListener('click', function () { $('imp-file').click(); });
    $('imp-file').addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var parsed = JSON.parse(String(reader.result || ''));
          var next = normalizeState(parsed && parsed.data ? parsed.data : parsed);
          S = next;
          save();
          stopT();
          U.tot = modeMins(U.md) * 60;
          U.rem = U.tot;
          U.totMs = U.tot * 1000;
          U.remMs = U.totMs;
          applyTheme();
          renderAll();
          closeModal('m-set');
          toast('备份已成功恢复');
        } catch (err) {
          toast('备份文件格式无效');
        }
        e.target.value = '';
      };
      reader.readAsText(file);
    });

    $('b-wipe').addEventListener('click', function () {
      if (!U.wipeArmed) {
        U.wipeArmed = true;
        $('b-wipe').textContent = '再点一次确认清空';
        $('b-wipe').style.color = '#D94336';
        return;
      }
      S.td = []; S.se = []; S.aid = null; save();
      closeModal('m-set'); renderAll(); toast('已清空全部待办与历史记录');
    });

    qa('.eb').forEach(function (b) { b.addEventListener('click', function () { U.es = Number(b.dataset.e); renderTodos(); }); });
    $('tform').addEventListener('submit', function (e) {
      e.preventDefault();
      var inp = $('tinp'), v = inp.value.trim();
      if (!v) return;
      var o = { id: 't' + Date.now(), t: v, tag: U.tg, e: U.es, p: 0, d: false };
      S.td.unshift(o);
      if (!S.aid) S.aid = o.id;
      inp.value = '';
      save(); renderAll(); toast('已添加待办任务');
    });
    qa('.fb').forEach(function (b) { b.addEventListener('click', function () { U.fl = b.dataset.f; renderTodos(); }); });
    $('b-clr').addEventListener('click', function () {
      var prev = S.td.length;
      S.td = S.td.filter(function (x) { return !x.d; });
      if (S.td.length !== prev) { save(); renderAll(); toast('已清除已完成任务'); }
    });
    $('um').addEventListener('click', function () { U.un = 'mins'; renderStats(); });
    $('up').addEventListener('click', function () { U.un = 'pomos'; renderStats(); });

    // Background-safe wall-clock sync & Wake Lock re-acquisition on return to iPad App
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') {
        tickClock();
        if (U.run && !U.raf) U.raf = requestAnimationFrame(rafLoop);
        if (U.run && S.cfg.wl) Wake.acquire();
      }
    });

    window.addEventListener('themechange', applyTheme);
    window.addEventListener('resize', renderLayout);
    try {
      var mq = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');
      if (mq && mq.addEventListener) mq.addEventListener('change', applyTheme);
    } catch (e) {}

    // Register Offline Service Worker
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('./sw.js').catch(function () {});
      });
    }

    var now = new Date();
    $('tdate').textContent = now.getFullYear() + '年' + (now.getMonth() + 1) + '月' + now.getDate() + '日 · 星期' + '日一二三四五六'[now.getDay()];

    applyTheme();
    renderAll();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
