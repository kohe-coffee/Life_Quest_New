
export interface Task {
  id: string;
  title: string;
  isDone: boolean;
}

export interface Quest {
  id: string;
  title: string;
  tasks: Task[];
  progress: number;
  startDate: string;
  endDate?: string;
  status: 'ongoing' | 'completed';
}

export interface Reward {
  id: string;
  title: string;
  weight: number; // 抽選の重み
}

export interface Badge {
  id: string;
  questTitle: string;
  achievedDate: string;
  duration: number; // 日数
}

// Navigationの型定義
export type RootStackParamList = {
  Main: undefined;
  RewardDraw: { questId: string };
};

export type HomeStackParamList = {
  QuestList: undefined;
  QuestDetail: { questId: string };
};

export type TabParamList = {
  Home: undefined;
  Badges: undefined;
  Settings: undefined;
};
