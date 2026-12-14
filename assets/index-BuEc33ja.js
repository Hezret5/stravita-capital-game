(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function a(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(n){if(n.ep)return;n.ep=!0;const i=a(n);fetch(n.href,i)}})();const ft=""+new URL("audit-HK7aXvDF.webp",import.meta.url).href,ut=""+new URL("bonus-AUIF8QHM.webp",import.meta.url).href,bt=""+new URL("car-repair-3P9j52AL.webp",import.meta.url).href,mt=""+new URL("illness-B7lu1wZv.webp",import.meta.url).href,gt=""+new URL("invest-CAjVqmHn.webp",import.meta.url).href,yt=""+new URL("life-insurance-CaifERrO.webp",import.meta.url).href,vt=""+new URL("market-drop-DpV-_NWN.webp",import.meta.url).href,xt=""+new URL("myth-cash-DY5640Z5.webp",import.meta.url).href,$t=""+new URL("myth-early-withdraw-g4PN6qfu.webp",import.meta.url).href,kt=""+new URL("myth-only-death-N-u24iDf.webp",import.meta.url).href,wt=""+new URL("myth-pension-50-BlQNWCHB.webp",import.meta.url).href,Mt=""+new URL("myth-taxes-DUmQJpe1.webp",import.meta.url).href,_t=""+new URL("myth-young-DB6mUTz-.webp",import.meta.url).href,Bt=""+new URL("phone-BsZU-AVJ.webp",import.meta.url).href,Nt=""+new URL("promotion-BZknSixS.webp",import.meta.url).href,Lt=""+new URL("start-C4TI6Mb7.webp",import.meta.url).href,St=""+new URL("storm-tsCpcgy4.webp",import.meta.url).href,Yt=""+new URL("vacation-BtBQ8u-r.webp",import.meta.url).href,Z={site:"https://stravita.by"},Y=[{id:"contract",title:"Заключить договор онлайн",desc:"Личный кабинет нового клиента",url:"https://newclient.stravita.by/login/?next=/",primary:!0},{id:"life",title:"Страхование жизни",desc:"Программы «Свой подход», «Все включено», «Мечтай смелее»",url:"https://stravita.by/programmy-straxovaniya/straxovanie-zhizni/"},{id:"kids",title:"Детское страхование",desc:"Программа «Для самых маленьких»",url:"https://stravita.by/programmy-straxovaniya/detskoe-straxovanie/"},{id:"tax",title:"Налоговые льготы",desc:"Возврат подоходного налога за взносы",url:"https://stravita.by/customer-support/tax-exemptions/"}],V=[{min:0,name:"Новичок",note:"Финансовый путь только начинается — и это нормально."},{min:35,name:"Осторожный вкладчик",note:"Вы умеете беречь деньги и не поддаваться соблазнам."},{min:55,name:"Стравита-стратег",note:"Вы думаете на шаг вперёд: защита плюс накопления."},{min:75,name:"Мастер длинного горизонта",note:"Длинный горизонт и дисциплина — ваши надёжные союзники."},{min:90,name:"Легенда капитала",note:"Капитал, защита и грамотность — вы собрали всё воедино!"}],p={startCapital:1e3,maxShield:2,shieldAbsorb:[0,.4,.7],literacyMax:20,ageStart:25,ageEnd:65,indexCapitalMax:6e3,indexCapitalPoints:55,indexShieldPoints:25,indexLiteracyPoints:20};function Et(t){let e=V[0];for(const a of V)t>=a.min&&(e=a);return e}const Ct=[12,15,18,20,21,22,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,40,41,42,42,43,44,44,45,45,46,46,47,47,48,48,49,49,50,50,50,51,51,52,52,52,53,53,53,54,54,54,55,55,55,56,56,56,57,57,57,58,58,58,58,59,59,59,60,60,60,61,61,61,62,62,62,63,63,63,64,64,64,65,65,66,66,67,67,68,69,70,71,73,75,78,82],J=Ct.map((t,e)=>({id:e+1,score:t,name:`Участник №${e+1}`}));function It(t){return 1+J.filter(e=>e.score>t).length}const At=[{id:"start",age:25,icon:"rocket",title:"Ваш финансовый старт",text:"Вам 25, первая работа, зарплата 1 000 BYN. На счёте уже есть первые 1 000 BYN. С какого решения начнёте путь к 65 годам?",options:[{text:"Откладывать 5% зарплаты каждый месяц",effects:{capital:600,literacy:1},tone:"good",feedback:"Отличный старт! За первый год в копилке окажется 600 BYN. Правило «заплати сначала себе» — основа любого капитала."},{text:"Пока тратить всё: молодость одна",effects:{},tone:"neutral",feedback:"Свобода приятна, но капитал не вырос. Посмотрим, как повернётся жизнь!"}]},{id:"illness",age:28,icon:"medkit",title:"Внезапная болезнь",text:"Сильная простуда выбила из колеи на две недели. Врач настаивает на лечении: полный курс — 600 BYN.",options:[{text:"Пройти полный курс лечения",effects:{dmg:600,literacy:1},tone:"good",feedback:"Здоровье — главная инвестиция. Лечение обошлось в 600 BYN."},{text:"Перетерпеть на ногах, денег жалко",effects:{dmg:1400,literacy:-1},tone:"bad",feedback:"Запущенная болезнь обошлась дороже: 1 400 BYN вместо 600. Экономия на здоровье — самая дорогая экономика."}]},{id:"life-insurance",age:29,icon:"shield",title:"Накопительное страхование жизни «Свой подход»",text:"Программа «Стравиты» работает как «2 в 1»: деньги накапливаются с гарантированной доходностью, а страховой щит защищает от неприятностей весь срок договора.",options:[{text:"Базовая защита — взнос 300 BYN",effects:{shield:1,shieldCost:300},tone:"good",feedback:"Щит уровня 1: неприятности больше не бьют по капиталу в полную силу — 40% урона берёт на себя страховка."},{text:"Расширенная защита — взнос 600 BYN",effects:{shield:2,shieldCost:600,literacy:1},tone:"good",feedback:"Щит уровня 2 — надёжная броня: страховка поглощает 70% урона. И это ещё накопления: деньги не исчезают!"},{text:"Пока не нужно, со мной ничего не случится",effects:{},tone:"bad",feedback:"Щит остаётся нулевым: теперь любой урон пойдёт прямо в капитал. Рискованно!"}]},{id:"bonus",age:30,icon:"gift",title:"Премия на работе",text:"Начальник похвалил за проект — премия 1 400 BYN. Куда её направить?",options:[{text:"Отметить как следует — всё потратить",effects:{},tone:"neutral",feedback:"Праздник удался! Правда, капитал не изменился."},{text:"Половину — в накопления",effects:{capital:700},tone:"good",feedback:"Мудрый баланс: 700 BYN пополнили капитал. Вторая половина ушла на приятные мелочи."},{text:"Всю сумму — в накопления",effects:{capital:1400,literacy:1},tone:"good",feedback:"Максимальный результат: капитал вырос на все 1 400 BYN. Деньги останутся работать на вас."}]},{id:"car-repair",age:34,icon:"car",title:"Авто попало в яму",text:"Подвеска не выдержала большую яму во дворе. Ремонт в сервисе — 1 000 BYN.",options:[{text:"Отремонтировать сразу",effects:{dmg:1e3},tone:"good",feedback:"Машина в порядке. Если подключён страховой щит, часть расходов он берёт на себя."},{text:"Взять кредит на ремонт — переплата 400 BYN",effects:{dmg:1400,literacy:-1},tone:"bad",feedback:"Кредит помог починить машину, но переплата составила 400 BYN. Итог — 1 400 BYN расходов."},{text:"Отложить ремонт, ездить аккуратно",effects:{dmg:600,literacy:-1},tone:"bad",feedback:"Сейчас потрачено 600 BYN, но изношенные детали ещё напомнят о себе."}]},{id:"phone",age:36,icon:"phone",title:"Соблазн: новый смартфон",text:"Витрина манит: новейший смартфон за 900 BYN. Старый, в общем-то, ещё работает…",options:[{text:"Купить сразу",effects:{capital:-900},tone:"neutral",feedback:"Телефон ваш! Но капитал уменьшился на 900 BYN — эту сумму можно было отложить."},{text:"Купить в рассрочку — переплата 300 BYN",effects:{capital:-1200,literacy:-1},tone:"bad",feedback:"Рассрочка не бесплатна: с переплатой смартфон обошёлся в 1 200 BYN."},{text:"Дождаться, пока заработаю на него",effects:{literacy:1},tone:"good",feedback:"Сила воли! Спонтанные покупки — главный враг накоплений. Капитал остался при вас."}]},{id:"promotion",age:40,icon:"chart-up",title:"Повышение на работе",text:"Новая должность! Прибавка — 200 BYN в месяц. Как ей распорядиться?",options:[{text:"Откладывать всю прибавку",effects:{capital:2400,literacy:1},tone:"good",feedback:"Так растут состояния: за год отложенная прибавка пополнила капитал на 2 400 BYN."},{text:"Половину откладывать, половину тратить",effects:{capital:1200},tone:"good",feedback:"Разумный компромисс: 1 200 BYN за год пополнили капитал, остальное — на жизнь."},{text:"Тратить прибавку на себя",effects:{},tone:"neutral",feedback:"Приятно! Но капитал не вырос: 2 400 BYN в год уходят мимо накоплений."}]},{id:"vacation",age:46,icon:"palm",title:"Отпуск мечты",text:"Вся семья грезит большим путешествием. Поездка обойдётся в 2 000 BYN. Как поступить?",options:[{text:"Летим сейчас, берём кредит — переплата 600 BYN",effects:{capital:-2600,literacy:-1},tone:"bad",feedback:"Впечатления бесценны, но кредит на отпуск — самый дорогой отпуск в жизни: 2 600 BYN расходов."},{text:"Скопить и поехать скромнее",effects:{capital:-1200,literacy:1},tone:"good",feedback:"Отпуск без долга — вдвойне приятнее. Из капитала ушло 1 200 BYN."},{text:"Перенести поездку: 1 500 BYN останутся в накоплениях",effects:{capital:1500,literacy:2},tone:"good",feedback:"Сильное решение! 1 500 BYN остались в капитале вместо трат и продолжат работать на вас."}]},{id:"storm",age:49,icon:"storm",title:"Ураган повредил дом",text:"Ночью прошёл ураган: сорвана крыша, залит чердак. Оценка ущерба — 1 800 BYN.",options:[{text:"Ремонтировать сразу",effects:{dmg:1800},tone:"good",feedback:"Дом восстановлен. Страховой щит, если он подключён, принял на себя большую часть расходов."},{text:"Ждать помощи от государства",effects:{dmg:2400},tone:"bad",feedback:"Ожидание затянулось, ущерб вырос до 2 400 BYN. Надёжнее рассчитывать на собственную защиту."}]},{id:"invest",age:58,icon:"target",title:"Куда вложить свободные средства?",text:"К 58 годам накопилась приличная сумма. Самое время решить, где она будет работать до пенсии.",options:[{text:"В акции — потенциал выше",effects:{stocks:1,capital:1200},tone:"neutral",feedback:"Акции принесли +1 200 BYN. Но рынок непредсказуем — впереди проверка на прочность!"},{text:"На вклад под проценты",effects:{capital:600,literacy:1},tone:"good",feedback:"Спокойная гавань: гарантированные +600 BYN без ночных новостей о бирже."},{text:"Оставить наличными дома",effects:{capital:-300,literacy:-1},tone:"bad",feedback:"Инфляция медленно «съедает» наличные: покупательная способность 300 BYN растаяла."}]},{id:"market-drop",age:61,icon:"chart-down",title:"Биржа просела на 30%",text:"Мировые рынки штормит: ваш портфель акций заметно подешевел. Продавать или ждать?",condition:t=>t.stocks>0,options:[{text:"Срочно продать всё!",effects:{capital:-2500,stocks:-1,literacy:-1},tone:"bad",feedback:"Убыток зафиксирован: минус 2 500 BYN. Панические продажи — классическая ошибка частного инвестора."},{text:"Переждать шторм",effects:{capital:-1e3,stocks:-1,literacy:1},tone:"good",feedback:"Рынок частично восстановился: удалось потерять только 1 000 BYN. Терпение сберегло большую часть вложений."}]},{id:"audit",age:64,icon:"checklist",title:"Финальный аудит перед пенсией",text:"Один год до пенсии. Самое время навести порядок в договорах и накоплениях.",options:[{text:"Проверить все договоры и выписки",effects:{literacy:2},tone:"good",feedback:"Порядок! Вы точно знаете, на что рассчитывать в пенсии."},{text:"Как-нибудь разберусь потом",effects:{},tone:"neutral",feedback:"Документы ждут своего часа. Лучше встретить пенсию во всеоружии."}]}],Rt=[{id:"myth-cash",age:26,mythTitle:"Миф 1. «Наличка безопаснее»",question:"Друг советует хранить все деньги наличными в банке-копилке дома. Так ли это надёжно?",options:[{text:"Да, наличные — самые надёжные",correct:!1,feedback:"Увы, нет: инфляция каждый год «съедает» часть суммы. Деньги под матрасом не растут."},{text:"Нет, лучше договор с капитализацией",correct:!0,feedback:"Верно! Накопительный договор даёт капитализацию и ежемесячный процент — деньги работают на вас."}],explain:"Наличные обесцениваются из-за инфляции. В договоре накопительного страхования деньги не просто хранятся, а приумножаются за счёт гарантированной доходности."},{id:"myth-only-death",age:32,mythTitle:"Миф 2. «Страхование — только при травме или смерти»",question:"Коллега говорит: страхование жизни нужно только на случай несчастья. Это так?",options:[{text:"Да, выплаты только при несчастном случае",correct:!1,feedback:"Это устаревшее представление: современное страхование жизни работает и на вас."},{text:"Нет, это «2 в 1»: накопление и защита",correct:!0,feedback:"Точно! Это «2 в 1»: накопления с гарантированной доходностью плюс страховая защита весь срок договора."}],explain:"Накопительное страхование жизни — продукт «2 в 1»: если ничего не случится, вы получаете накопленную сумму, а если случится — страховую выплату. Деньги не «сгорают»."},{id:"myth-young",age:38,mythTitle:"Миф 3. «Я молодой, мне страховка не нужна»",question:"Младший брат говорит: «Мне 25, копить на пенсию рано. Начну лет в 45». Что ему ответить?",options:[{text:"Согласиться: рано думать о пенсии",correct:!1,feedback:"За 20 лет вместо 40 лет накопится в разы меньше — сложный процент не успеет поработать."},{text:"Начинать раньше — платить меньше",correct:!0,feedback:"Верно! Чем раньше начинаешь, тем меньше взнос при той же сумме — работает сложный процент."}],explain:"Главный союзник накоплений — время. Начав в 25, вы платите гораздо меньше за тот же результат, чем начав в 45: проценты начисляются на проценты."},{id:"myth-early-withdraw",age:43,mythTitle:"Миф 4. «Досрочно заберу — верну всё»",question:"Пришлось подумать о досрочном расторжении договора накопительного страхования. Что вернут?",options:[{text:"Всё, что я внёс, до последней копейки",correct:!1,feedback:"Нет: выкупная сумма меньше внесённых взносов, а налоговый вычет придётся вернуть государству."},{text:"Меньше взносов — расторжение невыгодно",correct:!0,feedback:"Верно! Досрочное расторжение — это потери: выкупная сумма меньше взносов, плюс возврат налогового вычета."}],explain:"Договор рассчитан на длинный срок. При досрочном расторжении выплачивается выкупная сумма — она меньше внесённых взносов, а полученный налоговый вычет возвращается государству. Поэтому важно выбрать комфортный взнос заранее."},{id:"myth-taxes",age:52,mythTitle:"Миф 5. «Налоги всё съедят»",question:"Знакомый уверен: с выплат по страховке государство заберёт почти всё. Так ли это?",options:[{text:"Да, выплаты сильно облагаются налогом",correct:!1,feedback:"На самом деле всё наоборот: страховые выплаты освобождены от подоходного налога."},{text:"Нет: взносы и выплаты не облагаются",correct:!0,feedback:"Верно! Взносы, выплаты и страховой бонус не облагаются подоходным налогом — более того, за взносы возвращают вычет."}],explain:"Взносы, страховые выплаты и бонус не облагаются подоходным налогом. А ещё часть внесённых взносов можно вернуть через налоговый вычет — до сотен рублей в год."},{id:"myth-pension-50",age:55,mythTitle:"Миф 6. «Пенсия — вопрос после 50»",question:"Дядя Петя в 52 года впервые серьёзно задумался о накоплениях к пенсии. Не поздно ли начинать?",options:[{text:"Нет, только после 50 о пенсии и думать стоит",correct:!1,feedback:"Даже с 52 лет накопится заметно меньше: не хватает главного — длинного горизонта."},{text:"Выгоднее начинать в 25–35 лет",correct:!0,feedback:"Верно! Чем длиннее горизонт, тем сильнее работает сложный процент — начинать лучше в 25–35 лет."}],explain:"Чем длиннее горизонт, тем сильнее работает сложный процент: один и тот же регулярный взнос в 25 и в 50 лет даёт к пенсии суммы, отличающиеся в разы."}];function Tt(){return{age:p.ageStart,capital:p.startCapital,shield:0,literacy:0,stocks:0,cardIndex:0,mythResults:{},history:[{age:p.ageStart,capital:p.startCapital}],startedAt:Date.now()}}function Ft(){return[...At.map(e=>({...e,kind:"event"})),...Rt.map(e=>({id:e.id,age:e.age,icon:"bulb",kind:"myth",title:e.mythTitle,question:e.question,options:e.options,explain:e.explain}))].sort((e,a)=>e.age-a.age)}function z(t,e){t.age=e}function X(t,e={}){const a={};if(e.capital&&(t.capital+=e.capital,a.capital=(a.capital||0)+e.capital),e.stocks&&(t.stocks+=e.stocks),e.shield){const s=Math.max(0,e.shield-t.shield);t.shield=Math.min(p.maxShield,Math.max(t.shield,e.shield)),s>0&&(a.shield=s)}if(e.shieldCost&&(t.capital-=e.shieldCost,a.capital=(a.capital||0)-e.shieldCost),typeof e.literacy=="number"){const s=t.literacy;t.literacy=Math.max(0,Math.min(p.literacyMax,t.literacy+e.literacy)),t.literacy!==s&&(a.literacy=t.literacy-s)}if(e.dmg){const s=p.shieldAbsorb[t.shield]||0,n=Math.round(e.dmg*s),i=e.dmg-n;t.capital-=i,a.dmg=-i,a.absorbed=n}return t.capital=Math.round(t.capital),a}function Ut(t){const e=p.indexCapitalPoints*Math.min(1,Math.max(0,t.capital)/p.indexCapitalMax),a=p.indexShieldPoints*(t.shield/p.maxShield),s=p.indexLiteracyPoints*(t.literacy/p.literacyMax);return Math.round(e+a+s)}function Ot(t,e,a,s){return`«Стравита: Капитал жизни»: мой индекс финансовой устойчивости — ${e}/100 («${a.name}»), ${s}-е место из 100. Капитал к 65 годам: ${$(t.capital)} BYN. Проверьте себя!`}function $(t){return Math.round(t).toLocaleString("ru-RU")}const E="stravita-save-v2",Q="stravita-stats-v1";function C(t){try{localStorage.setItem(E,JSON.stringify(t))}catch{}}function L(){try{const t=localStorage.getItem(E);return t?JSON.parse(t):null}catch{return null}}function W(){try{localStorage.removeItem(E)}catch{}}function I(){try{return JSON.parse(localStorage.getItem(Q))||{started:0,completed:0,ctaClicks:0}}catch{return{started:0,completed:0,ctaClicks:0}}}function A(t){try{localStorage.setItem(Q,JSON.stringify(t))}catch{}}function Ht(){const t=I();t.started+=1,A(t)}function qt(){const t=I();t.completed+=1,A(t)}function Gt(){const t=I();t.ctaClicks+=1,A(t)}const d=(t,e="")=>`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${e}>${t}</svg>`,K={rocket:d('<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>'),piggy:d('<path d="M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2h0V5z"/><path d="M2 9v1c0 1.1.9 2 2 2h1"/><circle cx="16" cy="11" r="0.5" fill="currentColor"/>'),medkit:d('<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M12 11v6"/><path d="M9 14h6"/>'),shield:d('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>'),gift:d('<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/>'),car:d('<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>'),phone:d('<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>'),"chart-up":d('<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="m7 14 4-4 4 4 5-5"/><path d="M17 9h3v3"/>'),"chart-down":d('<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="m7 10 4 4 4-4 5 5"/><path d="M17 15h3v-3"/>'),palm:d('<path d="M13 8c1.5-2 4-3 6-2"/><path d="M13 8c2-1.5 5-1 6 1"/><path d="M13 8c-2-1.5-5-1-6 1"/><path d="M13 8c-.5-2.5-2.5-4.5-5-4"/><path d="M13 8v13"/><path d="M9 21h8"/>'),storm:d('<path d="M17.5 17a4.5 4.5 0 1 0-.9-8.9 6 6 0 0 0-11.5 1.6A4 4 0 0 0 6 17.5"/><path d="M13 12l-3 5h4l-3 5"/>'),target:d('<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>'),checklist:d('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="m8 8 1.5 1.5L12.5 6"/><path d="M15 9h1"/><path d="m8 15 1.5 1.5L12.5 13"/><path d="M15 16h1"/>'),bulb:d('<path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/>'),wallet:d('<path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/>'),coins:d('<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>'),book:d('<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>'),share:d('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98"/><path d="m15.41 6.51-6.82 3.98"/>'),external:d('<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>'),play:d('<polygon points="6 3 20 12 6 21 6 3"/>'),refresh:d('<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>'),arrowUp:d('<path d="M12 19V5"/><path d="m5 12 7-7 7 7"/>'),arrowDown:d('<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>'),shieldPlus:d('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v6"/><path d="M9 11h6"/>'),award:d('<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>'),crown:d('<path d="M2 8l4 4 6-8 6 8 4-4v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z"/>'),arrowRight:d('<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>'),calendar:d('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>'),check:d('<path d="M20 6 9 17l-5-5"/>'),lock:d('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),sparkles:d('<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>'),clock:d('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'),x:d('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'),info:d('<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>')};function c(t){return K[t]||K.target}const R=document.getElementById("app"),f=Ft(),tt=f.filter(t=>t.kind==="myth").length,Dt=["А","Б","В","Г"],Pt=Object.assign({"./assets/cards/audit.webp":ft,"./assets/cards/bonus.webp":ut,"./assets/cards/car-repair.webp":bt,"./assets/cards/illness.webp":mt,"./assets/cards/invest.webp":gt,"./assets/cards/life-insurance.webp":yt,"./assets/cards/market-drop.webp":vt,"./assets/cards/myth-cash.webp":xt,"./assets/cards/myth-early-withdraw.webp":$t,"./assets/cards/myth-only-death.webp":kt,"./assets/cards/myth-pension-50.webp":wt,"./assets/cards/myth-taxes.webp":Mt,"./assets/cards/myth-young.webp":_t,"./assets/cards/phone.webp":Bt,"./assets/cards/promotion.webp":Nt,"./assets/cards/start.webp":Lt,"./assets/cards/storm.webp":St,"./assets/cards/vacation.webp":Yt});function T(t){return Pt[`./assets/cards/${t}.webp`]||""}const jt={"life-insurance":"life","myth-cash":"life","myth-only-death":"life","myth-young":"life","myth-pension-50":"life","myth-early-withdraw":"tax","myth-taxes":"tax"};let r=null,g="card",m=null;function F(t){return $(t).replace("-","−")}function S(t){return`${t>0?"+":"−"}${$(Math.abs(t))}`}function U(t){const e=t%10,a=t%100;return e===1&&a!==11?"год":e>=2&&e<=4&&!(a>=12&&a<=14)?"года":"лет"}const Vt=`<svg class="logo-svg" viewBox="0 0 40 40" fill="none" aria-hidden="true">
  <defs>
    <linearGradient id="lgGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
      <stop stop-color="#00B34A"/><stop offset="1" stop-color="#00802F"/>
    </linearGradient>
  </defs>
  <rect width="40" height="40" rx="12" fill="url(#lgGrad)"/>
  <path d="M11 27 17.5 20l4 3.4L28.5 14" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M23.5 14h5v5" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="11" cy="27" r="2.4" fill="#B9F6CE"/>
</svg>`;function et(t="start"){return`<div class="bg-fx bg-${t}" aria-hidden="true">
    <span class="orb orb-a"></span>
    <span class="orb orb-b"></span>
    <span class="orb orb-c"></span>
    <span class="grid-glow"></span>
    <svg class="bg-chart" viewBox="0 0 400 220" preserveAspectRatio="none">
      <path class="bg-chart-line" pathLength="1" d="M0 186 C 60 180, 90 150, 140 152 S 220 104, 268 92 S 350 44, 400 28"/>
      <path class="bg-chart-line ghost" pathLength="1" d="M0 204 C 70 198, 110 178, 160 172 S 250 140, 300 118 S 365 82, 400 70"/>
    </svg>
    ${(t==="start"?["c1","c2","c3","c4","c5","c6"]:["c2","c4","c6"]).map(a=>`<span class="coin ${a}"></span>`).join("")}
  </div>`}function O(t=!1){return`<header class="topbar">
    <div class="brand">
      <span class="brand-mark">${Vt}</span>
      <span class="brand-text"><b>Стравита</b><span>Капитал жизни</span></span>
    </div>
    ${t?`<a class="topbar-link" href="${Z.site}" target="_blank" rel="noopener" data-cta="1">stravita.by ${c("external")}</a>`:""}
  </header>`}function at(){return`<footer class="site-footer">
    <span>© ${new Date().getFullYear()} ЗАО «Стравита»</span>
    <a href="${Z.site}" target="_blank" rel="noopener" data-cta="1">stravita.by ${c("external")}</a>
  </footer>`}function H(){document.querySelectorAll("[data-cta]").forEach(t=>{t.dataset.ctaBound||(t.dataset.ctaBound="1",t.addEventListener("click",()=>Gt()))})}function st({title:t,text:e,okLabel:a="Да",cancelLabel:s="Отмена"}){return new Promise(n=>{const i=document.createElement("div");i.className="confirm-pop",i.innerHTML=`<div class="confirm-box" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
      <h3 id="confirm-title">${t}</h3>
      <p>${e}</p>
      <div class="confirm-actions">
        <button class="btn btn-ghost" type="button" data-c="0">${s}</button>
        <button class="btn btn-danger" type="button" data-c="1">${a}</button>
      </div>
    </div>`;const o=h=>{h.key==="Escape"&&l(!1)},l=h=>{i.remove(),document.removeEventListener("keydown",o),n(h)};i.addEventListener("click",h=>{h.target===i&&l(!1);const u=h.target.closest("[data-c]");u&&l(u.dataset.c==="1")}),document.addEventListener("keydown",o),document.body.appendChild(i);const b=i.querySelector('[data-c="1"]');b&&b.focus()})}function _(t){document.querySelectorAll(".toast").forEach(a=>a.remove());const e=document.createElement("div");e.className="toast",e.setAttribute("role","status"),e.textContent=t,document.body.appendChild(e),requestAnimationFrame(()=>e.classList.add("show")),setTimeout(()=>{e.classList.remove("show"),setTimeout(()=>e.remove(),260)},2600)}function nt(){const t=L(),e=!!(t&&typeof t.capital=="number"&&Array.isArray(t.history)),a=e?`<button class="btn btn-primary btn-lg btn-shine" id="btn-continue" type="button">
        <span class="btn-ico">${c("play")}</span>
        <span class="btn-text"><b>Продолжить игру</b><small>Возраст ${t.age} ${U(t.age)} · капитал ${F(t.capital)} BYN</small></span>
        ${c("arrowRight")}
      </button>`:`<button class="btn btn-primary btn-lg btn-shine" id="btn-start" type="button">
        <span class="btn-ico">${c("play")}</span>
        <span class="btn-text"><b>Начать игру</b><small>25 → 65 лет · примерно 3 минуты</small></span>
        ${c("arrowRight")}
      </button>`,s=e?`<button class="btn btn-hero-ghost btn-lg" id="btn-start" type="button">${c("refresh")} Начать заново</button>`:"";R.innerHTML=`<div class="screen start-screen">
    ${et("start")}
    <div class="screen-content">
      ${O(!0)}
      <main class="start-body">
        <section class="start-hero">
          <div class="hero-art">
            <img src="${T("start")}" alt="Молодой человек поднимается по ступеням к финансовой цели" width="768" height="432" decoding="async" fetchpriority="high">
            <span class="art-float art-float-a">${c("wallet")} +600 BYN</span>
            <span class="art-float art-float-b">${c("shield")} Защита 2/2</span>
          </div>
          <p class="hero-kicker">${c("sparkles")} Финансовая игра от «Стравиты»</p>
          <h1 class="game-title">Капитал <em>жизни</em></h1>
          <p class="start-sub">Проживите 40 лет за 3 минуты: принимайте финансовые решения, копите капитал, подключайте защиту и развеивайте мифы о деньгах.</p>
          <div class="hero-chips">
            <span class="hero-chip">${c("calendar")} 25 → 65 лет</span>
            <span class="hero-chip">${c("clock")} ≈ 3 минуты</span>
            <span class="hero-chip">${c("bulb")} 6 мифов</span>
          </div>
        </section>

        <section class="start-panel">
          <ul class="start-features">
            <li>
              <span class="feature-ico">${c("wallet")}</span>
              <div><b>Честный капитал</b><span>Написано «+700 BYN» — значит, капитал вырастет ровно на 700.</span></div>
            </li>
            <li>
              <span class="feature-ico blue">${c("shield")}</span>
              <div><b>Страховой щит</b><span>Защита сама берёт на себя до 70% неожиданных расходов.</span></div>
            </li>
            <li>
              <span class="feature-ico gold">${c("book")}</span>
              <div><b>6 мифов о деньгах</b><span>Верные ответы приносят очки финансовой грамотности.</span></div>
            </li>
          </ul>
        </section>

        <div class="start-actions">${a}${s}</div>
        <p class="start-note">${c("lock")} Прогресс хранится только в вашем браузере. Без регистрации и сбора персональных данных.</p>
        ${at()}
      </main>
    </div>
  </div>`;const n=document.getElementById("btn-start");n&&n.addEventListener("click",async()=>{L()&&!await st({title:"Начать новую игру?",text:"Текущий прогресс будет потерян.",okLabel:"Начать заново",cancelLabel:"Остаться"})||q(!0)});const i=document.getElementById("btn-continue");i&&i.addEventListener("click",()=>{const o=L();if(!o){nt();return}r=o,g="card",m=null,B()}),H()}function q(t=!0){r=Tt(),g="card",m=null,W(),C(r),t&&Ht(),B()}function zt(){let t=r.cardIndex;for(;t<f.length&&f[t].condition&&!f[t].condition(r);)t++;return t}function it(){let t=r.cardIndex+1;for(;t<f.length&&f[t].condition&&!f[t].condition(r);)t++;return t}function Xt(){if(g==="feedback")return f[r.cardIndex]||null;const t=zt();return r.cardIndex=t,f[t]||null}function Kt(t){const e=f.filter(s=>!s.condition||s.condition(r)||s.id===t.id),a=e.findIndex(s=>s.id===t.id);return{cardNumber:(a>=0?a:0)+1,total:e.length}}function Zt(){f.slice(r.cardIndex+1,r.cardIndex+4).forEach(t=>{if(t.condition&&!t.condition(r))return;const e=T(t.id);if(e){const a=new Image;a.src=e}})}function ct(t,e="hud",a="Динамика капитала"){const l=t.length?t.map(y=>y.capital):[r.capital];l.length===1&&l.push(l[0]);const b=Math.min(...l),h=Math.max(...l),u=Math.min(b,0),k=(h===u?u+1:h)-u||1,rt=(320-8*2)/(l.length-1),N=y=>8+y*rt,w=y=>10+(72-10*2)*(1-(y-u)/k),G=l.map((y,j)=>`${j?"L":"M"}${N(j).toFixed(1)} ${w(y).toFixed(1)}`).join(" "),D=(72-10/2).toFixed(1),lt=`${G} L${N(l.length-1).toFixed(1)} ${D} L8 ${D} Z`,P=e==="hud"?"sgHud":"sgFinal",M=e==="hud"?"#5EE89A":"#009639",dt=u<0?`<line x1="8" x2="312" y1="${w(0).toFixed(1)}" y2="${w(0).toFixed(1)}" class="spark-zero"/>`:"",pt=N(l.length-1).toFixed(1),ht=w(l[l.length-1]).toFixed(1);return`<svg class="spark spark-${e}" viewBox="0 0 320 72" preserveAspectRatio="none" role="img" aria-label="${a}">
    <defs>
      <linearGradient id="${P}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${M}" stop-opacity=".4"/>
        <stop offset="100%" stop-color="${M}" stop-opacity="0"/>
      </linearGradient>
    </defs>
    ${dt}
    <path d="${lt}" fill="url(#${P})"/>
    <path d="${G}" class="spark-line" fill="none" stroke="${M}"/>
    <circle cx="${pt}" cy="${ht}" r="3" fill="${M}"/>
  </svg>`}function Jt(t,e){const a=r,s=e?Math.round(t/e*100):0,n=Array.from({length:p.maxShield},(i,o)=>`<span class="dot${o<a.shield?" on":""}"></span>`).join("");return`<section class="hud" aria-label="Ваш прогресс">
    <div class="hud-top">
      <span class="age-pill">${c("calendar")} <b>${a.age}</b> ${U(a.age)}</span>
      <div class="hud-progress">
        <div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="${e}" aria-valuenow="${t}" aria-label="Пройдено карточек"><i style="width:${s}%"></i></div>
        <span class="hud-count">Карточка ${t} из ${e}</span>
      </div>
      <button class="btn-icon" id="btn-reset" type="button" aria-label="Начать заново" title="Начать заново">${c("refresh")}</button>
    </div>
    <div class="hud-stats">
      <div class="stat stat-capital${a.capital<0?" neg":""}">
        <div class="stat-head"><span class="stat-label">${c("wallet")} Капитал</span><i class="stat-cur">BYN</i></div>
        <div class="stat-value">${F(a.capital)}</div>
        ${ct(a.history,"hud")}
      </div>
      <div class="stat stat-mini">
        <span class="stat-ico blue">${c("shield")}</span>
        <div class="stat-mini-body">
          <span class="stat-mini-label">Защита</span>
          <span class="stat-mini-row"><b>${a.shield}/${p.maxShield}</b><span class="dots" aria-hidden="true">${n}</span></span>
        </div>
      </div>
      <div class="stat stat-mini">
        <span class="stat-ico gold">${c("book")}</span>
        <div class="stat-mini-body">
          <span class="stat-mini-label">Грамотность</span>
          <span class="stat-mini-row"><b>${a.literacy}<i>/${p.literacyMax}</i></b></span>
        </div>
      </div>
    </div>
  </section>`}function Qt(t={}){const e=[];let a=0;t.capital&&(a+=t.capital),t.shieldCost&&(a-=t.shieldCost);let s=0;if(t.dmg){const o=p.shieldAbsorb[r.shield]||0;s=Math.round(t.dmg*o),a-=t.dmg-s}const n=a>0?"up":a<0?"down":"flat",i=a===0?"0 BYN":`${a>0?"+":"−"}${$(Math.abs(a))} BYN`;if(e.push(`<span class="eff ${n}">${i}</span>`),s>0&&e.push(`<span class="eff shield">${c("shield")} щит покроет ${$(s)} BYN</span>`),t.shield){const o=Math.min(p.maxShield,t.shield);e.push(`<span class="eff shield">${c("shield")} защита ${o}/${p.maxShield}</span>`)}return e.join("")}function Wt(t,e,a){return`<button class="btn option" type="button" data-opt="${e}" style="animation-delay:${90+e*70}ms">
    <span class="opt-key">${Dt[e]||e+1}</span>
    <span class="opt-body">
      <span class="opt-text">${t.text}</span>
      ${a?"":`<span class="opt-effects">${Qt(t.effects)}</span>`}
    </span>
    <span class="opt-arrow">${c("arrowRight")}</span>
  </button>`}function x(t,e){return`<span class="chip ${t}">${e}</span>`}function te(t={}){const e=[];return t.capital&&e.push(x(t.capital>0?"up":"down",`Капитал ${S(t.capital)} BYN`)),t.dmg&&e.push(x("down",`Урон ${S(t.dmg)} BYN`)),t.absorbed&&e.push(x("shield",`${c("shield")} Щит поглотил ${$(t.absorbed)} BYN`)),t.shield&&e.push(x("shield",`${c("shield")} Защита +${t.shield}`)),t.literacy&&e.push(x(t.literacy>0?"lit":"down",`Грамотность ${S(t.literacy)}`)),e.length||e.push(x("flat","Без изменений")),`<div class="chips">${e.join("")}</div>`}function ee(t){const e=Y.find(a=>a.id===jt[t]);return e?`<a class="ctx-link" href="${e.url}" target="_blank" rel="noopener" data-cta="1">
    <span class="ctx-ico">${c("external")}</span>
    <span class="ctx-body"><b>${e.title}</b><span>${e.desc}</span></span>
    ${c("arrowRight")}
  </a>`:""}function ae(t){const e=t.kind==="myth",a=t.options[m.index];let s,n,i="";if(e)s=m.ok?"Миф развеян!":"Миф оказался хитрее",n=a.feedback,i=`<p class="fb-explain">${t.explain}</p>`;else{const h=m.tone;s=h==="good"?"Отличное решение":h==="bad"?"Не самый лучший выбор":"Решение принято",n=a.feedback}const o=m.tone||"neutral",l=o==="good"?"check":o==="bad"?"x":"info",b=it()<f.length?"Следующая карточка":"Показать результат";return`<div class="feedback tone-${o}">
    <div class="verdict" role="status">
      <span class="verdict-ico">${c(l)}</span>
      <span class="verdict-title">${s}</span>
    </div>
    ${te(m.deltas)}
    <p class="fb-text">${n}</p>
    ${i}
    ${ee(t.id)}
    <button class="btn btn-primary btn-lg btn-next" id="btn-next" type="button">${b} ${c("arrowRight")}</button>
  </div>`}function se(t){const e=t.kind==="myth",a=e?f.slice(0,r.cardIndex+1).filter(o=>o.kind==="myth").length:0,s=T(t.id),n=e?`Миф ${a} из ${tt}`:`Событие · ${t.age} ${U(t.age)}`,i=g==="feedback"?ae(t):`<p class="event-text${e?" is-question":""}">${e?t.question:t.text}</p>
       <div class="options">${t.options.map((o,l)=>Wt(o,l,e)).join("")}</div>`;return`<article class="event-card ${e?"is-myth":"is-event"} phase-${g}">
    <div class="card-media">
      ${s?`<img class="card-img" src="${s}" alt="" width="768" height="432" decoding="async" fetchpriority="high">`:""}
      <div class="card-media-shade"></div>
      <span class="card-kind">${e?c("bulb"):""}${n}</span>
      <span class="event-icon">${c(t.icon)}</span>
    </div>
    <div class="card-body">
      <h2 class="event-title">${t.title}</h2>
      ${i}
    </div>
  </article>`}function B(){const t=Xt();if(!t){ot();return}const{cardNumber:e,total:a}=Kt(t);R.innerHTML=`<div class="screen game-screen">
    ${O(!1)}
    ${Jt(e,a)}
    <main class="card-zone">
      ${se(t)}
    </main>
  </div>`,ce(t),Zt()}function ne(t,e){const a=t.options[e];let s;if(t.kind==="myth"){const n=!!a.correct;r.mythResults[t.id]=n?1:0,s=X(r,{literacy:n?2:0}),m={index:e,ok:n,tone:n?"good":"bad",deltas:s}}else{s=X(r,a.effects||{});const n=a.tone||"neutral";m={index:e,ok:n!=="bad",tone:n,deltas:s}}r.history.push({age:r.age,capital:r.capital}),C(r),g="feedback",B()}function ie(){const t=it();if(t>=f.length){z(r,p.ageEnd),ot();return}r.cardIndex=t,z(r,f[t].age),g="card",m=null,C(r),B()}function ce(t){const e=document.getElementById("btn-reset");if(e&&e.addEventListener("click",async()=>{await st({title:"Начать заново?",text:"Текущий прогресс будет потерян.",okLabel:"Да, заново",cancelLabel:"Остаться"})&&q(!1)}),g==="card")document.querySelectorAll(".option").forEach(a=>{a.addEventListener("click",()=>ne(t,Number(a.dataset.opt)))});else{const a=document.getElementById("btn-next");a&&a.addEventListener("click",ie)}H()}function oe(t){const a=2*Math.PI*52,s=a*(1-t/100);return`<div class="gauge-wrap">
    <svg class="gauge" viewBox="0 0 128 128" role="img" aria-label="Индекс финансовой устойчивости ${t} из 100">
      <defs>
        <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#009639"/>
          <stop offset="55%" stop-color="#21C46A"/>
          <stop offset="100%" stop-color="#8CEBAA"/>
        </linearGradient>
      </defs>
      <circle cx="64" cy="64" r="52" class="gauge-track"/>
      <circle cx="64" cy="64" r="52" class="gauge-arc" id="gauge-arc" stroke-dasharray="${a.toFixed(1)}" stroke-dashoffset="${a.toFixed(1)}" data-off="${s.toFixed(1)}" transform="rotate(-90 64 64)"/>
    </svg>
    <div class="gauge-center"><b id="gauge-num">0</b><span>из 100</span></div>
  </div>`}function re(t){const e=document.getElementById("gauge-num"),a=document.getElementById("gauge-arc");if(!e||!a)return;const s=Number(a.dataset.off||0),n=Number(a.getAttribute("stroke-dasharray")||327);if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches){a.style.strokeDashoffset=String(s),e.textContent=String(t);return}const o=1e3,l=performance.now(),b=u=>1-Math.pow(1-u,3),h=u=>{const v=Math.min(1,(u-l)/o),k=b(v);a.style.strokeDashoffset=String(n-(n-s)*k),e.textContent=String(Math.round(t*k)),v<1?requestAnimationFrame(h):(a.style.strokeDashoffset=String(s),e.textContent=String(t))};requestAnimationFrame(h)}function le(t,e){const a=[...J].sort((o,l)=>l.score-o.score),s=Math.max(1,t-2),n=Math.min(100,t+2),i=[];for(let o=s;o<=n;o++){const l=o===t;let b,h;if(l)b="Вы",h=e;else{const u=o<t?o-1:o-2,v=a[Math.min(a.length-1,Math.max(0,u))];b=v.name,h=v.score}i.push(`<div class="rating-row${l?" me":""}">
      <span class="r-place">${o}</span>
      <span class="r-name">${b}</span>
      <span class="r-score"><b>${h}</b><i>/100</i></span>
    </div>`)}return`<div class="rating-list">${i.join("")}</div>`}function ot(){W(),qt();const t=Ut(r),e=It(t),a=Et(t),s=Object.values(r.mythResults).filter(Boolean).length,n=t>=90?"crown":t>=75?"award":t>=55?"target":t>=35?"shield":"rocket",i=Y.find(l=>l.primary),o=Y.filter(l=>!l.primary);R.innerHTML=`<div class="screen final-screen">
    ${et("final")}
    <div class="screen-content">
      ${O(!1)}
      <main class="final-body">
        <section class="final-hero">
          <span class="final-kicker">${c("sparkles")} Ваш результат к 65 годам</span>
          <div class="tier-ico">${c(n)}</div>
          <h1 class="final-title">${a.name}</h1>
          <p class="final-note">${a.note}</p>
        </section>

        <section class="final-gauge-card">
          ${oe(t)}
          <div class="gauge-caption">
            <b>Индекс финансовой устойчивости</b>
            <span>капитал 55 · защита 25 · грамотность 20</span>
          </div>
        </section>

        <section class="final-stats">
          <div class="fstat${r.capital<0?" neg":""}">
            <span class="fstat-top"><span class="fstat-ico">${c("wallet")}</span><span class="fstat-label">Итоговый капитал</span></span>
            <b class="fstat-value">${F(r.capital)} <i>BYN</i></b>
          </div>
          <div class="fstat">
            <span class="fstat-top"><span class="fstat-ico">${c("shield")}</span><span class="fstat-label">Защита</span></span>
            <b class="fstat-value">${r.shield}<i>/${p.maxShield}</i></b>
          </div>
          <div class="fstat">
            <span class="fstat-top"><span class="fstat-ico">${c("book")}</span><span class="fstat-label">Грамотность</span></span>
            <b class="fstat-value">${r.literacy}<i>/${p.literacyMax}</i></b>
          </div>
          <div class="fstat">
            <span class="fstat-top"><span class="fstat-ico">${c("bulb")}</span><span class="fstat-label">Мифов разобрано</span></span>
            <b class="fstat-value">${s}<i>/${tt}</i></b>
          </div>
        </section>

        <section class="panel spark-panel">
          <div class="panel-head"><span class="panel-title">Динамика капитала</span><span class="panel-hint">25 → 65 лет</span></div>
          ${ct(r.history,"final")}
        </section>

        <section class="panel rating-panel">
          <div class="panel-head"><span class="panel-title">Рейтинг участников</span><span class="panel-hint">${e}-е место из 100</span></div>
          ${le(e,t)}
        </section>

        <button class="btn btn-ghost btn-lg btn-share" id="btn-share" type="button">${c("share")} Поделиться результатом</button>

        <section class="cta-block">
          <div class="cta-glow" aria-hidden="true"></div>
          <div class="cta-head">
            <span class="cta-kicker">${c("sparkles")} Теперь — по-настоящему</span>
            <h2 class="cta-title">Ваша реальная «Капитал жизни» начинается здесь</h2>
            <p class="cta-note">В игре вы увидели, как работают накопления и защита. В «Стравите» это делают реальные программы — с гарантированной доходностью и страховкой.</p>
          </div>
          <a class="btn btn-primary btn-lg btn-shine cta-primary" href="${i.url}" target="_blank" rel="noopener" data-cta="1">
            <span class="btn-ico">${c("external")}</span>
            <span class="btn-text"><b>${i.title}</b><small>${i.desc}</small></span>
            ${c("arrowRight")}
          </a>
          <div class="links-grid">
            ${o.map(l=>`<a class="link-card" href="${l.url}" target="_blank" rel="noopener" data-cta="1">
              <span class="link-card-body"><b>${l.title}</b><span>${l.desc}</span></span>
              ${c("arrowRight")}
            </a>`).join("")}
          </div>
        </section>

        <button class="btn btn-ghost btn-lg btn-again" id="btn-again" type="button">${c("refresh")} Сыграть ещё раз</button>
        ${at()}
      </main>
    </div>
  </div>`,de(t,a,e),re(t)}function de(t,e,a){const s=document.getElementById("btn-share");s&&s.addEventListener("click",async()=>{const i=Ot(r,t,e,a);try{if(window.AndroidBridge&&typeof window.AndroidBridge.share=="function"){window.AndroidBridge.share(i);return}if(navigator.share){await navigator.share({title:"Стравита: Капитал жизни",text:i});return}if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(i),_("Результат скопирован — поделитесь с друзьями!");return}_("Не удалось скопировать результат")}catch(o){if(o&&o.name==="AbortError")return;try{await navigator.clipboard.writeText(i),_("Результат скопирован — поделитесь с друзьями!")}catch{_("Не удалось скопировать результат")}}});const n=document.getElementById("btn-again");n&&n.addEventListener("click",()=>q(!0)),H()}nt();
