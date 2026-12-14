// Интерфейс игры: старт, таймлайн карточек, обратная связь, финальный экран.
// Дизайн: тёмно-синий «премиум» на старте и финале, светлые карточки в игре, анимация фона.

import { BRAND, ECONOMY, LINKS, titleFor } from './data/config.js';
import { BOTS, placeFor } from './data/bots.js';
import {
  initialState, buildTimeline, advanceYears, applyEffects,
  computeIndex, shareText, formatMoney
} from './core/engine.js';
import { saveGame, loadGame, clearGame, trackStart, trackComplete, trackCta } from './core/storage.js';
import { icon } from './ui/icons.js';
import './styles.css';

const app = document.getElementById('app');
const TIMELINE = buildTimeline();
const MYTH_TOTAL = TIMELINE.filter((c) => c.kind === 'myth').length;
const LETTERS = ['А', 'Б', 'В', 'Г'];

const CARD_IMAGES = import.meta.glob('./assets/cards/*.webp', {
  eager: true, query: '?url', import: 'default'
});
function cardImage(id) {
  return CARD_IMAGES[`./assets/cards/${id}.webp`] || '';
}

const CONTEXT_LINKS = {
  'life-insurance': 'life',
  'myth-cash': 'life',
  'myth-only-death': 'life',
  'myth-young': 'life',
  'myth-pension-50': 'life',
  'myth-early-withdraw': 'tax',
  'myth-taxes': 'tax'
};

let state = null;
let phase = 'card';
let feedback = null;

function money(n) {
  return formatMoney(n).replace('-', '−');
}

function signed(v) {
  return `${v > 0 ? '+' : '−'}${formatMoney(Math.abs(v))}`;
}

function pluralYears(n) {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return 'год';
  if (m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)) return 'года';
  return 'лет';
}

const LOGO = `<svg class="logo-svg" viewBox="0 0 40 40" fill="none" aria-hidden="true">
  <defs>
    <linearGradient id="lgGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
      <stop stop-color="#00B34A"/><stop offset="1" stop-color="#00802F"/>
    </linearGradient>
  </defs>
  <rect width="40" height="40" rx="12" fill="url(#lgGrad)"/>
  <path d="M11 27 17.5 20l4 3.4L28.5 14" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M23.5 14h5v5" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="11" cy="27" r="2.4" fill="#B9F6CE"/>
</svg>`;

function bgFx(kind = 'start') {
  const coins = kind === 'start' ? ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'] : ['c2', 'c4', 'c6'];
  return `<div class="bg-fx bg-${kind}" aria-hidden="true">
    <span class="orb orb-a"></span>
    <span class="orb orb-b"></span>
    <span class="orb orb-c"></span>
    <span class="grid-glow"></span>
    <svg class="bg-chart" viewBox="0 0 400 220" preserveAspectRatio="none">
      <path class="bg-chart-line" pathLength="1" d="M0 186 C 60 180, 90 150, 140 152 S 220 104, 268 92 S 350 44, 400 28"/>
      <path class="bg-chart-line ghost" pathLength="1" d="M0 204 C 70 198, 110 178, 160 172 S 250 140, 300 118 S 365 82, 400 70"/>
    </svg>
    ${coins.map((c) => `<span class="coin ${c}"></span>`).join('')}
  </div>`;
}

function header(showSite = false) {
  return `<header class="topbar">
    <div class="brand">
      <span class="brand-mark">${LOGO}</span>
      <span class="brand-text"><b>Стравита</b><span>Капитал жизни</span></span>
    </div>
    ${showSite ? `<a class="topbar-link" href="${BRAND.site}" target="_blank" rel="noopener" data-cta="1">stravita.by ${icon('external')}</a>` : ''}
  </header>`;
}

function footer() {
  return `<footer class="site-footer">
    <span>© ${new Date().getFullYear()} ЗАО «Стравита»</span>
    <a href="${BRAND.site}" target="_blank" rel="noopener" data-cta="1">stravita.by ${icon('external')}</a>
  </footer>`;
}

