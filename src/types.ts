export type Priority = 'High Priority' | 'Medium Priority' | 'Low Priority';

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  dueDate: string;
  completed: boolean;
  subtasks?: Subtask[];
  collaborators?: string[];
  category?: string;
  createdAt: string;
}

export interface UserStats {
  productivityScore: number;
  completedTasksToday: number;
  totalTasksToday: number;
  streakDays: number;
  avgTasksPerDay: number;
}