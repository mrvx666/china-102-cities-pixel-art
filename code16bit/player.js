/* China 102 Cities 16-bit Pixel Art Player (Zero-Dependency, UMD / Browser Global) */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.China102Pixel = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : window, function () {
  'use strict';

  function hashSeed(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function drawPixelBird(ctx, x, y, phase, col) {
    const ix = Math.round(x);
    const iy = Math.round(y);
    const flap = Math.sin(phase) > 0;
    ctx.fillStyle = col;
    ctx.fillRect(ix, iy, 2, 1);
    if (flap) {
      ctx.fillRect(ix - 2, iy - 1, 2, 1);
      ctx.fillRect(ix + 2, iy - 1, 2, 1);
    } else {
      ctx.fillRect(ix - 2, iy + 1, 2, 1);
      ctx.fillRect(ix + 2, iy + 1, 2, 1);
    }
  }

  const BUILTIN_EFFECTS = {
    waterfall(ctx, W, H, tSec, seed) {
      for (let f = 0; f < 24; f++) {
        const fx = Math.floor(W * 0.27) + ((seed + f * 17) % Math.max(1, Math.floor(W * 0.46)));
        const fy = Math.floor(H * 0.24) + Math.floor((f * 13 + tSec * (24 + (f % 4) * 6)) % Math.max(1, Math.floor(H * 0.52)));
        ctx.fillStyle = f % 2 === 0 ? 'rgba(255,255,255,0.68)' : 'rgba(210,245,255,0.52)';
        ctx.fillRect(fx, fy, 1, 3 + (f % 3));
      }
      for (let m = 0; m < 10; m++) {
        const mx = Math.floor(W * 0.25) + ((m * 11 + Math.round(Math.sin(tSec * 2 + m) * 5)) % Math.max(1, Math.floor(W * 0.50)));
        const my = Math.floor(H * 0.685) + ((m * 3 - Math.round(tSec * 7)) % 12 + 12) % 12;
        ctx.fillStyle = 'rgba(240,252,255,0.28)';
        ctx.fillRect(mx, my, 6, 2);
      }
    },
    aurora(ctx, W, H, tSec) {
      for (let i = 0; i < 18; i++) {
        const x = Math.floor((i / 18) * W);
        const y = 10 + Math.round(Math.sin(tSec * 1.3 + i * 0.45) * 4);
        const h = 10 + Math.round(Math.cos(tSec * 1.1 + i * 0.6) * 4);
        ctx.fillStyle = i % 2 === 0 ? 'rgba(110,255,200,0.16)' : 'rgba(167,139,250,0.14)';
        ctx.fillRect(x, y, 8, h);
      }
      for (let s = 0; s < 22; s++) {
        const sx = (s * 37 + Math.round(tSec * (6 + (s % 4)))) % W;
        const sy = (s * 29 + Math.round(tSec * (11 + (s % 5)))) % H;
        ctx.fillStyle = 'rgba(255,255,255,0.78)';
        ctx.fillRect(sx, sy, s % 4 === 0 ? 2 : 1, 1);
      }
    },
    snow(ctx, W, H, tSec, seed) {
      for (let s = 0; s < 28; s++) {
        const spd = 9 + (s % 6) * 2;
        const sx = ((s * 23 + (seed % 50) + Math.round(Math.sin(tSec * 1.2 + s) * 4 + tSec * 3)) % W + W) % W;
        const sy = Math.floor((s * 19 + tSec * spd) % H);
        ctx.fillStyle = s % 3 === 0 ? 'rgba(255,255,255,0.85)' : 'rgba(226,240,255,0.65)';
        ctx.fillRect(sx, sy, s % 5 === 0 ? 2 : 1, s % 5 === 0 ? 2 : 1);
      }
    },
    autumn(ctx, W, H, tSec) {
      const leafCols = ['#FF6B35', '#FBBF24', '#EF4444', '#FDE047'];
      for (let l = 0; l < 18; l++) {
        const lx = ((l * 31 + Math.round(tSec * (10 + (l % 4) * 3) + Math.sin(tSec * 2 + l) * 5)) % W + W) % W;
        const ly = Math.floor((l * 17 + tSec * (8 + (l % 4) * 2)) % H);
        ctx.fillStyle = leafCols[l % leafCols.length];
        ctx.fillRect(lx, ly, 2, 1);
        ctx.fillRect(lx + 1, ly + 1, 1, 1);
      }
    },
    night(ctx, W, H, tSec, seed) {
      const skyH = Math.max(10, Math.floor(H * 0.315));
      for (let s = 0; s < 14; s++) {
        const sx = (seed + s * 29) % Math.max(1, W - 6) + 3;
        const sy = (seed + s * 13) % skyH + 3;
        if (Math.sin(tSec * 3.1 + s * 1.7) > 0.1) {
          ctx.fillStyle = 'rgba(255,250,210,0.82)';
          ctx.fillRect(sx, sy, 1, 1);
        }
      }
      const lampTop = Math.floor(H * 0.425);
      const lampSpan = Math.max(8, Math.floor(H * 0.315));
      for (let f = 0; f < 10; f++) {
        const fx = (seed + f * 37) % Math.max(1, W - 20) + 10;
        const fy = lampTop + ((seed + f * 17) % lampSpan);
        const a = 0.14 + 0.14 * Math.sin(tSec * 4.2 + f * 1.3);
        ctx.fillStyle = 'rgba(255,196,86,' + a.toFixed(2) + ')';
        ctx.fillRect(fx - 1, fy - 1, 3, 3);
      }
    },
    bluetears(ctx, W, H, tSec, seed) {
      const skyH = Math.max(10, Math.floor(H * 0.37));
      for (let s = 0; s < 16; s++) {
        const sx = (seed + s * 23) % Math.max(1, W - 6) + 3;
        const sy = (seed + s * 11) % skyH + 3;
        if (Math.sin(tSec * 2.8 + s * 1.9) > 0.0) {
          ctx.fillStyle = 'rgba(220,245,255,0.85)';
          ctx.fillRect(sx, sy, 1, 1);
        }
      }
      const seaTop = Math.floor(H * 0.61);
      const seaSpan = Math.max(8, Math.floor(H * 0.33));
      for (let w = 0; w < 18; w++) {
        const wx = ((seed + w * 27 + Math.round(Math.sin(tSec * 2 + w) * 3)) % Math.max(1, W - 10)) + 4;
        const wy = seaTop + ((w * 7) % seaSpan);
        const glow = 0.35 + 0.45 * Math.max(0, Math.sin(tSec * 3.4 + w * 0.9));
        ctx.fillStyle = 'rgba(56,225,255,' + glow.toFixed(2) + ')';
        ctx.fillRect(wx, wy, 4 + (w % 3), 1);
      }
    },
    mist(ctx, W, H, tSec) {
      for (let m = 0; m < 6; m++) {
        const mw = 28 + (m % 3) * 14;
        const mx = Math.floor(((tSec * (3.5 + (m % 3) * 1.2) + m * 41) % (W + mw)) - mw);
        const my = Math.floor(H * 0.30) + m * 10;
        ctx.fillStyle = 'rgba(255,255,255,0.16)';
        ctx.fillRect(mx, my, mw, 2);
        ctx.fillRect(mx + 4, my - 1, mw - 8, 1);
      }
      for (let b = 0; b < 2; b++) {
        const bx = ((tSec * (6 + b * 2) + b * 70) % (W + 20)) - 10;
        const by = 16 + b * 8 + Math.sin(tSec * 2 + b) * 1.5;
        drawPixelBird(ctx, bx, by, tSec * 5.5 + b * 2, 'rgba(50,60,78,0.58)');
      }
    },
    desert(ctx, W, H, tSec) {
      const bandTop = Math.floor(H * 0.35);
      const bandSpan = Math.max(10, Math.floor(H * 0.57));
      for (let d = 0; d < 18; d++) {
        const dx = (d * 29 + Math.round(tSec * (14 + (d % 4) * 3))) % W;
        const dy = bandTop + ((d * 17 + Math.round(Math.sin(tSec * 1.8 + d) * 3)) % bandSpan);
        ctx.fillStyle = d % 2 === 0 ? 'rgba(255,236,179,0.55)' : 'rgba(255,214,130,0.40)';
        ctx.fillRect(dx, dy, 2, 1);
      }
    },
    clouds(ctx, W, H, tSec, seed) {
      for (let c = 0; c < 4; c++) {
        const cw = 20 + (c % 2) * 10;
        const cx = Math.floor(((tSec * (2.6 + c * 0.8) + c * 52) % (W + cw)) - cw);
        const cy = 8 + c * 6;
        ctx.fillStyle = 'rgba(255,255,255,0.22)';
        ctx.fillRect(cx + 3, cy, cw - 6, 2);
        ctx.fillRect(cx, cy + 2, cw, 2);
      }
      for (let b = 0; b < 3; b++) {
        const bx = ((tSec * (7 + b * 1.8) + (seed % 60) + b * 55) % (W + 24)) - 12;
        const by = 14 + b * 6 + Math.sin(tSec * 2.2 + b) * 2;
        drawPixelBird(ctx, bx, by, tSec * 6 + b * 1.8, 'rgba(40,48,66,0.62)');
      }
    },
  };

  function createPlayer(options) {
    const opts = options || {};
    const cacheLimit = typeof opts.cacheLimit === 'number' ? opts.cacheLimit : 12;
    const frameIntervalMs = typeof opts.fps === 'number' && opts.fps > 0 ? Math.round(1000 / opts.fps) : 75;
    const respectReducedMotion = opts.respectReducedMotion !== false;
    const reducedMotion = respectReducedMotion && !!(
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );

    const assets = new Map();
    const canvasCache = new Map();
    const activeAnims = new Map();
    const effects = Object.assign({}, BUILTIN_EFFECTS);

    let animPaused = false;
    let rafId = null;
    let lastTick = 0;

    function registerCity(cityAsset) {
      if (!cityAsset || !cityAsset.id || !cityAsset.rle) return false;
      assets.set(cityAsset.id, {
        w: cityAsset.w || 192,
        h: cityAsset.h || 108,
        pal: cityAsset.pal || 48,
        effect: cityAsset.effect || 'clouds',
        rle: cityAsset.rle,
      });
      canvasCache.delete(cityAsset.id);
      return true;
    }

    function loadPack(pack) {
      if (!pack || !pack.data) return 0;
      const meta = pack.meta || { w: 192, h: 108, pal: 48 };
      const fxMap = pack.effects || {};
      let count = 0;
      Object.keys(pack.data).forEach(function (id) {
        assets.set(id, {
          w: meta.w || 192,
          h: meta.h || 108,
          pal: meta.pal || 48,
          effect: fxMap[id] || 'clouds',
          rle: pack.data[id],
        });
        count++;
      });
      return count;
    }

    function registerEffect(name, fn) {
      if (name && typeof fn === 'function') effects[name] = fn;
    }

    function decode(id) {
      if (!id) return null;
      if (canvasCache.has(id)) {
        const hit = canvasCache.get(id);
        canvasCache.delete(id);
        canvasCache.set(id, hit);
        return hit;
      }
      const asset = assets.get(id);
      if (!asset) return null;

      const bin = atob(asset.rle);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);

      const W = asset.w;
      const H = asset.h;
      const palBytes = asset.pal * 3;
      const c = document.createElement('canvas');
      c.width = W;
      c.height = H;
      const ctx = c.getContext('2d');
      const imgData = ctx.createImageData(W, H);
      const d = imgData.data;

      let pos = palBytes;
      let px = 0;
      const total = W * H;
      while (pos < bytes.length && px < total) {
        const b = bytes[pos++];
        if (b & 0x80) {
          const run = b & 0x7F;
          const ci = bytes[pos++] * 3;
          const r = bytes[ci], g = bytes[ci + 1], bl = bytes[ci + 2];
          for (let k = 0; k < run && px < total; k++, px++) {
            const o = px << 2;
            d[o] = r; d[o + 1] = g; d[o + 2] = bl; d[o + 3] = 255;
          }
        } else {
          const ci = b * 3;
          const o = px << 2;
          d[o] = bytes[ci]; d[o + 1] = bytes[ci + 1]; d[o + 2] = bytes[ci + 2]; d[o + 3] = 255;
          px++;
        }
      }
      ctx.putImageData(imgData, 0, 0);

      if (canvasCache.size >= cacheLimit) {
        const oldest = canvasCache.keys().next().value;
        if (oldest !== undefined) canvasCache.delete(oldest);
      }
      canvasCache.set(id, c);
      return c;
    }

    function drawStatic(canvas, id) {
      if (!canvas || !id) return false;
      const base = decode(id);
      if (!base) return false;
      if (canvas.width !== base.width || canvas.height !== base.height) {
        canvas.width = base.width;
        canvas.height = base.height;
      }
      const ctx = canvas.getContext('2d');
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(base, 0, 0);
      return true;
    }

    function renderFrame(canvas, id, tSec, effectOverride) {
      const asset = assets.get(id);
      const base = decode(id);
      if (!asset || !base || !canvas) return false;
      const W = asset.w;
      const H = asset.h;
      if (canvas.width !== W || canvas.height !== H) {
        canvas.width = W;
        canvas.height = H;
      }
      const ctx = canvas.getContext('2d');
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(base, 0, 0);

      const mode = effectOverride || asset.effect || 'clouds';
      if (mode !== 'none') {
        const fn = effects[mode] || effects.clouds;
        if (fn) fn(ctx, W, H, tSec, hashSeed(id));
      }
      return true;
    }

    function tick(now) {
      if (animPaused || reducedMotion || activeAnims.size === 0) {
        rafId = null;
        return;
      }
      rafId = requestAnimationFrame(tick);
      if (now - lastTick < frameIntervalMs) return;
      lastTick = now;
      const tSec = now * 0.001;
      activeAnims.forEach(function (info, canvas) {
        if (!canvas.isConnected) {
          activeAnims.delete(canvas);
          return;
        }
        renderFrame(canvas, info.id, tSec, info.effect);
      });
      if (activeAnims.size === 0 && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function play(canvas, id, playOpts) {
      if (!canvas || !id) return false;
      const fx = playOpts && playOpts.effect ? playOpts.effect : null;
      if (reducedMotion || fx === 'none') {
        activeAnims.delete(canvas);
        return drawStatic(canvas, id);
      }
      activeAnims.set(canvas, { id: id, effect: fx });
      renderFrame(canvas, id, performance.now() * 0.001, fx);
      if (!rafId && !animPaused) rafId = requestAnimationFrame(tick);
      return true;
    }

    function stop(canvas) {
      activeAnims.delete(canvas);
      if (activeAnims.size === 0 && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function stopAll() {
      activeAnims.clear();
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function setPaused(paused) {
      animPaused = !!paused;
      if (animPaused && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!animPaused && !reducedMotion && activeAnims.size > 0 && !rafId) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function listIds() {
      return Array.from(assets.keys());
    }

    return {
      loadPack: loadPack,
      registerCity: registerCity,
      registerEffect: registerEffect,
      decode: decode,
      drawStatic: drawStatic,
      renderFrame: renderFrame,
      play: play,
      stop: stop,
      stopAll: stopAll,
      setPaused: setPaused,
      listIds: listIds,
    };
  }

  return {
    createPlayer: createPlayer,
    BUILTIN_EFFECTS: BUILTIN_EFFECTS,
  };
});
