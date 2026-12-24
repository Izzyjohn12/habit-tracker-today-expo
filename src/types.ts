export interface AppItem {
  id: string;
  title: string;
  done: boolean;
  createdAt: number;
}
export type AppTab = 'home' | 'stats' | 'settings';