function wireCtas() {
  document.querySelectorAll('[data-cta]').forEach((el) => {
    if (el.dataset.ctaBound) return;
    el.dataset.ctaBound = '1';
    el.addEventListener('click', () => trackCta());
  });
}

function confirmDialog({ title, text, okLabel = 'Да', cancelLabel = 'Отмена' }) {
  return new Promise((resolve) => {
    const wrap = document.createElement('div');
    wrap.className = 'confirm-pop';
    wrap.innerHTML = `<div class="confirm-box" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
      <h3 id="confirm-title">${title}</h3>
      <p>${text}</p>
      <div class="confirm-actions">
        <button class="btn btn-ghost" type="button" data-c="0">${cancelLabel}</button>
        <button class="btn btn-danger" type="button" data-c="1">${okLabel}</button>
      </div>
    </div>`;
    const onKey = (e) => { if (e.key === 'Escape') close(false); };
    const close = (val) => {
      wrap.remove();
      document.removeEventListener('keydown', onKey);
      resolve(val);
    };
    wrap.addEventListener('click', (e) => {
      if (e.target === wrap) close(false);
      const btn = e.target.closest('[data-c]');
      if (btn) close(btn.dataset.c === '1');
    });
    document.addEventListener('keydown', onKey);
    document.body.appendChild(wrap);
    const ok = wrap.querySelector('[data-c="1"]');
    if (ok) ok.focus();
  });
}

function toast(msg) {
  document.querySelectorAll('.toast').forEach((t) => t.remove());
  const el = document.createElement('div');
  el.className = 'toast';
  el.setAttribute('role', 'status');
  el.textContent = msg;
  document.body.appendChild(el);
  requestAnimationFrame(() => el.classList.add('show'));
  setTimeout(() => {
    el.classList.remove('show');
    setTimeout(() => el.remove(), 260);
  }, 2600);
}

// ---------- Стартовый экран ----------

function renderStart() {
  const saved = loadGame();
  const hasSave = !!(saved && typeof saved.capital === 'number' && Array.isArray(saved.history));

  const primary = hasSave
    ? `<button class="btn btn-primary btn-lg btn-shine" id="btn-continue" type="button">
        <span class="btn-ico">${icon('play')}</span>
        <span class="btn-text"><b>Продолжить игру</b><small>Возраст ${saved.age} ${pluralYears(saved.age)} · капитал ${money(saved.capital)} BYN</small></span>
        ${icon('arrowRight')}
      </button>`
    : `<button class="btn btn-primary btn-lg btn-shine" id="btn-start" type="button">
        <span class="btn-ico">${icon('play')}</span>
        <span class="btn-text"><b>Начать игру</b><small>25 → 65 лет · примерно 3 минуты</small></span>
        ${icon('arrowRight')}
      </button>`;
  const secondary = hasSave
    ? `<button class="btn btn-hero-ghost btn-lg" id="btn-start" type="button">${icon('refresh')} Начать заново</button>`
    : '';

  app.innerHTML = `<div class="screen start-screen">
    ${bgFx('start')}
    <div class="screen-content">
      ${header(true)}
      <main class="start-body">
        <section class="start-hero">
          <div class="hero-art">
            <img src="${cardImage('start')}" alt="Молодой человек поднимается по ступеням к финансовой цели" width="768" height="432" decoding="async" fetchpriority="high">
            <span class="art-float art-float-a">${icon('wallet')} +600 BYN</span>
            <span class="art-float art-float-b">${icon('shield')} Защита 2/2</span>
          </div>
          <p class="hero-kicker">${icon('sparkles')} Финансовая игра от «Стравиты»</p>
          <h1 class="game-title">Капитал <em>жизни</em></h1>
          <p class="start-sub">Проживите 40 лет за 3 минуты: принимайте финансовые решения, копите капитал, подключайте защиту и развеивайте мифы о деньгах.</p>
          <div class="hero-chips">
            <span class="hero-chip">${icon('calendar')} 25 → 65 лет</span>
            <span class="hero-chip">${icon('clock')} ≈ 3 минуты</span>
            <span class="hero-chip">${icon('bulb')} 6 мифов</span>
          </div>
        </section>

        <section class="start-panel">
          <ul class="start-features">
            <li>
              <span class="feature-ico">${icon('wallet')}</span>
              <div><b>Честный капитал</b><span>Написано «+700 BYN» — значит, капитал вырастет ровно на 700.</span></div>
            </li>
            <li>
              <span class="feature-ico blue">${icon('shield')}</span>
              <div><b>Страховой щит</b><span>Защита сама берёт на себя до 70% неожиданных расходов.</span></div>
            </li>
            <li>
              <span class="feature-ico gold">${icon('book')}</span>
              <div><b>6 мифов о деньгах</b><span>Верные ответы приносят очки финансовой грамотности.</span></div>
            </li>
          </ul>
        </section>

        <div class="start-actions">${primary}${secondary}</div>
        <p class="start-note">${icon('lock')} Прогресс хранится только в вашем браузере. Без регистрации и сбора персональных данных.</p>
        ${footer()}
      </main>
    </div>
  </div>`;

  const startBtn = document.getElementById('btn-start');
  if (startBtn) {
    startBtn.addEventListener('click', async () => {
      if (loadGame()) {
        const ok = await confirmDialog({
          title: 'Начать новую игру?',
          text: 'Текущий прогресс будет потерян.',
          okLabel: 'Начать заново',
          cancelLabel: 'Остаться'
        });
        if (!ok) return;
      }
      startNewGame(true);
    });
  }
  const contBtn = document.getElementById('btn-continue');
  if (contBtn) {
    contBtn.addEventListener('click', () => {
      const fresh = loadGame();
      if (!fresh) { renderStart(); return; }
      state = fresh;
      phase = 'card';
      feedback = null;
      renderGame();
    });
  }
  wireCtas();
}

