import React, { useEffect, useState, useCallback, useMemo } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useQuery, useMutation } from '@tanstack/react-query';
import createContextHook from '@nkzw/create-context-hook';
import { VerseWithCommentary } from '@/types/verse';
import { getDailyVerse } from '@/mocks/verses';

interface AppState {
  favorites: string[];
  reflections: Record<string, string>;
  streak: number;
  lastVisitDate: string;
  dailyReminderEnabled: boolean;
  reminderTime: string;
  selectedVerse: VerseWithCommentary;
  amenCount: Record<string, number>;
}

const STORAGE_KEY = 'fearless_faith_state';

const defaultState: AppState = {
  favorites: [],
  reflections: {},
  streak: 1,
  lastVisitDate: new Date().toISOString().split('T')[0],
  dailyReminderEnabled: false,
  reminderTime: '08:00',
  selectedVerse: getDailyVerse(),
  amenCount: {},
};

export const [AppProvider, useApp] = createContextHook(() => {
  const [state, setState] = useState<AppState>(defaultState);

  const stateQuery = useQuery({
    queryKey: ['app-state'],
    queryFn: async () => {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Partial<AppState>;
        return { ...defaultState, ...parsed, selectedVerse: getDailyVerse() };
      }
      return defaultState;
    },
  });

  const saveMutation = useMutation({
    mutationFn: async (newState: AppState) => {
      const toSave = {
        favorites: newState.favorites,
        reflections: newState.reflections,
        streak: newState.streak,
        lastVisitDate: newState.lastVisitDate,
        dailyReminderEnabled: newState.dailyReminderEnabled,
        reminderTime: newState.reminderTime,
        amenCount: newState.amenCount,
      };
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    },
  });

  useEffect(() => {
    if (stateQuery.data) {
      const today = new Date().toISOString().split('T')[0];
      const data = stateQuery.data;
      let newStreak = data.streak;
      let newLastVisit = data.lastVisitDate;

      if (data.lastVisitDate !== today) {
        const lastDate = new Date(data.lastVisitDate);
        const todayDate = new Date(today);
        const diffDays = Math.floor(
          (todayDate.getTime() - lastDate.getTime()) / 86400000
        );
        if (diffDays === 1) {
          newStreak = data.streak + 1;
        } else if (diffDays > 1) {
          newStreak = 1;
        }
        newLastVisit = today;
      }

      setState({
        ...data,
        streak: newStreak,
        lastVisitDate: newLastVisit,
        selectedVerse: getDailyVerse(),
      });
    }
  }, [stateQuery.data]);

  const updateState = useCallback(
    (updates: Partial<AppState>) => {
      setState((prev) => {
        const next = { ...prev, ...updates };
        saveMutation.mutate(next);
        return next;
      });
    },
    [saveMutation]
  );

  const toggleFavorite = useCallback(
    (verseId: string) => {
      setState((prev) => {
        const isFav = prev.favorites.includes(verseId);
        const newFavorites = isFav
          ? prev.favorites.filter((id) => id !== verseId)
          : [...prev.favorites, verseId];
        const next = { ...prev, favorites: newFavorites };
        saveMutation.mutate(next);
        return next;
      });
    },
    [saveMutation]
  );

  const isFavorite = useCallback(
    (verseId: string) => state.favorites.includes(verseId),
    [state.favorites]
  );

  const saveReflection = useCallback(
    (verseId: string, text: string) => {
      setState((prev) => {
        const next = {
          ...prev,
          reflections: { ...prev.reflections, [verseId]: text },
        };
        saveMutation.mutate(next);
        return next;
      });
    },
    [saveMutation]
  );

  const getReflection = useCallback(
    (verseId: string) => state.reflections[verseId] ?? '',
    [state.reflections]
  );

  const incrementAmen = useCallback(
    (verseId: string) => {
      setState((prev) => {
        const current = prev.amenCount[verseId] ?? 0;
        const next = {
          ...prev,
          amenCount: { ...prev.amenCount, [verseId]: current + 1 },
        };
        saveMutation.mutate(next);
        return next;
      });
    },
    [saveMutation]
  );

  const getAmenCount = useCallback(
    (verseId: string) => state.amenCount[verseId] ?? 0,
    [state.amenCount]
  );

  const setSelectedVerse = useCallback((verse: VerseWithCommentary) => {
    setState((prev) => ({ ...prev, selectedVerse: verse }));
  }, []);

  const toggleDailyReminder = useCallback(() => {
    updateState({ dailyReminderEnabled: !state.dailyReminderEnabled });
  }, [state.dailyReminderEnabled, updateState]);

  return useMemo(
    () => ({
      ...state,
      isLoading: stateQuery.isLoading,
      toggleFavorite,
      isFavorite,
      saveReflection,
      getReflection,
      incrementAmen,
      getAmenCount,
      setSelectedVerse,
      toggleDailyReminder,
      updateState,
    }),
    [
      state,
      stateQuery.isLoading,
      toggleFavorite,
      isFavorite,
      saveReflection,
      getReflection,
      incrementAmen,
      getAmenCount,
      setSelectedVerse,
      toggleDailyReminder,
      updateState,
    ]
  );
});
