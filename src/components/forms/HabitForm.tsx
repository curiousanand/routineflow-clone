import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/Dialog';
import { useDemoStore } from '@/stores/demoStore';
import { useUIStore } from '@/stores/uiStore';
import type { Habit, CreateHabitRequest, UpdateHabitRequest } from '@/types';
import { getRandomColor, getRandomIcon } from '@/utils';

const habitSchema = z.object({
  name: z.string().min(1, 'Habit name is required'),
  description: z.string().optional(),
  category: z.string().optional(),
  color: z.string().optional(),
  icon: z.string().optional(),
  frequencyType: z.enum(['daily', 'weekly', 'custom']),
  frequencyValue: z.record(z.string(), z.unknown()).optional(),
  reminderEnabled: z.boolean().optional(),
  reminderTime: z.string().optional(),
  targetValue: z.number().min(1, 'Target value must be at least 1'),
  targetUnit: z.string().optional(),
});

type HabitFormData = z.infer<typeof habitSchema>;

interface HabitFormProps {
  habit?: Habit | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export function HabitForm({ habit, isOpen, onClose, onSuccess }: HabitFormProps) {
  const { createHabit, updateHabit, isLoading } = useDemoStore();
  const { addNotification } = useUIStore();
  const isEditing = !!habit;

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm<HabitFormData>({
    resolver: zodResolver(habitSchema),
    defaultValues: {
      frequencyType: 'daily',
      targetValue: 1,
      targetUnit: 'times',
      reminderEnabled: false,
    },
  });

  const reminderEnabled = watch('reminderEnabled');

  useEffect(() => {
    if (habit) {
      // Editing existing habit
      setValue('name', habit.name);
      setValue('description', habit.description || '');
      setValue('category', habit.category || '');
      setValue('color', habit.color);
      setValue('icon', habit.icon);
      setValue('frequencyType', habit.frequencyType);
      setValue('frequencyValue', habit.frequencyValue);
      setValue('reminderEnabled', habit.reminderEnabled);
      setValue('reminderTime', habit.reminderTime || '');
      setValue('targetValue', habit.targetValue);
      setValue('targetUnit', habit.targetUnit);
    } else {
      // Creating new habit
      reset();
      setValue('color', getRandomColor());
      setValue('icon', getRandomIcon());
    }
  }, [habit, setValue, reset]);

  const onSubmit = async (data: HabitFormData) => {
    try {
      if (isEditing && habit) {
        const updateData: UpdateHabitRequest = {
          name: data.name,
          description: data.description,
          category: data.category,
          color: data.color,
          icon: data.icon,
          frequencyType: data.frequencyType,
          frequencyValue: data.frequencyValue,
          reminderEnabled: data.reminderEnabled,
          reminderTime: data.reminderTime,
          targetValue: data.targetValue,
          targetUnit: data.targetUnit,
        };
        await updateHabit(habit.id, updateData);
        addNotification({
          type: 'success',
          title: 'Habit updated!',
          message: 'Your habit has been updated successfully.',
        });
      } else {
        const createData: CreateHabitRequest = {
          name: data.name,
          description: data.description,
          category: data.category,
          color: data.color,
          icon: data.icon,
          frequencyType: data.frequencyType,
          frequencyValue: data.frequencyValue,
          reminderEnabled: data.reminderEnabled,
          reminderTime: data.reminderTime,
          targetValue: data.targetValue,
          targetUnit: data.targetUnit,
        };
        await createHabit(createData);
        addNotification({
          type: 'success',
          title: 'Habit created!',
          message: 'Your new habit has been created successfully.',
        });
      }
      
      onSuccess?.();
      onClose();
      reset();
    } catch (error) {
      addNotification({
        type: 'error',
        title: isEditing ? 'Update failed' : 'Creation failed',
        message: error instanceof Error ? error.message : 'Please try again.',
      });
    }
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? 'Edit Habit' : 'Create New Habit'}
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium">
              Habit Name *
            </label>
            <Input
              id="name"
              placeholder="e.g., Morning Exercise"
              {...register('name')}
              className={errors.name ? 'border-red-500' : ''}
            />
            {errors.name && (
              <p className="text-sm text-red-500">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="description" className="text-sm font-medium">
              Description
            </label>
            <Input
              id="description"
              placeholder="Optional description"
              {...register('description')}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="category" className="text-sm font-medium">
              Category
            </label>
            <Input
              id="category"
              placeholder="e.g., Fitness, Work, Learning"
              {...register('category')}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="color" className="text-sm font-medium">
                Color
              </label>
              <Input
                id="color"
                type="color"
                {...register('color')}
                className="h-10 w-full"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="icon" className="text-sm font-medium">
                Icon
              </label>
              <Input
                id="icon"
                placeholder="Icon name"
                {...register('icon')}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="frequencyType" className="text-sm font-medium">
              Frequency
            </label>
            <select
              {...register('frequencyType')}
              className="w-full h-10 px-3 py-2 border border-input rounded-md bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            >
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="custom">Custom</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="targetValue" className="text-sm font-medium">
                Target Value
              </label>
              <Input
                id="targetValue"
                type="number"
                min="1"
                placeholder="1"
                {...register('targetValue', { valueAsNumber: true })}
                className={errors.targetValue ? 'border-red-500' : ''}
              />
              {errors.targetValue && (
                <p className="text-sm text-red-500">{errors.targetValue.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <label htmlFor="targetUnit" className="text-sm font-medium">
                Unit
              </label>
              <Input
                id="targetUnit"
                placeholder="times, minutes, etc."
                {...register('targetUnit')}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                {...register('reminderEnabled')}
                className="rounded border-gray-300"
              />
              <span className="text-sm font-medium">Enable reminders</span>
            </label>
          </div>

          {reminderEnabled && (
            <div className="space-y-2">
              <label htmlFor="reminderTime" className="text-sm font-medium">
                Reminder Time
              </label>
              <Input
                id="reminderTime"
                type="time"
                {...register('reminderTime')}
              />
            </div>
          )}

          <div className="flex space-x-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1"
              disabled={isLoading}
            >
              {isLoading 
                ? (isEditing ? 'Updating...' : 'Creating...') 
                : (isEditing ? 'Update Habit' : 'Create Habit')
              }
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
