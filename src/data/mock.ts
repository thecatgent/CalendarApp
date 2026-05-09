import type { CategoryKey } from '../theme';

export type Task = { id: string; title: string; done: boolean };
export type Event = {
  id: string;
  title: string;
  start: string;
  end: string;
  category: CategoryKey;
  location?: string;
};
export type Habit = {
  id: string;
  name: string;
  icon: string;
  streak: number;
  history: boolean[];
};
export type Goal = {
  id: string;
  title: string;
  progress: number;
  deadline: string;
};

export const tasks: Task[] = [
  { id: '1', title: 'Прочитать главу по React Native', done: false },
  { id: '2', title: 'Спортзал — ноги', done: true },
  { id: '3', title: 'Созвон с командой 14:00', done: false },
  { id: '4', title: 'Купить продукты', done: false },
];

export const events: Event[] = [
  { id: '1', title: 'Стендап', start: '09:30', end: '09:45', category: 'work' },
  { id: '2', title: 'Лекция: алгоритмы', start: '11:00', end: '12:30', category: 'study', location: 'Zoom' },
  { id: '3', title: 'Обед с Лизой', start: '13:00', end: '14:00', category: 'rest' },
  { id: '4', title: 'Ревью PR', start: '15:00', end: '16:00', category: 'work' },
  { id: '5', title: 'Пробежка', start: '19:00', end: '19:45', category: 'sport' },
];

export const habits: Habit[] = [
  { id: '1', name: 'Медитация', icon: '🧘', streak: 12, history: gen(30, 0.7) },
  { id: '2', name: 'Чтение', icon: '📖', streak: 5, history: gen(30, 0.6) },
  { id: '3', name: 'Спорт', icon: '🏃', streak: 8, history: gen(30, 0.5) },
  { id: '4', name: '8 часов сна', icon: '😴', streak: 3, history: gen(30, 0.55) },
];

export const goals: Goal[] = [
  { id: '1', title: 'Закрыть 3 модуля курса', progress: 0.66, deadline: 'до 1 июня' },
  { id: '2', title: 'Пробежать полумарафон', progress: 0.4, deadline: 'до 15 сентября' },
  { id: '3', title: 'Прочитать 12 книг', progress: 0.25, deadline: 'до конца года' },
];

function gen(n: number, p: number) {
  return Array.from({ length: n }, () => Math.random() < p);
}

export const community = {
  upcoming: { title: 'Митап RN-разработчиков', when: 'Чт, 19:00' },
  friends: 24,
};
