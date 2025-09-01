import { useState, useEffect } from 'react'

const STORAGE_KEY = 'digital-habit-garden-habits'

export const useHabits = () => {
  const [habits, setHabits] = useState([])

  // Load habits from localStorage on mount
  useEffect(() => {
    try {
      const savedHabits = localStorage.getItem(STORAGE_KEY)
      if (savedHabits) {
        setHabits(JSON.parse(savedHabits))
      }
    } catch (error) {
      console.error('Error loading habits from localStorage:', error)
    }
  }, [])

  // Save habits to localStorage whenever habits change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(habits))
    } catch (error) {
      console.error('Error saving habits to localStorage:', error)
    }
  }, [habits])

  const addHabit = (habitData) => {
    setHabits(prev => [...prev, habitData])
  }

  const editHabit = (updatedHabit) => {
    setHabits(prev => 
      prev.map(habit => 
        habit.id === updatedHabit.id ? updatedHabit : habit
      )
    )
  }

  const deleteHabit = (habitId) => {
    setHabits(prev => prev.filter(habit => habit.id !== habitId))
  }

  const completeHabit = (habitId) => {
    const today = new Date().toISOString().split('T')[0]
    
    setHabits(prev => 
      prev.map(habit => {
        if (habit.id !== habitId) return habit

        // Check if already completed today
        const isCompletedToday = habit.completedDates?.some(date => 
          date.split('T')[0] === today
        )
        
        if (isCompletedToday) return habit

        const newCompletedDates = [...(habit.completedDates || []), new Date().toISOString()]
        const newStreak = calculateNewStreak(newCompletedDates)
        const newBestStreak = Math.max(habit.bestStreak || 0, newStreak)
        const newGrowthStage = calculateGrowthStage(newStreak, habit.growthStage || 0)

        return {
          ...habit,
          completedDates: newCompletedDates,
          streak: newStreak,
          bestStreak: newBestStreak,
          growthStage: newGrowthStage
        }
      })
    )
  }

  const skipHabit = (habitId) => {
    setHabits(prev => 
      prev.map(habit => {
        if (habit.id !== habitId) return habit

        // Reset streak when skipping
        const newGrowthStage = Math.max(0, habit.growthStage - 1)

        return {
          ...habit,
          streak: 0,
          growthStage: newGrowthStage
        }
      })
    )
  }

  const calculateNewStreak = (completedDates) => {
    if (!completedDates || completedDates.length === 0) return 0

    const sortedDates = completedDates
      .map(date => new Date(date).toDateString())
      .sort((a, b) => new Date(b) - new Date(a))

    let streak = 1
    const today = new Date().toDateString()
    
    if (sortedDates[0] !== today) return 0

    for (let i = 1; i < sortedDates.length; i++) {
      const currentDate = new Date(sortedDates[i])
      const previousDate = new Date(sortedDates[i - 1])
      const daysDiff = (previousDate - currentDate) / (1000 * 60 * 60 * 24)

      if (daysDiff === 1) {
        streak++
      } else {
        break
      }
    }

    return streak
  }

  const calculateGrowthStage = (streak, currentStage) => {
    // Growth stages based on streak:
    // 0: Seed (0 days)
    // 1: Sprout (1-2 days)
    // 2: Small Plant (3-6 days)
    // 3: Flower (7-13 days)
    // 4: Tree (14+ days)
    
    if (streak === 0) return 0
    if (streak <= 2) return Math.max(currentStage, 1)
    if (streak <= 6) return Math.max(currentStage, 2)
    if (streak <= 13) return Math.max(currentStage, 3)
    return 4
  }

  const getHabitStats = () => {
    const totalHabits = habits.length
    const completedToday = habits.filter(habit => {
      const today = new Date().toDateString()
      return habit.completedDates?.some(date => 
        new Date(date).toDateString() === today
      )
    }).length

    const totalCompletions = habits.reduce((sum, habit) => 
      sum + (habit.completedDates?.length || 0), 0
    )

    const averageStreak = totalHabits > 0 
      ? habits.reduce((sum, habit) => sum + (habit.streak || 0), 0) / totalHabits 
      : 0

    const longestStreak = habits.reduce((max, habit) => 
      Math.max(max, habit.bestStreak || 0), 0
    )

    return {
      totalHabits,
      completedToday,
      totalCompletions,
      averageStreak: Math.round(averageStreak * 10) / 10,
      longestStreak,
      completionRate: totalHabits > 0 ? Math.round((completedToday / totalHabits) * 100) : 0
    }
  }

  return {
    habits,
    addHabit,
    editHabit,
    deleteHabit,
    completeHabit,
    skipHabit,
    getHabitStats
  }
}

