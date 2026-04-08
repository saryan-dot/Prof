'use strict';

/* =====================================================================
   DATA
   ===================================================================== */

const CATEGORIES = {
  tech:     { label: 'Технологии',    color: '#6C63FF' },
  science:  { label: 'Наука',         color: '#22d3a5' },
  business: { label: 'Бизнес',        color: '#f59e0b' },
  creative: { label: 'Творчество',    color: '#f472b6' },
  social:   { label: 'Люди и общество', color: '#34d399' },
  nature:   { label: 'Природа',       color: '#6ee7b7' },
  craft:    { label: 'Ручной труд',   color: '#fb923c' },
};

const QUESTIONS = [
  {
    id: 1,
    category: 'Технологии',
    text: 'Тебе нравится разбираться в том, как работают устройства или программы?',
    options: [
      { text: 'Да, это захватывает',     scores: { tech: 3 } },
      { text: 'Иногда интересно',        scores: { tech: 1 } },
      { text: 'Только если нужно',       scores: { craft: 1 } },
      { text: 'Нет, не моё',             scores: { creative: 1 } },
    ],
  },
  {
    id: 2,
    category: 'Наука',
    text: 'Ты любишь проводить эксперименты или искать причины явлений?',
    options: [
      { text: 'Обожаю исследовать',      scores: { science: 3 } },
      { text: 'Да, если тема интересна', scores: { science: 2 } },
      { text: 'Лучше готовые ответы',    scores: { business: 1 } },
      { text: 'Предпочту практику',      scores: { craft: 2 } },
    ],
  },
  {
    id: 3,
    category: 'Общение',
    text: 'Как ты относишься к работе с людьми — клиентами, учениками, пациентами?',
    options: [
      { text: 'Это моя сильная сторона', scores: { social: 3 } },
      { text: 'Нравится, когда уместно', scores: { social: 2, business: 1 } },
      { text: 'Могу, но не любимое',     scores: { tech: 1 } },
      { text: 'Предпочту работу один',   scores: { science: 1, craft: 1 } },
    ],
  },
  {
    id: 4,
    category: 'Творчество',
    text: 'Тебе нравится создавать что-то новое — рисовать, писать, придумывать?',
    options: [
      { text: 'Это то, чем я дышу',      scores: { creative: 3 } },
      { text: 'Иногда люблю',            scores: { creative: 2 } },
      { text: 'Только в рамках задачи',  scores: { tech: 1, business: 1 } },
      { text: 'Предпочту точные задачи', scores: { science: 2 } },
    ],
  },
  {
    id: 5,
    category: 'Бизнес',
    text: 'Ты когда-нибудь мечтал открыть своё дело или управлять командой?',
    options: [
      { text: 'Да, это моя цель',        scores: { business: 3 } },
      { text: 'Интересно, но страшно',   scores: { business: 2 } },
      { text: 'Лучше быть специалистом', scores: { tech: 1, science: 1 } },
      { text: 'Нет, не моё',             scores: { social: 1 } },
    ],
  },
  {
    id: 6,
    category: 'Природа',
    text: 'Насколько тебе близка работа на природе или с живыми организмами?',
    options: [
      { text: 'Очень нравится',          scores: { nature: 3 } },
      { text: 'Было бы интересно',       scores: { nature: 2, science: 1 } },
      { text: 'Не важно где работать',   scores: { social: 1 } },
      { text: 'Лучше в офисе или дома',  scores: { tech: 1, creative: 1 } },
    ],
  },
  {
    id: 7,
    category: 'Ручной труд',
    text: 'Тебе приносит удовольствие создавать вещи своими руками?',
    options: [
      { text: 'Да, люблю мастерить',     scores: { craft: 3 } },
      { text: 'Иногда приятно',          scores: { craft: 2 } },
      { text: 'Больше нравится думать',  scores: { science: 1, tech: 1 } },
      { text: 'Нет, не интересует',      scores: { creative: 1, business: 1 } },
    ],
  },
  {
    id: 8,
    category: 'Анализ',
    text: 'Ты любишь работать с данными, числами или логическими задачами?',
    options: [
      { text: 'Обожаю, это мой стиль',   scores: { tech: 2, science: 2 } },
      { text: 'Нравится при нужде',      scores: { business: 2 } },
      { text: 'Лучше слова и образы',    scores: { creative: 2, social: 1 } },
      { text: 'Предпочту физическое',    scores: { craft: 2, nature: 1 } },
    ],
  },
  {
    id: 9,
    category: 'Помощь',
    text: 'Насколько важно для тебя, чтобы работа помогала другим людям?',
    options: [
      { text: 'Это главный приоритет',   scores: { social: 3, nature: 1 } },
      { text: 'Важно, но не единственное',scores:{ social: 2, business: 1 } },
      { text: 'Приятно, но не обязательно', scores: { tech: 1 } },
      { text: 'Не ключевой фактор',      scores: { business: 1, science: 1 } },
    ],
  },
  {
    id: 10,
    category: 'Стабильность',
    text: 'Что для тебя важнее в карьере?',
    options: [
      { text: 'Стабильность и безопасность', scores: { social: 2, craft: 1 } },
      { text: 'Высокий доход',           scores: { business: 3, tech: 1 } },
      { text: 'Самовыражение',           scores: { creative: 3 } },
      { text: 'Развитие и открытия',     scores: { science: 3 } },
    ],
  },
  {
    id: 11,
    category: 'Технологии',
    text: 'Как ты относишься к изучению новых технологий и программ?',
    options: [
      { text: 'Легко и с удовольствием', scores: { tech: 3 } },
      { text: 'Нормально, привыкаю',     scores: { tech: 2, business: 1 } },
      { text: 'Медленно, но справляюсь', scores: { craft: 1, social: 1 } },
      { text: 'Избегаю по возможности',  scores: { nature: 2, creative: 1 } },
    ],
  },
  {
    id: 12,
    category: 'Управление',
    text: 'Нравится ли тебе организовывать процессы и координировать людей?',
    options: [
      { text: 'Да, чувствую себя в своей тарелке', scores: { business: 3, social: 1 } },
      { text: 'Могу, если нужно',        scores: { business: 2 } },
      { text: 'Предпочту роль исполнителя', scores: { tech: 1, craft: 2 } },
      { text: 'Не люблю это',            scores: { science: 1, creative: 2 } },
    ],
  },
  {
    id: 13,
    category: 'Творчество',
    text: 'Важно ли тебе, чтобы твоя работа была красивой или эстетически значимой?',
    options: [
      { text: 'Очень важно',             scores: { creative: 3 } },
      { text: 'Приятный бонус',          scores: { creative: 2, social: 1 } },
      { text: 'Не главное',              scores: { tech: 1, science: 1 } },
      { text: 'Важна функциональность',  scores: { craft: 2, business: 1 } },
    ],
  },
  {
    id: 14,
    category: 'Обучение',
    text: 'Тебе нравилось бы учить, наставлять или передавать знания другим?',
    options: [
      { text: 'Очень нравится',          scores: { social: 3 } },
      { text: 'Иногда приятно',          scores: { social: 2 } },
      { text: 'Если по теме разбираюсь', scores: { science: 2, tech: 1 } },
      { text: 'Предпочту не учить',      scores: { craft: 1, business: 2 } },
    ],
  },
  {
    id: 15,
    category: 'Итог',
    text: 'Какую рабочую среду ты предпочитаешь?',
    options: [
      { text: 'Офис/удалённо за экраном', scores: { tech: 2, business: 1 } },
      { text: 'Лаборатория / учёба',     scores: { science: 3 } },
      { text: 'Студия / мастерская',     scores: { creative: 2, craft: 2 } },
      { text: 'На свежем воздухе / с людьми', scores: { nature: 2, social: 2 } },
    ],
  },
];