function startNewGame(track = true) {
  state = initialState();
  phase = 'card';
  feedback = null;
  clearGame();
  saveGame(state);
  if (track) trackStart();
  renderGame();
}

// ---------- Игровой экран ----------

function currentTimelineIndex() {
  let idx = state.cardIndex;
  while (idx < TIMELINE.length && TIMELINE[idx].condition && !TIMELINE[idx].condition(state)) idx++;
  return idx;
}

function nextTimelineIndex() {
  let idx = state.cardIndex + 1;
  while (idx < TIMELINE.length && TIMELINE[idx].condition && !TIMELINE[idx].condition(state)) idx++;
  return idx;
}

function activeCard() {
  // На фазе обратной связи карточка фиксирована: условие могло измениться после выбора
  if (phase === 'feedback') return TIMELINE[state.cardIndex] || null;
  const idx = currentTimelineIndex();
  state.cardIndex = idx;
  return TIMELINE[idx] || null;
}

function progressInfo(card) {
  const list = TIMELINE.filter((c) => !c.condition || c.condition(state) || c.id === card.id);
  const pos = list.findIndex((c) => c.id === card.id);
  return { cardNumber: (pos >= 0 ? pos : 0) + 1, total: list.length };
}

function preloadNextImages() {
  TIMELINE.slice(state.cardIndex + 1, state.cardIndex + 4).forEach((c) => {
    if (c.condition && !c.condition(state)) return;
    const url = cardImage(c.id);
    if (url) { const im = new Image(); im.src = url; }
  });
}

