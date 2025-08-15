import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Theme, Notification } from '@/types';

interface UIState {
  theme: Theme;
  sidebarOpen: boolean;
  notifications: Notification[];
  isOnline: boolean;
}

interface UIActions {
  setTheme: (theme: Theme) => void;
  toggleSidebar: () => void;
  addNotification: (notification: Notification) => void;
  removeNotification: (id: string) => void;
  setOnlineStatus: (isOnline: boolean) => void;
}

type UIStore = UIState & UIActions;

export const useUIStore = create<UIStore>()(
  persist(
    (set, get) => ({
      theme: 'system',
      sidebarOpen: false,
      notifications: [],
      isOnline: navigator.onLine,

      setTheme: (theme) => set({ theme }),
      
      toggleSidebar: () => set(state => ({ sidebarOpen: !state.sidebarOpen })),
      
      addNotification: (notification) => {
        const id = notification.id || Math.random().toString(36).substr(2, 9);
        const notificationWithId = { ...notification, id };
        
        set(state => ({ 
          notifications: [...state.notifications, notificationWithId] 
        }));

        // Auto-remove notification after duration or default 5 seconds
        const duration = notification.duration || 5000;
        setTimeout(() => {
          get().removeNotification(id);
        }, duration);
      },
      
      removeNotification: (id) => set(state => ({
        notifications: state.notifications.filter(n => n.id !== id)
      })),
      
      setOnlineStatus: (isOnline) => set({ isOnline }),
    }),
    {
      name: 'routineflow-ui',
      partialize: (state) => ({ theme: state.theme }),
    }
  )
);

// Listen for online/offline events
if (typeof window !== 'undefined') {
  window.addEventListener('online', () => {
    useUIStore.getState().setOnlineStatus(true);
  });
  
  window.addEventListener('offline', () => {
    useUIStore.getState().setOnlineStatus(false);
  });
}
