
import { AppState, Tracker, Category } from './types';
import { INITIAL_CATEGORIES, INITIAL_TRACKERS } from './constants';

const STORAGE_KEY = 'habitquest_state';

export const loadState = (): AppState => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) return JSON.parse(saved);
  return {
    categories: INITIAL_CATEGORIES,
    trackers: INITIAL_TRACKERS,
    userName: 'Explorer',
    totalXP: 150,
  };
};

export const saveState = (state: AppState) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};