function sparkline(history, variant = 'hud', label = 'Динамика капитала') {
  const w = 320, h = 72, padX = 8, padY = 10;
  const vals = history.length ? history.map((p) => p.capital) : [state.capital];
  if (vals.length === 1) vals.push(vals[0]);
  const lo = Math.min(...vals);
  const hi = Math.max(...vals);
  const min = Math.min(lo, 0);
  const max = hi === min ? min + 1 : hi;
  const span = (max - min) || 1;
  const step = (w - padX * 2) / (vals.length - 1);
  const px = (i) => padX + i * step;
  const py = (v) => padY + (h - padY * 2) * (1 - (v - min) / span);
  const line = vals.map((v, i) => `${i ? 'L' : 'M'}${px(i).toFixed(1)} ${py(v).toFixed(1)}`).join(' ');
  const baseY = (h - padY / 2).toFixed(1);
  const area = `${line} L${px(vals.length - 1).toFixed(1)} ${baseY} L${padX} ${baseY} Z`;
  const gid = variant === 'hud' ? 'sgHud' : 'sgFinal';
  const color = variant === 'hud' ? '#5EE89A' : '#009639';
  const zero = min < 0
    ? `<line x1="${padX}" x2="${w - padX}" y1="${py(0).toFixed(1)}" y2="${py(0).toFixed(1)}" class="spark-zero"/>`
    : '';
  const lastX = px(vals.length - 1).toFixed(1);
  const lastY = py(vals[vals.length - 1]).toFixed(1);
  return `<svg class="spark spark-${variant}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-label="${label}">
    <defs>
      <linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${color}" stop-opacity=".4"/>
        <stop offset="100%" stop-color="${color}" stop-opacity="0"/>
      </linearGradient>
    </defs>
    ${zero}
    <path d="${area}" fill="url(#${gid})"/>
    <path d="${line}" class="spark-line" fill="none" stroke="${color}"/>
    <circle cx="${lastX}" cy="${lastY}" r="3" fill="${color}"/>
  </svg>`;
}

function hud(cardNumber, total) {
  const s = state;
  const progress = total ? Math.round((cardNumber / total) * 100) : 0;
  const dots = Array.from({ length: ECONOMY.maxShield }, (_, i) =>
    `<span class="dot${i < s.shield ? ' on' : ''}"></span>`).join('');
  return `<section class="hud" aria-label="Ваш прогресс">
    <div class="hud-top">
      <span class="age-pill">${icon('calendar')} <b>${s.age}</b> ${pluralYears(s.age)}</span>
      <div class="hud-progress">
        <div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${cardNumber}" aria-label="Пройдено карточек"><i style="width:${progress}%"></i></div>
        <span class="hud-count">Карточка ${cardNumber} из ${total}</span>
      </div>
      <button class="btn-icon" id="btn-reset" type="button" aria-label="Начать заново" title="Начать заново">${icon('refresh')}</button>
    </div>
    <div class="hud-stats">
      <div class="stat stat-capital${s.capital < 0 ? ' neg' : ''}">
        <div class="stat-head"><span class="stat-label">${icon('wallet')} Капитал</span><i class="stat-cur">BYN</i></div>
        <div class="stat-value">${money(s.capital)}</div>
        ${sparkline(s.history, 'hud')}
      </div>
      <div class="stat stat-mini">
        <span class="stat-ico blue">${icon('shield')}</span>
        <div class="stat-mini-body">
          <span class="stat-mini-label">Защита</span>
          <span class="stat-mini-row"><b>${s.shield}/${ECONOMY.maxShield}</b><span class="dots" aria-hidden="true">${dots}</span></span>
        </div>
      </div>
      <div class="stat stat-mini">
        <span class="stat-ico gold">${icon('book')}</span>
        <div class="stat-mini-body">
          <span class="stat-mini-label">Грамотность</span>
          <span class="stat-mini-row"><b>${s.literacy}<i>/${ECONOMY.literacyMax}</i></b></span>
        </div>
      </div>
    </div>
  </section>`;
}

