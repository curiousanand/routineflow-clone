export interface User {
  id: string;
  email: string;
  fullName: string | null;
  avatarUrl: string | null;
  timezone: string;
  createdAt: string;
  updatedAt: string;
  subscriptionTier: 'free' | 'premium';
  subscriptionExpiresAt: string | null;
}

export interface Habit {
  id: string;
  userId: string;
  name: string;
  description: string | null;
  category: string | null;
  color: string;
  icon: string;
  frequencyType: 'daily' | 'weekly' | 'custom';
  frequencyValue: Record<string, any>;
  reminderEnabled: boolean;
  reminderTime: string | null;
  targetValue: number;
  targetUnit: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  orderIndex: number;
}

export interface HabitCompletion {
  id: string;
  habitId: string;
  userId: string;
  completedAt: string;
  completionDate: string;
  value: number;
  notes: string | null;
  createdAt: string;
}

export interface HabitStreak {
  id: string;
  habitId: string;
  userId: string;
  currentStreak: number;
  longestStreak: number;
  lastCompletionDate: string | null;
  updatedAt: string;
}

export interface NotificationPreferences {
  id: string;
  userId: string;
  pushEnabled: boolean;
  emailEnabled: boolean;
  dailySummaryEnabled: boolean;
  weeklyReportEnabled: boolean;
  achievementNotifications: boolean;
  quietHoursStart: string | null;
  quietHoursEnd: string | null;
  updatedAt: string;
}

export interface CreateHabitRequest {
  name: string;
  description?: string;
  category?: string;
  color?: string;
  icon?: string;
  frequencyType: 'daily' | 'weekly' | 'custom';
  frequencyValue?: Record<string, any>;
  reminderEnabled?: boolean;
  reminderTime?: string;
  targetValue?: number;
  targetUnit?: string;
}

export interface UpdateHabitRequest {
  name?: string;
  description?: string;
  category?: string;
  color?: string;
  icon?: string;
  frequencyType?: 'daily' | 'weekly' | 'custom';
  frequencyValue?: Record<string, any>;
  reminderEnabled?: boolean;
  reminderTime?: string;
  targetValue?: number;
  targetUnit?: string;
  isActive?: boolean;
}

export interface CompleteHabitRequest {
  completionDate: string;
  value?: number;
  notes?: string;
}

export interface DashboardAnalytics {
  totalHabits: number;
  activeHabits: number;
  completionRate: number;
  currentStreaks: number;
  longestStreaks: HabitStreak[];
  recentActivity: HabitCompletion[];
}

export interface HabitAnalytics {
  habit: Habit;
  completionHistory: HabitCompletion[];
  streakHistory: StreakData[];
  insights: AnalyticsInsight[];
}

export interface StreakData {
  date: string;
  streak: number;
  completed: boolean;
}

export interface AnalyticsInsight {
  type: 'improvement' | 'decline' | 'consistency' | 'milestone';
  message: string;
  data?: any;
}

export interface TrendData {
  period: string;
  completionRate: number;
  totalCompletions: number;
  averageStreak: number;
}

export interface CategoryData {
  category: string;
  count: number;
  completionRate: number;
  averageStreak: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  fullName: string;
}

export interface UpdateProfileData {
  fullName?: string;
  avatarUrl?: string;
  timezone?: string;
}

export interface HabitFilter {
  active?: boolean;
  category?: string;
  search?: string;
}

export interface Notification {
  id?: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  duration?: number;
}

export type Theme = 'light' | 'dark' | 'system';
