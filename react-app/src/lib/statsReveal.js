/* About / stats scroll reveals — mounted from Stats.jsx so the section exists in the DOM. */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fmt = (v, f) =>
  f === 'k'
    ? Math.round(v)
        .toString()
        .replace(/\B(?=(\d{3})+$)/g, ' ')
    : f === 'd1'
      ? v.toFixed(1)
      : String(Math.round(v));

function glitch(el, delay) {
  return el.animate(
    [
      {
        opacity: 0,
        clipPath: 'inset(0 100% 0 0)',
        transform: 'translateX(-.05em)',
        textShadow: '-.12em 0 0 rgba(47,99,255,.8),.07em 0 0 rgba(17,17,17,.25)',
      },
      {
        opacity: 1,
        clipPath: 'inset(0 38% 0 0)',
        transform: 'translateX(.035em)',
        textShadow: '.09em 0 0 rgba(47,99,255,.65),-.05em 0 0 rgba(17,17,17,.3)',
        offset: 0.3,
      },
      {
        opacity: 0.8,
        clipPath: 'inset(0 0 0 0)',
        transform: 'translateX(-.018em)',
        textShadow: '-.045em 0 0 rgba(47,99,255,.55),.025em 0 0 rgba(17,17,17,.2)',
        offset: 0.55,
      },
      {
        opacity: 1,
        clipPath: 'inset(0 0 0 0)',
        transform: 'translateX(.008em)',
        textShadow: '.015em 0 0 rgba(47,99,255,.35),0 0 0 rgba(17,17,17,0)',
        offset: 0.78,
      },
      {
        opacity: 1,
        clipPath: 'inset(0 0 0 0)',
        transform: 'none',
        textShadow: '0 0 0 rgba(47,99,255,0),0 0 0 rgba(17,17,17,0)',
      },
    ],
    { duration: 900, delay, easing: 'steps(14,end)', fill: 'both' },
  );
}

function fadeUp(el, delay, d = 800, dy = 14) {
  if (!el?.animate) return;
  return el.animate(
    [
      { opacity: 0, transform: `translateY(${dy}px)` },
      { opacity: 1, transform: 'none' },
    ],
    { duration: d, delay, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'both' },
  );
}

function inView(el, ratio = 0.98) {
  if (!el) return false;
  const r = el.getBoundingClientRect();
  return r.bottom > 0 && r.top < window.innerHeight * ratio;
}

export function mountStatsReveal(rootEl) {
  if (!rootEl || matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};

  const observers = [];
  let alive = true;

  if (window.CSS?.registerProperty) {
    try {
      CSS.registerProperty({ name: '--hl', syntax: '<number>', inherits: false, initialValue: '1' });
    } catch {
      /* noop */
    }
  }

  rootEl.classList.add('stats--motion');

  const hide = (el) => {
    if (!el) return;
    el.classList.add('stats-await');
  };

  const show = (el) => {
    if (!el) return;
    el.classList.remove('stats-await');
    el.classList.add('stats-revealed');
  };

  const runTop = () => {
    const ph = rootEl.querySelector('.ph');
    const intro = rootEl.querySelector('.intro');
    if (ph?.animate) {
      ph.animate(
        [{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }],
        { duration: 1100, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'both' },
      );
      const img = ph.querySelector('i');
      if (img?.animate) {
        img.animate(
          [{ transform: 'scale(1.12)' }, { transform: 'scale(1)' }],
          { duration: 1600, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'both' },
        );
      }
    }
    if (intro) fadeUp(intro, 220, 900);
  };

  const runBig = () => {
    rootEl.querySelectorAll('.big .ln').forEach((el, i) => glitch(el, i * 130));
  };

  const runNum = (li, i) => {
    const n = li.querySelector('.n');
    if (!n) return;
    const f = n.dataset.fmt;
    const suf = n.dataset.suf || '';
    const to = +n.dataset.to;
    fadeUp(li, 0, 700, 12);
    glitch(n, 60);
    if (i > 0) {
      const stacked = matchMedia('(max-width:720px)').matches;
      if (stacked) {
        li.animate([{ '--hl': 0 }, { '--hl': 1 }], {
          duration: 900,
          delay: 60,
          easing: 'cubic-bezier(.7,0,.2,1)',
          fill: 'both',
        });
      } else {
        li.animate(
          [{ borderLeftColor: 'rgba(217,219,224,0)' }, { borderLeftColor: 'rgba(217,219,224,1)' }],
          { duration: 900, delay: 60, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'both' },
        );
      }
    }
    if (f === 'raw') return;
    const d = 1600;
    const t0 = performance.now();
    const tick = (now) => {
      const k = clamp((now - t0) / d);
      const e = 1 - (1 - k) ** 3;
      n.textContent = fmt(to * e, f) + suf;
      if (k < 1 && alive) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const watch = (target, onReveal, { margin = '0px 0px 8% 0px', prepHide = [] } = {}) => {
    if (!target) return;
    const hidden = prepHide.length ? prepHide : [target];
    hidden.forEach(hide);

    let done = false;
    const fire = () => {
      if (done) return;
      done = true;
      hidden.forEach(show);
      onReveal();
    };

    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          io.disconnect();
          fire();
        }
      },
      { threshold: 0.08, rootMargin: margin },
    );
    io.observe(target);
    observers.push(io);

    const check = () => {
      if (!done && inView(target)) {
        io.disconnect();
        fire();
      }
    };
    requestAnimationFrame(check);
    requestAnimationFrame(() => requestAnimationFrame(check));
  };

  rootEl.querySelectorAll('.nums .n').forEach((n) => {
    if (n.dataset.fmt !== 'raw') n.textContent = fmt(0, n.dataset.fmt) + (n.dataset.suf || '');
  });

  const ph = rootEl.querySelector('.ph');
  const intro = rootEl.querySelector('.intro');
  watch(ph, runTop, { prepHide: [ph, intro].filter(Boolean) });
  watch(rootEl.querySelector('.big'), runBig, { prepHide: [...rootEl.querySelectorAll('.big .ln')] });
  watch(rootEl.querySelector('.commitments-kicker'), () => {
    fadeUp(rootEl.querySelector('.commitments-kicker'), 0, 650, 10);
  });
  rootEl.querySelectorAll('.commitments li').forEach((li, i) => {
    watch(li, () => fadeUp(li, i * 85, 620, 10));
  });
  watch(rootEl.querySelector('.commitments-block .links'), () => {
    fadeUp(rootEl.querySelector('.commitments-block .links'), 90, 700, 10);
  });
  rootEl.querySelectorAll('.nums li').forEach((li, i) => {
    watch(li, () => runNum(li, i), { margin: '0px 0px 6% 0px' });
  });

  return () => {
    alive = false;
    observers.forEach((o) => o.disconnect());
    rootEl.classList.remove('stats--motion');
    rootEl.querySelectorAll('.stats-await,.stats-revealed').forEach((el) => {
      el.classList.remove('stats-await', 'stats-revealed');
      el.style.opacity = '';
      el.style.transform = '';
      el.style.clipPath = '';
    });
  };
}