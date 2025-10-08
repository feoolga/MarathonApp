// Типы для твоего приложения
export interface Marathon {
  id: number;
  title: string;
  description: string;
  duration: number;
  coverImage: string;
  isActive: boolean;
}

export interface Task {
  id: number;
  marathonId: number;
  day: number;
  title: string;
  description: string;
  videoUrl: string;
  taskText: string;
}

export interface UserProgress {
  id: number;
  userId: number;
  marathonId: number;
  currentDay: number;
  completedTasks: number[];
  startDate: string;
}