function effectPreview(effects = {}) {
  const parts = [];
  let moneyDelta = 0;
  if (effects.capital) moneyDelta += effects.capital;
  if (effects.shieldCost) moneyDelta -= effects.shieldCost;
  let absorbed = 0;
  if (effects.dmg) {
    const rate = ECONOMY.shieldAbsorb[state.shield] || 0;
    absorbed = Math.round(effects.dmg * rate);
    moneyDelta -= effects.dmg - absorbed;
  }
  const cls = moneyDelta > 0 ? 'up' : moneyDelta < 0 ? 'down' : 'flat';
  const amount = moneyDelta === 0
    ? '0 BYN'
    : `${moneyDelta > 0 ? '+' : '−'}${formatMoney(Math.abs(moneyDelta))} BYN`;
  parts.push(`<span class="eff ${cls}">${amount}</span>`);
  if (absorbed > 0) {
    parts.push(`<span class="eff shield">${icon('shield')} щит покроет ${formatMoney(absorbed)} BYN</span>`);
  }
  if (effects.shield) {
    const lvl = Math.min(ECONOMY.maxShield, effects.shield);
    parts.push(`<span class="eff shield">${icon('shield')} защита ${lvl}/${ECONOMY.maxShield}</span>`);
  }
  return parts.join('');
}

function optionButton(opt, i, isMyth) {
  return `<button class="btn option" type="button" data-opt="${i}" style="animation-delay:${90 + i * 70}ms">
    <span class="opt-key">${LETTERS[i] || i + 1}</span>
    <span class="opt-body">
      <span class="opt-text">${opt.text}</span>
      ${isMyth ? '' : `<span class="opt-effects">${effectPreview(opt.effects)}</span>`}
    </span>
    <span class="opt-arrow">${icon('arrowRight')}</span>
  </button>`;
}

function chip(cls, html) {
  return `<span class="chip ${cls}">${html}</span>`;
}

function deltaChips(deltas = {}) {
  const chips = [];
  if (deltas.capital) chips.push(chip(deltas.capital > 0 ? 'up' : 'down', `Капитал ${signed(deltas.capital)} BYN`));
  if (deltas.dmg) chips.push(chip('down', `Урон ${signed(deltas.dmg)} BYN`));
  if (deltas.absorbed) chips.push(chip('shield', `${icon('shield')} Щит поглотил ${formatMoney(deltas.absorbed)} BYN`));
  if (deltas.shield) chips.push(chip('shield', `${icon('shield')} Защита +${deltas.shield}`));
  if (deltas.literacy) chips.push(chip(deltas.literacy > 0 ? 'lit' : 'down', `Грамотность ${signed(deltas.literacy)}`));
  if (!chips.length) chips.push(chip('flat', 'Без изменений'));
  return `<div class="chips">${chips.join('')}</div>`;
}

function contextLink(cardId) {
  const l = LINKS.find((x) => x.id === CONTEXT_LINKS[cardId]);
  if (!l) return '';
  return `<a class="ctx-link" href="${l.url}" target="_blank" rel="noopener" data-cta="1">
    <span class="ctx-ico">${icon('external')}</span>
    <span class="ctx-body"><b>${l.title}</b><span>${l.desc}</span></span>
    ${icon('arrowRight')}
  </a>`;
}

function feedbackBlock(card) {
  const isMyth = card.kind === 'myth';
  const opt = card.options[feedback.index];
  let title, text;
  let extra = '';
  if (isMyth) {
    title = feedback.ok ? 'Миф развеян!' : 'Миф оказался хитрее';
    text = opt.feedback;
    extra = `<p class="fb-explain">${card.explain}</p>`;
  } else {
    const tone = feedback.tone;
    title = tone === 'good' ? 'Отличное решение' : tone === 'bad' ? 'Не самый лучший выбор' : 'Решение принято';
    text = opt.feedback;
  }
  const tone = feedback.tone || 'neutral';
  const iconName = tone === 'good' ? 'check' : tone === 'bad' ? 'x' : 'info';
  const nextLabel = nextTimelineIndex() < TIMELINE.length ? 'Следующая карточка' : 'Показать результат';
  return `<div class="feedback tone-${tone}">
    <div class="verdict" role="status">
      <span class="verdict-ico">${icon(iconName)}</span>
      <span class="verdict-title">${title}</span>
    </div>
    ${deltaChips(feedback.deltas)}
    <p class="fb-text">${text}</p>
    ${extra}
    ${contextLink(card.id)}
    <button class="btn btn-primary btn-lg btn-next" id="btn-next" type="button">${nextLabel} ${icon('arrowRight')}</button>
  </div>`;
}

