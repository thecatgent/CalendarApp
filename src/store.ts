import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { CategoryKey } from './theme';

export type Task = {
  id: string;
  title: string;
  done: boolean;
  date: string;
  importance?: 'urgent-important' | 'urgent' | 'important' | 'neither';
  reflection?: string;
};
export type Event = {
  id: string;
  title: string;
  date: string;
  start: string;
  end: string;
  category: CategoryKey;
  location?: string;
};
export type Habit = { id: string; name: string; icon: string; history: Record<string, boolean> };
export type Goal = { id: string; title: string; progress: number; deadline: string; vision?: string };
export type Template = { id: string; name: string; emoji: string; events: Omit<Event, 'id' | 'date'>[] };
export type Community = {
  id: string;
  name: string;
  emoji: string;
  description: string;
  isAdmin: boolean;
  joined: boolean;
  posts: { id: string; author: string; text: string; ts: number }[];
  events: Omit<Event, 'id'>[];
};
export type Mood = { date: string; score: 1 | 2 | 3 | 4 | 5; note?: string };
export type Meal = { id: string; date: string; type: 'breakfast' | 'lunch' | 'dinner' | 'snack'; title: string };
export type GroceryItem = { id: string; text: string; done: boolean };
export type Trip = {
  id: string;
  destination: string;
  start: string;
  end: string;
  notes: string;
  packing: { id: string; text: string; done: boolean }[];
};
export type VisionItem = { id: string; emoji: string; title: string; note: string };
export type MeditationLog = { date: string; minutes: number };
export type FitnessLog = { date: string; steps: number; minutes: number };

const id = () => Math.random().toString(36).slice(2, 10);
export const dateKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

const today = dateKey(new Date());

type State = {
  tasks: Task[];
  events: Event[];
  habits: Habit[];
  goals: Goal[];
  templates: Template[];
  communities: Community[];
  moods: Mood[];
  meals: Meal[];
  groceries: GroceryItem[];
  trips: Trip[];
  vision: VisionItem[];
  meditation: MeditationLog[];
  fitness: FitnessLog[];

  addTask: (title: string, date?: string, importance?: Task['importance']) => void;
  toggleTask: (id: string) => void;
  removeTask: (id: string) => void;
  setTaskImportance: (id: string, q: Task['importance']) => void;
  setTaskReflection: (id: string, r: string) => void;

  addEvent: (e: Omit<Event, 'id'>) => void;
  removeEvent: (id: string) => void;

  addHabit: (name: string, icon: string) => void;
  toggleHabit: (id: string, date: string) => void;
  removeHabit: (id: string) => void;

  addGoal: (title: string, deadline: string) => void;
  bumpGoal: (id: string, delta: number) => void;
  removeGoal: (id: string) => void;

  saveTemplate: (name: string, emoji: string, events: Omit<Event, 'id' | 'date'>[]) => void;
  removeTemplate: (id: string) => void;
  applyTemplate: (id: string, date: string) => void;

  joinCommunity: (id: string) => void;
  leaveCommunity: (id: string) => void;
  postToCommunity: (id: string, text: string) => void;
  pushCommunityEvent: (id: string, e: Omit<Event, 'id' | 'date'>, date: string) => void;

  setMood: (m: Mood) => void;
  addMeal: (m: Omit<Meal, 'id'>) => void;
  removeMeal: (id: string) => void;
  addGrocery: (text: string) => void;
  toggleGrocery: (id: string) => void;
  removeGrocery: (id: string) => void;

  addTrip: (t: Omit<Trip, 'id' | 'packing'>) => void;
  removeTrip: (id: string) => void;
  togglePacking: (tripId: string, itemId: string) => void;
  addPacking: (tripId: string, text: string) => void;

  addVision: (v: Omit<VisionItem, 'id'>) => void;
  removeVision: (id: string) => void;

  logMeditation: (minutes: number) => void;
  logFitness: (steps: number, minutes: number) => void;
};

