import { useSettings, type Lang } from './settings';
import type { CategoryKey } from './theme';
export { useSettings, useLang, type Lang } from './settings';

const dict = {
  ru: {
    today: 'Сегодня', calendar: 'Календарь', goals: 'Цели', profile: 'Профиль', hub: 'Хаб',
    add: 'Добавить', cancel: 'Отмена', delete: 'Удалить', save: 'Сохранить',
    confirm: 'Подтвердить', apply: 'Применить', login: 'Войти', logout: 'Выйти',
    back: 'Назад', send: 'Отправить', edit: 'Редактировать',
    insights: 'Аналитика', achievements: 'Достижения', templates: 'Шаблоны',
    communities: 'Сообщества', mindfulness: 'Медитация', mood: 'Настроение',
    meals: 'Питание', tips: 'Тайм-менеджмент', travel: 'Путешествия',
    library: 'Библиотека', vision: 'Доска целей',

    todoList: 'Список дел', schedule: 'Расписание', longTerm: 'Долгосрочные',
    habits: 'Привычки', tasks: 'Задачи', events: 'События', settings: 'Настройки',
    integrations: 'Интеграции', themes: 'Темы', language: 'Язык', account: 'Аккаунт',

    longPressDelete: 'Долгое нажатие — удалить',
    noTasks: 'Задач нет — отдыхайте или добавьте новую',
    noEvents: 'Событий не запланировано',
    deleteQ: 'Удалить?', resetQ: 'Сбросить все данные?',
    resetDesc: 'Это удалит задачи, события, привычки и цели.', reset: 'Сбросить',

    notifications: 'Уведомления', darkTheme: 'Тёмная тема', animations: 'Анимации',
    pro: 'Pro-подписка', proGoto: 'Перейти', resetData: 'Сбросить данные',

    level: 'Уровень', xp: 'XP', streak: 'Стрик',
    completed: 'Завершено', total: 'Всего', habitsLabel: 'Привычек', goalsLabel: 'Целей',

    onboardTitle1: 'Спокойный планировщик',
    onboardDesc1: 'Управляйте днём без стресса. Тёмная эстетика, ясная структура.',
    onboardTitle2: 'Цели и привычки',
    onboardDesc2: 'Долгосрочные цели, привычки со стриками и мягкая геймификация.',
    onboardTitle3: 'AI-инсайты',
    onboardDesc3: 'Адаптивные напоминания и аналитика — когда вы продуктивнее всего.',
    start: 'Начать', skip: 'Пропустить',

    enterCode: 'Введите код', otpHint: 'Мы отправили 6-значный код на',
    resend: 'Отправить ещё раз',

    loginTitle: 'Войти', loginSub: 'Продолжите работу со Smart Schedule',
    email: 'Email', getCode: 'Получить код', or: 'или',

    newTask: 'Новая задача', newEvent: 'Новое событие', newHabit: 'Новая привычка',
    newGoal: 'Новая цель', whatToDo: 'Что нужно сделать?', whatToAdd: 'Что добавить?',
    taskName: 'Например: позвонить маме', eventTitle: 'Название', evStart: 'Начало',
    evEnd: 'Конец', evLocation: 'Место (необязательно)', category: 'Категория',
    icon: 'Иконка', deadline: 'Дедлайн',

    voiceTitle: 'Голосовой ввод',
    voiceMsg: 'Speech-to-Text появится в следующей версии (требует EAS-build).',

    pickTask: 'Задача', pickTaskDesc: 'Чек-лист на день',
    pickEvent: 'Событие', pickEventDesc: 'С временем и категорией',

    insightsSub: 'Картина вашей продуктивности',
    aiInsight: 'AI-инсайт', byCategory: 'Время по категориям',
    byWeekday: 'Загрузка по дням недели', noData: 'Нет данных',

    templatesSub: 'Готовые расписания одним тапом',
    saveAsTemplate: 'Сохранить как шаблон',
    saveFromToday: 'Сохранить из сегодняшнего дня',
    templateNamePh: 'Спортивный день',
    templateHint: 'Шаблон будет создан из событий, запланированных на сегодня.',

    communitiesSub: 'Каналы с общими целями и событиями',
    join: 'Вступить', joined: 'В сообществе',
    feed: 'Лента', shareSomething: 'Поделитесь чем-то...',
    createCommunityEvent: 'Создать событие для всех',
    publish: 'Опубликовать',

    sessions: 'Сессии', soundscape: 'Звуки фона',
    breakLabel: 'Перерыв', shortBreath: 'Дыхание 4-7-8',
    relax: 'Расслабление', deepPractice: 'Глубокая практика',
    inhale: 'Вдох', hold: 'Задержка', exhale: 'Выдох', stop: 'Остановить',

    howToday: 'Как вы сегодня?', moodNotePh: 'Что повлияло на настроение? (необязательно)',
    last30: 'Последние 30 дней', historyT: 'История',

    mealsSub: 'План на сегодня', mealsList: 'Приёмы пищи', grocery: '🛒 Список покупок',
    addProduct: 'Добавить продукт...', whatMeal: 'Что?',
    mealType: 'Тип', breakfast: 'Завтрак', lunch: 'Обед', dinner: 'Ужин', snack: 'Перекус',
    addMeal: 'Добавить приём пищи',

    tipsSub: 'Помидор и матрица Эйзенхауэра',
    pomodoro: '🍅 Помидор', focus25: 'Фокус 25 мин', break5: 'Перерыв 5 мин',
    pause: 'Пауза', startBtn: 'Старт',
    eisenhower: '📐 Матрица Эйзенхауэра',
    eisenhowerHint: 'Тапните задачу — переместить в квадрант',
    techniques: '💡 Техники',

    travelSub: 'Маршруты, документы, сборы', noTrips: 'Поездок пока нет',
    newTrip: 'Новая поездка', whereTo: 'Куда', dateFrom: 'С', dateTo: 'По',
    notes: 'Заметки', packing: 'Сборы', addItem: 'Добавить вещь...',

    librarySub: 'Подборка по продуктивности',
    all: 'Все', books: 'Книги', videos: 'Видео', podcasts: 'Подкасты',

    visionSub: 'Визуализируйте мечты', newDream: 'Новая мечта',
    dreamFirst: 'Добавьте первую мечту',
    dream: 'Цель', dreamPh: 'Например: путешествие в Японию',
    comment: 'Комментарий', commentPh: 'Когда, как, зачем',

    russian: 'Русский', english: 'English',
    themeDark: 'Тёмная', themeLight: 'Светлая', themeAutumn: 'Осень',
    themeOcean: 'Океан', themeRose: 'Роза',

    integrationGoogle: 'Google Calendar', integrationApple: 'Apple Calendar',
    integrationSiri: 'Siri Shortcuts', integrationFitness: 'Фитнес-трекер',
    integrationNotes: 'Notion / Evernote',
    connect: 'Подключить', configure: 'Настроить',

    everyone: 'все', friends: 'друзей', friendsLabel: 'друзей',
    upcomingEvent: 'Ближайшее мероприятие',

    catWork: 'Работа', catStudy: 'Учёба', catSport: 'Спорт', catRest: 'Отдых', catPersonal: 'Личное',

    qUrgentImp: 'Срочно + важно', qUrgentImpDesc: 'Делать немедленно',
    qImp: 'Важно', qImpDesc: 'Запланировать',
    qUrgent: 'Срочно', qUrgentDesc: 'Делегировать',
    qNeither: 'Ни то, ни то', qNeitherDesc: 'Удалить или отложить',

    moodBad: 'Плохо', moodMeh: 'Так себе', moodOk: 'Нормально',
    moodGood: 'Хорошо', moodGreat: 'Отлично',
  },
  en: {
    today: 'Today', calendar: 'Calendar', goals: 'Goals', profile: 'Profile', hub: 'Hub',
    add: 'Add', cancel: 'Cancel', delete: 'Delete', save: 'Save',
    confirm: 'Confirm', apply: 'Apply', login: 'Sign in', logout: 'Sign out',
    back: 'Back', send: 'Send', edit: 'Edit',
    insights: 'Insights', achievements: 'Achievements', templates: 'Templates',
    communities: 'Communities', mindfulness: 'Mindfulness', mood: 'Mood',
    meals: 'Meals', tips: 'Time tips', travel: 'Travel',
    library: 'Library', vision: 'Vision board',

    todoList: 'To-do list', schedule: 'Schedule', longTerm: 'Long-term',
    habits: 'Habits', tasks: 'Tasks', events: 'Events', settings: 'Settings',
    integrations: 'Integrations', themes: 'Themes', language: 'Language', account: 'Account',

    longPressDelete: 'Long-press to delete',
    noTasks: 'No tasks — relax or add one',
    noEvents: 'No events scheduled',
    deleteQ: 'Delete?', resetQ: 'Reset all data?',
    resetDesc: 'This will erase tasks, events, habits and goals.', reset: 'Reset',

    notifications: 'Notifications', darkTheme: 'Dark theme', animations: 'Animations',
    pro: 'Pro subscription', proGoto: 'Go', resetData: 'Reset data',

    level: 'Level', xp: 'XP', streak: 'Streak',
    completed: 'Done', total: 'Total', habitsLabel: 'Habits', goalsLabel: 'Goals',

    onboardTitle1: 'Calm planner',
    onboardDesc1: 'Run your day without stress. Dark aesthetics, clear structure.',
    onboardTitle2: 'Goals and habits',
    onboardDesc2: 'Long-term goals, habits with streaks, gentle gamification.',
    onboardTitle3: 'AI insights',
    onboardDesc3: 'Adaptive reminders and analytics — when you are most productive.',
    start: 'Start', skip: 'Skip',

    enterCode: 'Enter code', otpHint: 'We sent a 6-digit code to',
    resend: 'Resend',

    loginTitle: 'Sign in', loginSub: 'Continue with Smart Schedule',
    email: 'Email', getCode: 'Get code', or: 'or',

    newTask: 'New task', newEvent: 'New event', newHabit: 'New habit',
    newGoal: 'New goal', whatToDo: 'What to do?', whatToAdd: 'Add what?',
    taskName: 'e.g. call mom', eventTitle: 'Title', evStart: 'Starts',
    evEnd: 'Ends', evLocation: 'Location (optional)', category: 'Category',
    icon: 'Icon', deadline: 'Deadline',

    voiceTitle: 'Voice input',
    voiceMsg: 'Speech-to-Text will arrive in the next version (requires EAS build).',

    pickTask: 'Task', pickTaskDesc: 'Daily checklist',
    pickEvent: 'Event', pickEventDesc: 'With time and category',

    insightsSub: 'Your productivity at a glance',
    aiInsight: 'AI insight', byCategory: 'Time by category',
    byWeekday: 'Load by weekday', noData: 'No data',

    templatesSub: 'Ready-made schedules in one tap',
    saveAsTemplate: 'Save as template',
    saveFromToday: 'Save from today',
    templateNamePh: 'Workout day',
    templateHint: 'Template will be built from events scheduled today.',

    communitiesSub: 'Channels with shared goals and events',
    join: 'Join', joined: 'Joined',
    feed: 'Feed', shareSomething: 'Share something...',
    createCommunityEvent: 'Create an event for everyone',
    publish: 'Publish',

    sessions: 'Sessions', soundscape: 'Soundscape',
    breakLabel: 'Break', shortBreath: '4-7-8 breathing',
    relax: 'Relaxation', deepPractice: 'Deep practice',
    inhale: 'Inhale', hold: 'Hold', exhale: 'Exhale', stop: 'Stop',

    howToday: 'How are you today?', moodNotePh: 'What affected your mood? (optional)',
    last30: 'Last 30 days', historyT: 'History',

    mealsSub: 'Plan for today', mealsList: 'Meals', grocery: '🛒 Grocery list',
    addProduct: 'Add product...', whatMeal: 'What?',
    mealType: 'Type', breakfast: 'Breakfast', lunch: 'Lunch', dinner: 'Dinner', snack: 'Snack',
    addMeal: 'Add meal',

    tipsSub: 'Pomodoro and Eisenhower matrix',
    pomodoro: '🍅 Pomodoro', focus25: '25 min focus', break5: '5 min break',
    pause: 'Pause', startBtn: 'Start',
    eisenhower: '📐 Eisenhower matrix',
    eisenhowerHint: 'Tap a task — move to next quadrant',
    techniques: '💡 Techniques',

    travelSub: 'Routes, docs, packing', noTrips: 'No trips yet',
    newTrip: 'New trip', whereTo: 'Where', dateFrom: 'From', dateTo: 'To',
    notes: 'Notes', packing: 'Packing', addItem: 'Add item...',

    librarySub: 'Curated for productivity',
    all: 'All', books: 'Books', videos: 'Videos', podcasts: 'Podcasts',

    visionSub: 'Visualize your dreams', newDream: 'New dream',
    dreamFirst: 'Add your first dream',
    dream: 'Goal', dreamPh: 'e.g. trip to Japan',
    comment: 'Note', commentPh: 'When, how, why',

    russian: 'Русский', english: 'English',
    themeDark: 'Dark', themeLight: 'Light', themeAutumn: 'Autumn',
    themeOcean: 'Ocean', themeRose: 'Rose',

    integrationGoogle: 'Google Calendar', integrationApple: 'Apple Calendar',
    integrationSiri: 'Siri Shortcuts', integrationFitness: 'Fitness tracker',
    integrationNotes: 'Notion / Evernote',
    connect: 'Connect', configure: 'Configure',

    everyone: 'all', friends: 'friends', friendsLabel: 'friends',
    upcomingEvent: 'Upcoming event',

    catWork: 'Work', catStudy: 'Study', catSport: 'Sport', catRest: 'Rest', catPersonal: 'Personal',

    qUrgentImp: 'Urgent + important', qUrgentImpDesc: 'Do immediately',
    qImp: 'Important', qImpDesc: 'Schedule',
    qUrgent: 'Urgent', qUrgentDesc: 'Delegate',
    qNeither: 'Neither', qNeitherDesc: 'Drop',

    moodBad: 'Bad', moodMeh: 'Meh', moodOk: 'Okay',
    moodGood: 'Good', moodGreat: 'Great',
  },
} as const;

type Dict = typeof dict.ru;
export type DictKey = keyof Dict;

export function useT() {
  const lang = useSettings((s) => s.lang);
  const d = dict[lang] as Dict;
  return <K extends DictKey>(k: K): string => String(d[k]);
}

export function categoryLabel(key: CategoryKey, lang: Lang) {
  const map = {
    ru: { work: 'Работа', study: 'Учёба', sport: 'Спорт', rest: 'Отдых', personal: 'Личное' },
    en: { work: 'Work', study: 'Study', sport: 'Sport', rest: 'Rest', personal: 'Personal' },
  } as const;
  return map[lang][key];
}