function renderCard(card) {
  const isMyth = card.kind === 'myth';
  const mythIndex = isMyth ? TIMELINE.slice(0, state.cardIndex + 1).filter((c) => c.kind === 'myth').length : 0;
  const img = cardImage(card.id);
  const kindLabel = isMyth ? `Миф ${mythIndex} из ${MYTH_TOTAL}` : `Событие · ${card.age} ${pluralYears(card.age)}`;
  const body = phase === 'feedback'
    ? feedbackBlock(card)
    : `<p class="event-text${isMyth ? ' is-question' : ''}">${isMyth ? card.question : card.text}</p>
       <div class="options">${card.options.map((opt, i) => optionButton(opt, i, isMyth)).join('')}</div>`;
  return `<article class="event-card ${isMyth ? 'is-myth' : 'is-event'} phase-${phase}">
    <div class="card-media">
      ${img ? `<img class="card-img" src="${img}" alt="" width="768" height="432" decoding="async" fetchpriority="high">` : ''}
      <div class="card-media-shade"></div>
      <span class="card-kind">${isMyth ? icon('bulb') : ''}${kindLabel}</span>
      <span class="event-icon">${icon(card.icon)}</span>
    </div>
    <div class="card-body">
      <h2 class="event-title">${card.title}</h2>
      ${body}
    </div>
  </article>`;
}

function renderGame() {
  const card = activeCard();
  if (!card) { renderFinal(); return; }
  const { cardNumber, total } = progressInfo(card);
  app.innerHTML = `<div class="screen game-screen">
    ${header(false)}
    ${hud(cardNumber, total)}
    <main class="card-zone">
      ${renderCard(card)}
    </main>
  </div>`;
  wireGame(card);
  preloadNextImages();
}

function chooseOption(card, index) {
  const opt = card.options[index];
  let deltas;
  if (card.kind === 'myth') {
    const correct = !!opt.correct;
    state.mythResults[card.id] = correct ? 1 : 0;
    deltas = applyEffects(state, { literacy: correct ? 2 : 0 });
    feedback = { index, ok: correct, tone: correct ? 'good' : 'bad', deltas };
  } else {
    deltas = applyEffects(state, opt.effects || {});
    const tone = opt.tone || 'neutral';
    feedback = { index, ok: tone !== 'bad', tone, deltas };
  }
  state.history.push({ age: state.age, capital: state.capital });
  saveGame(state);
  phase = 'feedback';
  renderGame();
}

function nextCard() {
  const idx = nextTimelineIndex();
  if (idx >= TIMELINE.length) {
    advanceYears(state, ECONOMY.ageEnd);
    renderFinal();
    return;
  }
  state.cardIndex = idx;
  advanceYears(state, TIMELINE[idx].age);
  phase = 'card';
  feedback = null;
  saveGame(state);
  renderGame();
}

function wireGame(card) {
  const resetBtn = document.getElementById('btn-reset');
  if (resetBtn) {
    resetBtn.addEventListener('click', async () => {
      const ok = await confirmDialog({
        title: 'Начать заново?',
        text: 'Текущий прогресс будет потерян.',
        okLabel: 'Да, заново',
        cancelLabel: 'Остаться'
      });
      if (ok) startNewGame(false);
    });
  }
  if (phase === 'card') {
    document.querySelectorAll('.option').forEach((btn) => {
      btn.addEventListener('click', () => chooseOption(card, Number(btn.dataset.opt)));
    });
  } else {
    const nextBtn = document.getElementById('btn-next');
    if (nextBtn) nextBtn.addEventListener('click', nextCard);
  }
  wireCtas();
}

// ---------- Финальный экран ----------

