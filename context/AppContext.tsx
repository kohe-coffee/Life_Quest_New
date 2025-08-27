
import React, { createContext, useState, useContext, ReactNode } from 'react';
import { Quest, Task, Reward, Badge } from '../types';

// --- サンプルデータ ---
const initialQuests: Quest[] = [
  {
    id: 'q1',
    title: 'React Nativeをマスターする',
    tasks: [
      { id: 't1-1', title: 'コンポーネントの基礎を学ぶ', isDone: true },
      { id: 't1-2', title: 'React Navigationを導入する', isDone: true },
      { id: 't1-3', title: '状態管理ライブラリを試す', isDone: false },
      { id: 't1-4', title: 'アプリをビルドして公開する', isDone: false },
    ],
    progress: 50,
    startDate: new Date().toISOString(),
    status: 'ongoing',
  },
  {
    id: 'q2',
    title: '健康的な生活を送る',
    tasks: [
      { id: 't2-1', title: '毎日7時間睡眠をとる', isDone: true },
      { id: 't2-2', title: '週に3回運動する', isDone: false },
      { id: 't2-3', title: '水を1日2リットル飲む', isDone: false },
    ],
    progress: 33,
    startDate: new Date().toISOString(),
    status: 'ongoing',
  },
];

const initialRewards: Reward[] = [
    { id: 'r1', title: '好きなケーキを食べる', weight: 5 },
    { id: 'r2', title: '映画を観る', weight: 10 },
    { id: 'r3', title: '新しいガジェットを買う', weight: 1 },
    { id: 'r4', title: '1時間ゲームする', weight: 8 },
    { id: 'r5', title: '温泉に行く', weight: 2 },
];

// --- Contextの定義 ---
interface AppContextType {
  quests: Quest[];
  rewards: Reward[];
  badges: Badge[];
  getQuestById: (id: string) => Quest | undefined;
  toggleTask: (questId: string, taskId: string) => void;
  completeQuest: (questId: string, rewardTitle: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [quests, setQuests] = useState<Quest[]>(initialQuests);
  const [rewards] = useState<Reward[]>(initialRewards);
  const [badges, setBadges] = useState<Badge[]>([]);

  const getQuestById = (id: string) => quests.find(q => q.id === id);

  const updateQuestProgress = (quest: Quest) => {
      const completedTasks = quest.tasks.filter(t => t.isDone).length;
      quest.progress = Math.round((completedTasks / quest.tasks.length) * 100);
  };

  const toggleTask = (questId: string, taskId: string) => {
    setQuests(prevQuests =>
      prevQuests.map(quest => {
        if (quest.id === questId) {
          const newTasks = quest.tasks.map(task => {
            if (task.id === taskId) {
              return { ...task, isDone: !task.isDone };
            }
            return task;
          });
          const updatedQuest = { ...quest, tasks: newTasks };
          updateQuestProgress(updatedQuest);
          return updatedQuest;
        }
        return quest;
      })
    );
  };

  const completeQuest = (questId: string, rewardTitle: string) => {
      const questToComplete = quests.find(q => q.id === questId);
      if (!questToComplete) return;

      // 1. バッジを作成
      const newBadge: Badge = {
          id: `b-${Date.now()}`,
          questTitle: questToComplete.title,
          achievedDate: new Date().toISOString(),
          duration: Math.ceil((new Date().getTime() - new Date(questToComplete.startDate).getTime()) / (1000 * 60 * 60 * 24)),
      };
      setBadges(prev => [...prev, newBadge]);

      // 2. クエストをリストから削除（またはstatusを'completed'に変更）
      setQuests(prev => prev.filter(q => q.id !== questId));

      console.log(`クエスト「${questToComplete.title}」達成！ご褒美: ${rewardTitle}`);
  };


  return (
    <AppContext.Provider value={{ quests, rewards, badges, getQuestById, toggleTask, completeQuest }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
