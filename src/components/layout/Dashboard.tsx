import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Progress } from '@/components/ui/Progress';
import { HabitCard } from '@/components/habits/HabitCard';
import { HabitForm } from '@/components/forms/HabitForm';
import { useDemoStore } from '@/stores/demoStore';
import { useUIStore } from '@/stores/uiStore';
import type { Habit } from '@/types';
import { Plus, Target, TrendingUp, Calendar, LogOut } from 'lucide-react';
import { formatDate } from '@/utils';

export function Dashboard() {
  const { user, logout, habits, fetchHabits, deleteHabit, isLoading } = useDemoStore();
  const { addNotification } = useUIStore();
  
  const [showHabitForm, setShowHabitForm] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    fetchHabits();
  }, [fetchHabits]);

  const handleLogout = async () => {
    try {
      await logout();
      addNotification({
        type: 'success',
        title: 'Logged out',
        message: 'You have been successfully logged out.',
      });
    } catch {
      addNotification({
        type: 'error',
        title: 'Logout failed',
        message: 'Please try again.',
      });
    }
  };

  const handleEditHabit = (habit: Habit) => {
    setEditingHabit(habit);
    setShowHabitForm(true);
  };

  const handleDeleteHabit = async (habitId: string) => {
    try {
      await deleteHabit(habitId);
    } catch {
      throw new Error('Failed to delete habit');
    }
  };

  const handleHabitFormSuccess = () => {
    fetchHabits();
  };

  const handleCloseHabitForm = () => {
    setShowHabitForm(false);
    setEditingHabit(null);
  };

  const filteredHabits = selectedCategory === 'all' 
    ? habits 
    : habits.filter(habit => habit.category === selectedCategory);

  const categories = ['all', ...Array.from(new Set(habits.map(h => h.category).filter((c): c is string => Boolean(c))))];
  
  const today = new Date().toISOString().split('T')[0];
  const completedToday = habits.filter(() => {
    // This is a simplified check - in a real app you'd check actual completion records
    return false; // Placeholder
  }).length;

  const completionRate = habits.length > 0 ? (completedToday / habits.length) * 100 : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-gray-900">RoutineFlow</h1>
              <Badge variant="secondary">Dashboard</Badge>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600">
                Welcome, {user?.fullName || user?.email}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="flex items-center space-x-2"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Habits</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{habits.length}</div>
              <p className="text-xs text-muted-foreground">
                Active habits
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed Today</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{completedToday}</div>
              <p className="text-xs text-muted-foreground">
                {formatDate(today)}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{Math.round(completionRate)}%</div>
              <p className="text-xs text-muted-foreground">
                Daily goal
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Streaks</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {habits.filter(h => h.isActive).length}
              </div>
              <p className="text-xs text-muted-foreground">
                Current streaks
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Category Filter */}
        <div className="mb-6">
          <div className="flex items-center space-x-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="whitespace-nowrap"
              >
                {category === 'all' ? 'All Habits' : category}
              </Button>
            ))}
          </div>
        </div>

        {/* Habits Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                {selectedCategory === 'all' ? 'All Habits' : `${selectedCategory} Habits`}
              </h2>
              <p className="text-sm text-gray-600">
                {filteredHabits.length} habit{filteredHabits.length !== 1 ? 's' : ''}
              </p>
            </div>
            
            <Button
              onClick={() => setShowHabitForm(true)}
              className="flex items-center space-x-2"
            >
              <Plus className="h-4 w-4" />
              <span>Add Habit</span>
            </Button>
          </div>

          {isLoading ? (
            <div className="text-center py-12">
              <div className="text-gray-500">Loading habits...</div>
            </div>
          ) : filteredHabits.length === 0 ? (
            <Card className="text-center py-12">
              <CardContent>
                <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {selectedCategory === 'all' ? 'No habits yet' : `No ${selectedCategory} habits`}
                </h3>
                <p className="text-gray-600 mb-4">
                  {selectedCategory === 'all' 
                    ? 'Create your first habit to get started on building better routines.'
                    : `Create a ${selectedCategory} habit to get started.`
                  }
                </p>
                <Button onClick={() => setShowHabitForm(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Habit
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredHabits.map((habit) => (
                <HabitCard
                  key={habit.id}
                  habit={habit}
                  onEdit={handleEditHabit}
                  onDelete={handleDeleteHabit}
                  isCompleted={false} // This would be calculated from actual completion data
                  streak={0} // This would be fetched from the database
                />
              ))}
            </div>
          )}
        </div>

        {/* Progress Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Today&apos;s Progress</CardTitle>
            <CardDescription>
              Track your daily habit completion progress
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Overall Progress</span>
                <span className="text-sm text-gray-600">
                  {completedToday} of {habits.length} habits completed
                </span>
              </div>
              <Progress value={completionRate} className="w-full" />
              <div className="text-xs text-gray-500 text-center">
                {completionRate >= 100 ? '🎉 All habits completed today!' : 'Keep going!'}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Habit Form Dialog */}
      <HabitForm
        habit={editingHabit}
        isOpen={showHabitForm}
        onClose={handleCloseHabitForm}
        onSuccess={handleHabitFormSuccess}
      />
    </div>
  );
}