const CAREERS = [
  {
    title: 'Разработчик программного обеспечения',
    subtitle: 'Создаёт приложения, сайты и системы',
    icon: '💻',
    cat: 'tech',
    weights: { tech: 0.6, science: 0.2, business: 0.1, creative: 0.1 },
  },
  {
    title: 'Data Scientist / Аналитик данных',
    subtitle: 'Находит закономерности в больших данных',
    icon: '📊',
    cat: 'tech',
    weights: { tech: 0.4, science: 0.5, business: 0.1 },
  },
  {
    title: 'Учёный / Исследователь',
    subtitle: 'Изучает мир и делает открытия',
    icon: '🔬',
    cat: 'science',
    weights: { science: 0.7, tech: 0.2, nature: 0.1 },
  },
  {
    title: 'Врач / Медицинский специалист',
    subtitle: 'Помогает людям сохранить здоровье',
    icon: '🩺',
    cat: 'social',
    weights: { social: 0.4, science: 0.4, nature: 0.2 },
  },
  {
    title: 'Предприниматель / Менеджер',
    subtitle: 'Создаёт и развивает бизнес-процессы',
    icon: '📈',
    cat: 'business',
    weights: { business: 0.6, social: 0.2, tech: 0.1, creative: 0.1 },
  },
  {
    title: 'Финансовый аналитик',
    subtitle: 'Управляет деньгами и инвестициями',
    icon: '💹',
    cat: 'business',
    weights: { business: 0.5, science: 0.3, tech: 0.2 },
  },
  {
    title: 'Дизайнер / Художник',
    subtitle: 'Создаёт визуальные образы и продукты',
    icon: '🎨',
    cat: 'creative',
    weights: { creative: 0.7, tech: 0.2, social: 0.1 },
  },
  {
    title: 'Писатель / Журналист',
    subtitle: 'Рассказывает истории и создаёт тексты',
    icon: '✍️',
    cat: 'creative',
    weights: { creative: 0.6, social: 0.3, science: 0.1 },
  },
  {
    title: 'Педагог / Психолог',
    subtitle: 'Обучает, поддерживает и развивает людей',
    icon: '🧑‍🏫',
    cat: 'social',
    weights: { social: 0.7, creative: 0.2, science: 0.1 },
  },
  {
    title: 'Эколог / Биолог',
    subtitle: 'Изучает природу и охраняет окружающую среду',
    icon: '🌿',
    cat: 'nature',
    weights: { nature: 0.5, science: 0.4, social: 0.1 },
  },
  {
    title: 'Инженер / Технолог',
    subtitle: 'Проектирует и строит физические системы',
    icon: '⚙️',
    cat: 'craft',
    weights: { craft: 0.4, tech: 0.3, science: 0.3 },
  },
  {
    title: 'Архитектор',
    subtitle: 'Проектирует пространства и здания',
    icon: '🏛️',
    cat: 'craft',
    weights: { craft: 0.3, creative: 0.4, tech: 0.2, nature: 0.1 },
  },
  {
    title: 'Маркетолог / PR-специалист',
    subtitle: 'Продвигает продукты и создаёт образы',
    icon: '📣',
    cat: 'business',
    weights: { business: 0.4, creative: 0.3, social: 0.3 },
  },
  {
    title: 'Социальный работник',
    subtitle: 'Помогает уязвимым группам населения',
    icon: '🤝',
    cat: 'social',
    weights: { social: 0.8, nature: 0.1, creative: 0.1 },
  },
  {
    title: 'Агроном / Ветеринар',
    subtitle: 'Работает с растениями, животными и землёй',
    icon: '🌱',
    cat: 'nature',
    weights: { nature: 0.7, science: 0.2, craft: 0.1 },
  },
];