function gauge(index) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const off = c * (1 - index / 100);
  return `<div class="gauge-wrap">
    <svg class="gauge" viewBox="0 0 128 128" role="img" aria-label="Индекс финансовой устойчивости ${index} из 100">
      <defs>
        <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#009639"/>
          <stop offset="55%" stop-color="#21C46A"/>
          <stop offset="100%" stop-color="#8CEBAA"/>
        </linearGradient>
      </defs>
      <circle cx="64" cy="64" r="${r}" class="gauge-track"/>
      <circle cx="64" cy="64" r="${r}" class="gauge-arc" id="gauge-arc" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${c.toFixed(1)}" data-off="${off.toFixed(1)}" transform="rotate(-90 64 64)"/>
    </svg>
    <div class="gauge-center"><b id="gauge-num">0</b><span>из 100</span></div>
  </div>`;
}

function animateGauge(target) {
  const num = document.getElementById('gauge-num');
  const arc = document.getElementById('gauge-arc');
  if (!num || !arc) return;
  const off = Number(arc.dataset.off || 0);
  const circ = Number(arc.getAttribute('stroke-dasharray') || 327);
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) {
    arc.style.strokeDashoffset = String(off);
    num.textContent = String(target);
    return;
  }
  const dur = 1000;
  const start = performance.now();
  const ease = (t) => 1 - Math.pow(1 - t, 3);
  const frame = (now) => {
    const t = Math.min(1, (now - start) / dur);
    const v = ease(t);
    arc.style.strokeDashoffset = String(circ - (circ - off) * v);
    num.textContent = String(Math.round(target * v));
    if (t < 1) requestAnimationFrame(frame);
    else {
      arc.style.strokeDashoffset = String(off);
      num.textContent = String(target);
    }
  };
  requestAnimationFrame(frame);
}

function ratingBlock(place, index) {
  const desc = [...BOTS].sort((a, b) => b.score - a.score);
  const from = Math.max(1, place - 2);
  const to = Math.min(100, place + 2);
  const rows = [];
  for (let p = from; p <= to; p++) {
    const isMe = p === place;
    let name, score;
    if (isMe) {
      name = 'Вы';
      score = index;
    } else {
      const botIdx = p < place ? p - 1 : p - 2;
      const bot = desc[Math.min(desc.length - 1, Math.max(0, botIdx))];
      name = bot.name;
      score = bot.score;
    }
    rows.push(`<div class="rating-row${isMe ? ' me' : ''}">
      <span class="r-place">${p}</span>
      <span class="r-name">${name}</span>
      <span class="r-score"><b>${score}</b><i>/100</i></span>
    </div>`);
  }
  return `<div class="rating-list">${rows.join('')}</div>`;
}

