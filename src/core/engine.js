// Игровой движок: состояние, применение эффектов, механика щита, индекс устойчивости.
// Капитал меняется только на суммы из выбранных вариантов — без скрытых ежегодных начислений.

import { ECONOMY } from '../data/config.js';
import { EVENTS } from '../data/events.js';
import { MYTHS } from '../data/myths.js';

export function initialState() {
  return {
    age: ECONOMY.ageStart,
    capital: ECONOMY.startCapital,
    shield: 0,         // уровень страхового щита 0..2
    literacy: 0,
    stocks: 0,         // вложение в акции (1 — есть портфель)
    cardIndex: 0,      // индекс текущей карточки таймлайна
    mythResults: {},   // id мифа -> 1 (верно) | 0 (неверно)
    history: [{ age: ECONOMY.ageStart, capital: ECONOMY.startCapital }],
    startedAt: Date.now()
  };
}

// Таймлайн: события + мифы, отсортированные по возрасту
export function buildTimeline() {
  const cards = [
    ...EVENTS.map((e) => ({ ...e, kind: 'event' })),
    ...MYTHS.map((m) => ({
      id: m.id, age: m.age, icon: 'bulb', kind: 'myth',
      title: m.mythTitle, question: m.question,
      options: m.options, explain: m.explain
    }))
  ];
  return cards.sort((a, b) => a.age - b.age);
}

// Течение времени: меняется только возраст, капитал не трогаем
export function advanceYears(state, toAge) {
  state.age = toAge;
}

// Применение эффектов выбранного варианта. Возвращает дельты для показа в UI
export function applyEffects(state, effects = {}) {
  const deltas = {};

  if (effects.capital) {
    state.capital += effects.capital;
    deltas.capital = (deltas.capital || 0) + effects.capital;
  }
  if (effects.stocks) {
    state.stocks += effects.stocks;
  }
  if (effects.shield) {
    const up = Math.max(0, effects.shield - state.shield);
    state.shield = Math.min(ECONOMY.maxShield, Math.max(state.shield, effects.shield));
    if (up > 0) deltas.shield = up;
  }
  if (effects.shieldCost) {
    state.capital -= effects.shieldCost;
    deltas.capital = (deltas.capital || 0) - effects.shieldCost;
  }
  if (typeof effects.literacy === 'number') {
    const before = state.literacy;
    state.literacy = Math.max(0, Math.min(ECONOMY.literacyMax, state.literacy + effects.literacy));
    if (state.literacy !== before) deltas.literacy = state.literacy - before;
  }
  // Урон: сначала поглощает щит, остаток идёт в капитал
  if (effects.dmg) {
    const absorbRate = ECONOMY.shieldAbsorb[state.shield] || 0;
    const absorbed = Math.round(effects.dmg * absorbRate);
    const hit = effects.dmg - absorbed;
    state.capital -= hit;
    deltas.dmg = -hit;
    deltas.absorbed = absorbed;
  }
  state.capital = Math.round(state.capital);
  return deltas;
}

// Индекс финансовой устойчивости 0..100:
// капитал до 55 очков, защита до 25, грамотность до 20
export function computeIndex(state) {
  const capScore = ECONOMY.indexCapitalPoints * Math.min(1, Math.max(0, state.capital) / ECONOMY.indexCapitalMax);
  const shieldScore = ECONOMY.indexShieldPoints * (state.shield / ECONOMY.maxShield);
  const litScore = ECONOMY.indexLiteracyPoints * (state.literacy / ECONOMY.literacyMax);
  return Math.round(capScore + shieldScore + litScore);
}

// Краткое описание результата для «Поделиться»
export function shareText(state, index, title, place) {
  return `«Стравита: Капитал жизни»: мой индекс финансовой устойчивости — ${index}/100 («${title.name}»), ${place}-е место из 100. Капитал к 65 годам: ${formatMoney(state.capital)} BYN. Проверьте себя!`;
}

export function formatMoney(n) {
  return Math.round(n).toLocaleString('ru-RU');
}