export const useStore = create<State>()(
  persist(
    (set) => ({
      tasks: [
        { id: id(), title: 'Прочитать главу по React Native', done: false, date: today, importance: 'important' },
        { id: id(), title: 'Спортзал — ноги', done: true, date: today, importance: 'urgent-important' },
        { id: id(), title: 'Купить продукты', done: false, date: today, importance: 'urgent' },
      ],
      events: [
        { id: id(), title: 'Стендап', date: today, start: '09:30', end: '09:45', category: 'work' },
        { id: id(), title: 'Лекция: алгоритмы', date: today, start: '11:00', end: '12:30', category: 'study', location: 'Zoom' },
        { id: id(), title: 'Обед с Лизой', date: today, start: '13:00', end: '14:00', category: 'rest' },
        { id: id(), title: 'Пробежка', date: today, start: '19:00', end: '19:45', category: 'sport' },
      ],
      habits: [
        { id: id(), name: 'Медитация', icon: '🧘', history: seedHistory(0.7) },
        { id: id(), name: 'Чтение', icon: '📖', history: seedHistory(0.6) },
        { id: id(), name: 'Спорт', icon: '🏃', history: seedHistory(0.5) },
      ],
      goals: [
        { id: id(), title: 'Закрыть 3 модуля курса', progress: 0.66, deadline: 'до 1 июня' },
        { id: id(), title: 'Пробежать полумарафон', progress: 0.4, deadline: 'до 15 сентября' },
      ],
      templates: [
        {
          id: id(), name: 'Рабочий день', emoji: '💼',
          events: [
            { title: 'Утренний фокус', start: '09:00', end: '11:00', category: 'work' },
            { title: 'Обед', start: '13:00', end: '14:00', category: 'rest' },
            { title: 'Митинги', start: '15:00', end: '17:00', category: 'work' },
          ],
        },
        {
          id: id(), name: 'Учебный день', emoji: '🎓',
          events: [
            { title: 'Утренние лекции', start: '09:00', end: '12:00', category: 'study' },
            { title: 'Самостоятельная', start: '14:00', end: '17:00', category: 'study' },
          ],
        },
      ],
      communities: [
        {
          id: id(), name: 'RN-разработчики', emoji: '⚛️',
          description: 'Сообщество React Native инженеров',
          isAdmin: true, joined: true,
          posts: [
            { id: id(), author: 'Лена', text: 'Сегодня релиз 0.82 — кто пробовал?', ts: Date.now() - 3600_000 },
            { id: id(), author: 'Макс', text: 'Митап в четверг, регистрируйтесь', ts: Date.now() - 7200_000 },
          ],
          events: [
            { title: 'Митап RN', date: today, start: '19:00', end: '21:00', category: 'work', location: 'Zoom' },
          ],
        },
        {
          id: id(), name: 'Бегуны', emoji: '🏃',
          description: 'Совместные пробежки и марафоны',
          isAdmin: false, joined: false,
          posts: [{ id: id(), author: 'Алина', text: 'Парк, 7:00 — присоединяйтесь', ts: Date.now() - 86400_000 }],
          events: [],
        },
      ],
      moods: [],
      meals: [],
      groceries: [
        { id: id(), text: 'Авокадо 2 шт', done: false },
        { id: id(), text: 'Овсянка', done: true },
      ],
      trips: [
        {
          id: id(), destination: 'Тбилиси', start: '2026-06-12', end: '2026-06-19',
          notes: 'Найти кофейни, попробовать хинкали',
          packing: [
            { id: id(), text: 'Паспорт', done: true },
            { id: id(), text: 'Зарядка', done: false },
            { id: id(), text: 'Кроссовки', done: false },
          ],
        },
      ],
      vision: [
        { id: id(), emoji: '🏔', title: 'Эльбрус', note: 'Подняться к концу года' },
        { id: id(), emoji: '🏠', title: 'Свой дом', note: 'Накопить на первый взнос' },
        { id: id(), emoji: '📚', title: '50 книг', note: 'Список в Notion' },
      ],
      meditation: [],
      fitness: [],

      addTask: (title, date = today, importance) =>
        set((s) => ({ tasks: [{ id: id(), title, done: false, date, importance }, ...s.tasks] })),
      toggleTask: (taskId) =>
        set((s) => ({ tasks: s.tasks.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t)) })),
      removeTask: (taskId) => set((s) => ({ tasks: s.tasks.filter((t) => t.id !== taskId) })),
      setTaskImportance: (taskId, q) =>
        set((s) => ({ tasks: s.tasks.map((t) => (t.id === taskId ? { ...t, importance: q } : t)) })),
      setTaskReflection: (taskId, r) =>
        set((s) => ({ tasks: s.tasks.map((t) => (t.id === taskId ? { ...t, reflection: r } : t)) })),

      addEvent: (e) => set((s) => ({ events: [...s.events, { ...e, id: id() }] })),
      removeEvent: (eventId) => set((s) => ({ events: s.events.filter((e) => e.id !== eventId) })),

      addHabit: (name, icon) =>
        set((s) => ({ habits: [...s.habits, { id: id(), name, icon, history: {} }] })),
      toggleHabit: (habitId, date) =>
        set((s) => ({
          habits: s.habits.map((h) =>
            h.id === habitId ? { ...h, history: { ...h.history, [date]: !h.history[date] } } : h
          ),
        })),
      removeHabit: (habitId) => set((s) => ({ habits: s.habits.filter((h) => h.id !== habitId) })),

      addGoal: (title, deadline) =>
        set((s) => ({ goals: [...s.goals, { id: id(), title, progress: 0, deadline }] })),
      bumpGoal: (goalId, delta) =>
        set((s) => ({
          goals: s.goals.map((g) =>
            g.id === goalId ? { ...g, progress: Math.max(0, Math.min(1, g.progress + delta)) } : g
          ),
        })),
      removeGoal: (goalId) => set((s) => ({ goals: s.goals.filter((g) => g.id !== goalId) })),

      saveTemplate: (name, emoji, events) =>
        set((s) => ({ templates: [...s.templates, { id: id(), name, emoji, events }] })),
      removeTemplate: (tid) => set((s) => ({ templates: s.templates.filter((t) => t.id !== tid) })),
      applyTemplate: (tid, date) =>
        set((s) => {
          const tpl = s.templates.find((t) => t.id === tid);
          if (!tpl) return s;
          const newEvents = tpl.events.map((e) => ({ ...e, id: id(), date }));
          return { events: [...s.events, ...newEvents] };
        }),

      joinCommunity: (cid) =>
        set((s) => ({ communities: s.communities.map((c) => (c.id === cid ? { ...c, joined: true } : c)) })),
      leaveCommunity: (cid) =>
        set((s) => ({ communities: s.communities.map((c) => (c.id === cid ? { ...c, joined: false } : c)) })),
      postToCommunity: (cid, text) =>
        set((s) => ({
          communities: s.communities.map((c) =>
            c.id === cid
              ? { ...c, posts: [{ id: id(), author: 'Вы', text, ts: Date.now() }, ...c.posts] }
              : c
          ),
        })),
      pushCommunityEvent: (cid, e, date) =>
        set((s) => {
          const community = s.communities.find((c) => c.id === cid);
          if (!community) return s;
          const newEvent: Event = { ...e, date, id: id() };
          return {
            communities: s.communities.map((c) =>
              c.id === cid ? { ...c, events: [...c.events, { ...e, date }] } : c
            ),
            events: community.joined ? [...s.events, newEvent] : s.events,
          };
        }),

      setMood: (m) =>
        set((s) => ({ moods: [m, ...s.moods.filter((x) => x.date !== m.date)] })),
      addMeal: (m) => set((s) => ({ meals: [...s.meals, { ...m, id: id() }] })),
      removeMeal: (mid) => set((s) => ({ meals: s.meals.filter((m) => m.id !== mid) })),
      addGrocery: (text) =>
        set((s) => ({ groceries: [{ id: id(), text, done: false }, ...s.groceries] })),
      toggleGrocery: (gid) =>
        set((s) => ({ groceries: s.groceries.map((g) => (g.id === gid ? { ...g, done: !g.done } : g)) })),
      removeGrocery: (gid) => set((s) => ({ groceries: s.groceries.filter((g) => g.id !== gid) })),

      addTrip: (t) => set((s) => ({ trips: [...s.trips, { ...t, id: id(), packing: [] }] })),
      removeTrip: (tid) => set((s) => ({ trips: s.trips.filter((t) => t.id !== tid) })),
      togglePacking: (tripId, itemId) =>
        set((s) => ({
          trips: s.trips.map((t) =>
            t.id === tripId
              ? { ...t, packing: t.packing.map((p) => (p.id === itemId ? { ...p, done: !p.done } : p)) }
              : t
          ),
        })),
      addPacking: (tripId, text) =>
        set((s) => ({
          trips: s.trips.map((t) =>
            t.id === tripId ? { ...t, packing: [...t.packing, { id: id(), text, done: false }] } : t
          ),
        })),

      addVision: (v) => set((s) => ({ vision: [...s.vision, { ...v, id: id() }] })),
      removeVision: (vid) => set((s) => ({ vision: s.vision.filter((v) => v.id !== vid) })),

      logMeditation: (minutes) =>
        set((s) => ({ meditation: [{ date: today, minutes }, ...s.meditation] })),
      logFitness: (steps, minutes) =>
        set((s) => ({ fitness: [{ date: today, steps, minutes }, ...s.fitness] })),
    }),
    {
      name: 'smart-schedule',
      storage: createJSONStorage(() => AsyncStorage),
      version: 2,
    }
  )
);

function seedHistory(p: number): Record<string, boolean> {
  const out: Record<string, boolean> = {};
  const now = new Date();
  for (let i = 0; i < 30; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    out[dateKey(d)] = Math.random() < p;
  }
  return out;
}

export const computeStreak = (history: Record<string, boolean>): number => {
  let streak = 0;
  const d = new Date();
  while (history[dateKey(d)]) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
};

export const last30 = (history: Record<string, boolean>): boolean[] => {
  const out: boolean[] = [];
  const now = new Date();
  for (let i = 29; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    out.push(!!history[dateKey(d)]);
  }
  return out;
};
