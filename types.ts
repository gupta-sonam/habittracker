
export interface Tracker {
  id: string;
  categoryId: string;
  name: string;
  icon: string;
  color: string;
  streak: number;
  lastCompleted: string | null; // ISO Date
  history: string[]; // Array of ISO dates
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface AppState {
  categories: Category[];
  trackers: Tracker[];
  userName: string;
  totalXP: number;
}
