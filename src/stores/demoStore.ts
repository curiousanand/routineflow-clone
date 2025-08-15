import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, Habit, CreateHabitRequest, UpdateHabitRequest, CompleteHabitRequest } from '@/types';
import { getRandomColor, getRandomIcon } from '@/utils';

// Demo data
const demoUser: User = {
  id: 'demo-user-id',
  email: 'demo@routineflow.com',
  fullName: 'Demo User',
  avatarUrl: null,
  timezone: 'UTC',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  subscriptionTier: 'free',
  subscriptionExpiresAt: null,
};

const demoHabits: Habit[] = [
  {
    id: '1',
    userId: 'demo-user-id',
    name: 'Morning Exercise',
    description: '30 minutes of cardio or strength training',
    category: 'Fitness',
    color: '#3B82F6',
    icon: 'dumbbell',
    frequencyType: 'daily',
    frequencyValue: {},
    reminderEnabled: true,
    reminderTime: '07:00',
    targetValue: 1,
    targetUnit: 'times',
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    orderIndex: 0,
  },
  {
    id: '2',
    userId: 'demo-user-id',
    name: 'Read 30 Minutes',
    description: 'Read a book or educational content',
    category: 'Learning',
    color: '#10B981',
    icon: 'book',
    frequencyType: 'daily',
    frequencyValue: {},
    reminderEnabled: true,
    reminderTime: '20:00',
    targetValue: 30,
    targetUnit: 'minutes',
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    orderIndex: 1,
  },
  {
    id: '3',
    userId: 'demo-user-id',
    name: 'Drink Water',
    description: 'Stay hydrated throughout the day',
    category: 'Health',
    color: '#06B6D4',
    icon: 'droplet',
    frequencyType: 'daily',
    frequencyValue: {},
    reminderEnabled: false,
    reminderTime: null,
    targetValue: 8,
    targetUnit: 'glasses',
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    orderIndex: 2,
  },
];

interface DemoStore {
  // Auth state
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  
  // Habits state
  habits: Habit[];
  selectedHabit: Habit | null;
  
  // Auth actions
  login: (credentials: { email: string; password: string }) => Promise<void>;
  register: (data: { email: string; password: string; fullName: string }) => Promise<void>;
  logout: () => Promise<void>;
  
  // Habit actions
  fetchHabits: () => Promise<void>;
  createHabit: (data: CreateHabitRequest) => Promise<void>;
  updateHabit: (id: string, data: UpdateHabitRequest) => Promise<void>;
  deleteHabit: (id: string) => Promise<void>;
  completeHabit: (id: string, data: CompleteHabitRequest) => Promise<void>;
  setSelectedHabit: (habit: Habit | null) => void;
  refreshSession: () => Promise<void>;
}

export const useDemoStore = create<DemoStore>()(
  persist(
    (set, get) => ({
      // Auth state
      user: null as User | null,
      isAuthenticated: false,
      isLoading: false,
      
      // Habits state
      habits: [] as Habit[],
      selectedHabit: null as Habit | null,
      
      // Auth actions
      login: async (credentials: { email: string; password: string }) => {
        set({ isLoading: true });
        
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        if (credentials.email === 'demo@routineflow.com' && credentials.password === 'demo123') {
          set({ 
            user: demoUser, 
            isAuthenticated: true, 
            isLoading: false,
            habits: demoHabits 
          });
        } else {
          set({ isLoading: false });
          throw new Error('Invalid credentials. Use demo@routineflow.com / demo123');
        }
      },
      
      register: async (data: { email: string; password: string; fullName: string }) => {
        set({ isLoading: true });
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const newUser = { ...demoUser, email: data.email, fullName: data.fullName };
        set({ 
          user: newUser, 
          isAuthenticated: true, 
          isLoading: false,
          habits: demoHabits 
        });
      },
      
      logout: async () => {
        set({ isLoading: true });
        await new Promise(resolve => setTimeout(resolve, 500));
        set({ 
          user: null, 
          isAuthenticated: false, 
          isLoading: false,
          habits: [],
          selectedHabit: null
        });
      },
      
      // Habit actions
      fetchHabits: async () => {
        set({ isLoading: true });
        await new Promise(resolve => setTimeout(resolve, 500));
        set({ habits: get().habits, isLoading: false });
      },
      
      createHabit: async (data: CreateHabitRequest) => {
        set({ isLoading: true });
        await new Promise(resolve => setTimeout(resolve, 500));
        
        const newHabit: Habit = {
          id: Math.random().toString(36).substr(2, 9),
          userId: 'demo-user-id',
          name: data.name,
          description: data.description || '',
          category: data.category || '',
          color: data.color || getRandomColor(),
          icon: data.icon || getRandomIcon(),
          frequencyType: data.frequencyType,
          frequencyValue: data.frequencyValue || {},
          reminderEnabled: data.reminderEnabled || false,
          reminderTime: data.reminderTime || null,
          targetValue: data.targetValue || 1,
          targetUnit: data.targetUnit || 'times',
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          orderIndex: get().habits.length,
        };
        
        set(state => ({ 
          habits: [...state.habits, newHabit], 
          isLoading: false 
        }));
      },
      
      updateHabit: async (id: string, data: UpdateHabitRequest) => {
        set({ isLoading: true });
        await new Promise(resolve => setTimeout(resolve, 500));
        
        set(state => ({
          habits: state.habits.map(habit =>
            habit.id === id ? { ...habit, ...data, updatedAt: new Date().toISOString() } : habit
          ),
          selectedHabit: state.selectedHabit?.id === id 
            ? { ...state.selectedHabit, ...data, updatedAt: new Date().toISOString() } 
            : state.selectedHabit,
          isLoading: false
        }));
      },
      
      deleteHabit: async (id: string) => {
        set({ isLoading: true });
        await new Promise(resolve => setTimeout(resolve, 500));
        
        set(state => ({
          habits: state.habits.filter(habit => habit.id !== id),
          selectedHabit: state.selectedHabit?.id === id ? null : state.selectedHabit,
          isLoading: false
        }));
      },
      
      completeHabit: async (id: string, data: CompleteHabitRequest) => {
        set({ isLoading: true });
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // In a real app, this would create a completion record
        // For demo purposes, we'll just mark it as completed for today
        set({ isLoading: false });
      },
      
      setSelectedHabit: (habit: Habit | null) => set({ selectedHabit: habit }),
      
      refreshSession: async () => {
        // Check if user is logged in (demo mode)
        const isLoggedIn = localStorage.getItem('demo-auth') === 'true';
        if (isLoggedIn) {
          set({ user: demoUser, isAuthenticated: true, habits: demoHabits });
        }
      },
    }),
    {
      name: 'routineflow-demo',
      partialize: (state) => ({ 
        user: state.user, 
        isAuthenticated: state.isAuthenticated,
        habits: state.habits 
      }),
    }
  )
);