function renderFinal() {
  clearGame();
  trackComplete();
  const idx = computeIndex(state);
  const place = placeFor(idx);
  const title = titleFor(idx);
  const correctMyths = Object.values(state.mythResults).filter(Boolean).length;
  const tierIcon = idx >= 90 ? 'crown' : idx >= 75 ? 'award' : idx >= 55 ? 'target' : idx >= 35 ? 'shield' : 'rocket';
  const primaryLink = LINKS.find((l) => l.primary);
  const otherLinks = LINKS.filter((l) => !l.primary);

  app.innerHTML = `<div class="screen final-screen">
    ${bgFx('final')}
    <div class="screen-content">
      ${header(false)}
      <main class="final-body">
        <section class="final-hero">
          <span class="final-kicker">${icon('sparkles')} Ваш результат к 65 годам</span>
          <div class="tier-ico">${icon(tierIcon)}</div>
          <h1 class="final-title">${title.name}</h1>
          <p class="final-note">${title.note}</p>
        </section>

        <section class="final-gauge-card">
          ${gauge(idx)}
          <div class="gauge-caption">
            <b>Индекс финансовой устойчивости</b>
            <span>капитал 55 · защита 25 · грамотность 20</span>
          </div>
        </section>

        <section class="final-stats">
          <div class="fstat${state.capital < 0 ? ' neg' : ''}">
            <span class="fstat-top"><span class="fstat-ico">${icon('wallet')}</span><span class="fstat-label">Итоговый капитал</span></span>
            <b class="fstat-value">${money(state.capital)} <i>BYN</i></b>
          </div>
          <div class="fstat">
            <span class="fstat-top"><span class="fstat-ico">${icon('shield')}</span><span class="fstat-label">Защита</span></span>
            <b class="fstat-value">${state.shield}<i>/${ECONOMY.maxShield}</i></b>
          </div>
          <div class="fstat">
            <span class="fstat-top"><span class="fstat-ico">${icon('book')}</span><span class="fstat-label">Грамотность</span></span>
            <b class="fstat-value">${state.literacy}<i>/${ECONOMY.literacyMax}</i></b>
          </div>
          <div class="fstat">
            <span class="fstat-top"><span class="fstat-ico">${icon('bulb')}</span><span class="fstat-label">Мифов разобрано</span></span>
            <b class="fstat-value">${correctMyths}<i>/${MYTH_TOTAL}</i></b>
          </div>
        </section>

        <section class="panel spark-panel">
          <div class="panel-head"><span class="panel-title">Динамика капитала</span><span class="panel-hint">25 → 65 лет</span></div>
          ${sparkline(state.history, 'final')}
        </section>

        <section class="panel rating-panel">
          <div class="panel-head"><span class="panel-title">Рейтинг участников</span><span class="panel-hint">${place}-е место из 100</span></div>
          ${ratingBlock(place, idx)}
        </section>

        <button class="btn btn-ghost btn-lg btn-share" id="btn-share" type="button">${icon('share')} Поделиться результатом</button>

        <section class="cta-block">
          <div class="cta-glow" aria-hidden="true"></div>
          <div class="cta-head">
            <span class="cta-kicker">${icon('sparkles')} Теперь — по-настоящему</span>
            <h2 class="cta-title">Ваша реальная «Капитал жизни» начинается здесь</h2>
            <p class="cta-note">В игре вы увидели, как работают накопления и защита. В «Стравите» это делают реальные программы — с гарантированной доходностью и страховкой.</p>
          </div>
          <a class="btn btn-primary btn-lg btn-shine cta-primary" href="${primaryLink.url}" target="_blank" rel="noopener" data-cta="1">
            <span class="btn-ico">${icon('external')}</span>
            <span class="btn-text"><b>${primaryLink.title}</b><small>${primaryLink.desc}</small></span>
            ${icon('arrowRight')}
          </a>
          <div class="links-grid">
            ${otherLinks.map((l) => `<a class="link-card" href="${l.url}" target="_blank" rel="noopener" data-cta="1">
              <span class="link-card-body"><b>${l.title}</b><span>${l.desc}</span></span>
              ${icon('arrowRight')}
            </a>`).join('')}
          </div>
        </section>

        <button class="btn btn-ghost btn-lg btn-again" id="btn-again" type="button">${icon('refresh')} Сыграть ещё раз</button>
        ${footer()}
      </main>
    </div>
  </div>`;

  wireFinal(idx, title, place);
  animateGauge(idx);
}

function wireFinal(idx, title, place) {
  const shareBtn = document.getElementById('btn-share');
  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      const text = shareText(state, idx, title, place);
      try {
        if (window.AndroidBridge && typeof window.AndroidBridge.share === 'function') {
          window.AndroidBridge.share(text);
          return;
        }
        if (navigator.share) {
          await navigator.share({ title: 'Стравита: Капитал жизни', text });
          return;
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
          toast('Результат скопирован — поделитесь с друзьями!');
          return;
        }
        toast('Не удалось скопировать результат');
      } catch (e) {
        if (e && e.name === 'AbortError') return;
        try {
          await navigator.clipboard.writeText(text);
          toast('Результат скопирован — поделитесь с друзьями!');
        } catch (e2) {
          toast('Не удалось скопировать результат');
        }
      }
    });
  }
  const again = document.getElementById('btn-again');
  if (again) again.addEventListener('click', () => startNewGame(true));
  wireCtas();
}

renderStart();