/* =====================================================================
   STATE
   ===================================================================== */
let answers = {};        // { questionIndex: optionIndex }
let currentQ  = 0;

/* =====================================================================
   HELPERS
   ===================================================================== */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0, 0);
}

function computeScores() {
  const totals = Object.fromEntries(Object.keys(CATEGORIES).map(k => [k, 0]));
  for (const [qi, oi] of Object.entries(answers)) {
    const q = QUESTIONS[Number(qi)];
    const option = q.options[oi];
    for (const [cat, val] of Object.entries(option.scores)) {
      totals[cat] = (totals[cat] || 0) + val;
    }
  }
  return totals;
}

function rankCareers(scores) {
  // normalise scores to 0-1
  const maxScore = Math.max(...Object.values(scores), 1);
  const norm = Object.fromEntries(Object.entries(scores).map(([k, v]) => [k, v / maxScore]));

  return CAREERS.map(c => {
    let fit = 0;
    for (const [cat, w] of Object.entries(c.weights)) {
      fit += (norm[cat] || 0) * w;
    }
    return { ...c, fit };
  }).sort((a, b) => b.fit - a.fit);
}

/* =====================================================================
   QUIZ RENDERING
   ===================================================================== */
function renderQuestion(index) {
  const q = QUESTIONS[index];
  const total = QUESTIONS.length;

  // progress
  const pct = ((index) / total) * 100;
  document.getElementById('progress-fill').style.width = pct + '%';
  document.getElementById('progress-label').textContent = `${index + 1} / ${total}`;

  document.getElementById('question-category').textContent = q.category;
  document.getElementById('question-text').textContent     = q.text;

  const grid = document.getElementById('options-grid');
  grid.innerHTML = '';

  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    if (answers[index] === i) btn.classList.add('selected');
    btn.textContent = opt.text;
    btn.addEventListener('click', () => selectOption(index, i));
    grid.appendChild(btn);
  });

  updateNavButtons(index);
}

