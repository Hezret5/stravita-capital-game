// Конфигурация игры: бренд, ссылки на продукты «Стравиты», титулы, параметры экономики

export const BRAND = {
  name: 'Стравита',
  site: 'https://stravita.by',
  green: '#009639',
  blue: '#002F6C'
};

// Целевые ссылки (открываются в новой вкладке). Используются на финальном экране и в подсказках
export const LINKS = [
  {
    id: 'contract',
    title: 'Заключить договор онлайн',
    desc: 'Личный кабинет нового клиента',
    url: 'https://newclient.stravita.by/login/?next=/',
    primary: true
  },
  {
    id: 'life',
    title: 'Страхование жизни',
    desc: 'Программы «Свой подход», «Все включено», «Мечтай смелее»',
    url: 'https://stravita.by/programmy-straxovaniya/straxovanie-zhizni/'
  },
  {
    id: 'kids',
    title: 'Детское страхование',
    desc: 'Программа «Для самых маленьких»',
    url: 'https://stravita.by/programmy-straxovaniya/detskoe-straxovanie/'
  },
  {
    id: 'tax',
    title: 'Налоговые льготы',
    desc: 'Возврат подоходного налога за взносы',
    url: 'https://stravita.by/customer-support/tax-exemptions/'
  }
];

// Титулы по индексу финансовой устойчивости
export const TITLES = [
  { min: 0, name: 'Новичок', note: 'Финансовый путь только начинается — и это нормально.' },
  { min: 35, name: 'Осторожный вкладчик', note: 'Вы умеете беречь деньги и не поддаваться соблазнам.' },
  { min: 55, name: 'Стравита-стратег', note: 'Вы думаете на шаг вперёд: защита плюс накопления.' },
  { min: 75, name: 'Мастер длинного горизонта', note: 'Длинный горизонт и дисциплина — ваши надёжные союзники.' },
  { min: 90, name: 'Легенда капитала', note: 'Капитал, защита и грамотность — вы собрали всё воедино!' }
];

// Параметры экономики (сбалансированы для сессии 2–4 минуты).
// Капитал меняется только на суммы, указанные в выбранных вариантах, — без скрытых начислений.
export const ECONOMY = {
  startCapital: 1000,         // стартовый капитал, BYN
  maxShield: 2,               // максимальный уровень щита
  shieldAbsorb: [0, 0.4, 0.7], // доля урона, которую поглощает щит каждого уровня
  literacyMax: 20,
  ageStart: 25,
  ageEnd: 65,
  // Индекс финансовой устойчивости: капитал (55) + защита (25) + грамотность (20) = 100
  indexCapitalMax: 6000,      // капитал, дающий максимум баллов за капитал
  indexCapitalPoints: 55,
  indexShieldPoints: 25,
  indexLiteracyPoints: 20
};

export function titleFor(index) {
  let t = TITLES[0];
  for (const item of TITLES) if (index >= item.min) t = item;
  return t;
}
