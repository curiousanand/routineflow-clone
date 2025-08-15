import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/Dialog';
import { useDemoStore } from '@/stores/demoStore';
import { useUIStore } from '@/stores/uiStore';
import type { Habit } from '@/types';

import { Check, Edit, Trash2 } from 'lucide-react';

interface HabitCardProps {
  habit: Habit;
  onEdit: (habit: Habit) => void;
  onDelete: (habitId: string) => void;
  isCompleted?: boolean;
  streak?: number;
}

export function HabitCard({ habit, onEdit, onDelete, isCompleted = false, streak = 0 }: HabitCardProps) {
  const { completeHabit, isLoading } = useDemoStore();
  const { addNotification } = useUIStore();

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleComplete = async () => {
    try {
      await completeHabit(habit.id, {
        completionDate: new Date().toISOString().split('T')[0],
        value: 1,
      });
      
      addNotification({
        type: 'success',
        title: 'Great job!',
        message: `You've completed "${habit.name}"!`,
      });
    } catch {
      addNotification({
        type: 'error',
        title: 'Error',
        message: 'Failed to mark habit as complete. Please try again.',
      });
    }
  };

  const handleDelete = async () => {
    try {
      await onDelete(habit.id);
      setShowDeleteConfirm(false);
      addNotification({
        type: 'success',
        title: 'Habit deleted',
        message: `"${habit.name}" has been removed.`,
      });
    } catch {
      addNotification({
        type: 'error',
        title: 'Error',
        message: 'Failed to delete habit. Please try again.',
      });
    }
  };

  const getIcon = (iconName: string) => {
    // Simple icon mapping - you can expand this with more icons
    const iconMap: Record<string, string> = {
      circle: '●',
      star: '★',
      heart: '♥',
      check: '✓',
      target: '🎯',
      lightning: '⚡',
      book: '📚',
      dumbbell: '🏋️',
      leaf: '🍃',
      sun: '☀️',
      moon: '🌙',
      fire: '🔥',
    };
    return iconMap[iconName] || '●';
  };

  return (
    <>
      <Card className={`relative overflow-hidden transition-all hover:shadow-md ${
        isCompleted ? 'bg-green-50 border-green-200' : ''
      }`}>
        <div 
          className="absolute left-0 top-0 bottom-0 w-1"
          style={{ backgroundColor: habit.color }}
        />
        
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-3">
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center text-white text-lg font-bold"
                style={{ backgroundColor: habit.color }}
              >
                {getIcon(habit.icon)}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{habit.name}</h3>
                {habit.category && (
                  <Badge variant="secondary" className="text-xs">
                    {habit.category}
                  </Badge>
                )}
              </div>
            </div>
            
            <div className="flex items-center space-x-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onEdit(habit)}
                className="h-8 w-8 p-0"
              >
                <Edit className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowDeleteConfirm(true)}
                className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          {habit.description && (
            <p className="text-sm text-gray-600 mt-2">{habit.description}</p>
          )}
        </CardHeader>

        <CardContent className="pt-0">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Target: {habit.targetValue} {habit.targetUnit}</span>
              <span className="text-gray-600">Frequency: {habit.frequencyType}</span>
            </div>

            {streak > 0 && (
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-orange-600">🔥 {streak} day streak</span>
              </div>
            )}

            <div className="flex items-center justify-between">
              <Button
                onClick={handleComplete}
                disabled={isLoading || isCompleted}
                className={`flex-1 ${
                  isCompleted 
                    ? 'bg-green-500 text-white hover:bg-green-600' 
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {isCompleted ? (
                  <>
                    <Check className="h-4 w-4 mr-2" />
                    Completed
                  </>
                ) : (
                  'Mark Complete'
                )}
              </Button>
            </div>

            {habit.reminderEnabled && habit.reminderTime && (
              <div className="text-xs text-gray-500 text-center">
                ⏰ Reminder at {habit.reminderTime}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Habit</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-gray-600">
              Are you sure you want to delete &quot;{habit.name}&quot;? This action cannot be undone.
            </p>
            <div className="flex space-x-2">
              <Button
                variant="outline"
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={handleDelete}
                className="flex-1"
              >
                Delete
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