function selectOption(qIndex, oIndex) {
  answers[qIndex] = oIndex;

  // refresh option highlights
  document.querySelectorAll('.option-btn').forEach((btn, i) => {
    btn.classList.toggle('selected', i === oIndex);
  });

  updateNavButtons(qIndex);

  // auto-advance after short delay
  if (qIndex < QUESTIONS.length - 1) {
    setTimeout(() => {
      currentQ = qIndex + 1;
      renderQuestion(currentQ);
    }, 320);
  }
}

function updateNavButtons(index) {
  document.getElementById('btn-prev').disabled = (index === 0);
  document.getElementById('btn-next').disabled = answers[index] === undefined;

  const isLast = index === QUESTIONS.length - 1;
  const nextBtn = document.getElementById('btn-next');
  nextBtn.textContent = isLast ? 'Показать результаты ✨' : 'Далее →';
}

/* =====================================================================
   RESULTS RENDERING
   ===================================================================== */
function showResults() {
  showScreen('screen-loading');

  setTimeout(() => {
    const scores  = computeScores();
    const ranked  = rankCareers(scores);
    const top     = ranked[0];
    const top5    = ranked.slice(0, 5);

    // hero
    document.getElementById('top-career-title').textContent = top.icon + ' ' + top.title;
    document.getElementById('top-career-desc').textContent  = top.subtitle;

    // career cards
    const cardsEl = document.getElementById('career-cards');
    cardsEl.innerHTML = '';
    top5.forEach((c, idx) => {
      const pct = Math.round(c.fit * 100);
      const div = document.createElement('div');
      div.className = `career-card cat-${c.cat}`;
      div.innerHTML = `
        <span class="card-icon">${c.icon}</span>
        <div class="card-title">${c.title}</div>
        <div class="card-subtitle">${c.subtitle}</div>
        <span class="card-pct">${pct}% совпадение</span>
      `;
      cardsEl.appendChild(div);
    });

    // radar bars
    const radarEl = document.getElementById('radar-wrap');
    radarEl.innerHTML = '';
    const maxVal = Math.max(...Object.values(scores), 1);
    const sortedCats = Object.entries(scores)
      .sort((a, b) => b[1] - a[1]);

    sortedCats.forEach(([key, val]) => {
      const cat  = CATEGORIES[key];
      const pct  = Math.round((val / maxVal) * 100);
      const row  = document.createElement('div');
      row.className = 'radar-row';
      row.innerHTML = `
        <div class="radar-label">${cat.label}</div>
        <div class="radar-bar-bg">
          <div class="radar-bar-fill"
               style="width:0%; background:${cat.color};"
               data-target="${pct}">
          </div>
        </div>
        <div class="radar-value" style="color:${cat.color}">${pct}</div>
      `;
      radarEl.appendChild(row);
    });

    showScreen('screen-results');

    // animate bars after paint
    requestAnimationFrame(() => {
      document.querySelectorAll('.radar-bar-fill').forEach(el => {
        el.style.width = el.dataset.target + '%';
      });
    });
  }, 1200);
}

/* =====================================================================
   EVENT LISTENERS
   ===================================================================== */
document.getElementById('btn-start').addEventListener('click', () => {
  answers  = {};
  currentQ = 0;
  renderQuestion(0);
  showScreen('screen-quiz');
});

document.getElementById('btn-next').addEventListener('click', () => {
  if (currentQ < QUESTIONS.length - 1) {
    currentQ++;
    renderQuestion(currentQ);
  } else {
    showResults();
  }
});

document.getElementById('btn-prev').addEventListener('click', () => {
  if (currentQ > 0) {
    currentQ--;
    renderQuestion(currentQ);
  }
});

document.getElementById('btn-restart').addEventListener('click', () => {
  showScreen('screen-welcome');
});
