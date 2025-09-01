import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Calendar, TrendingUp, Award, Target, Flame, Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'

const ProgressTracker = ({ habits, stats }) => {
  const [selectedMonth, setSelectedMonth] = useState(new Date())

  // Generate calendar data for the selected month
  const generateCalendarData = () => {
    const year = selectedMonth.getFullYear()
    const month = selectedMonth.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const calendarDays = []
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      calendarDays.push(null)
    }

    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day)
      const dateString = date.toDateString()
      
      // Calculate completion rate for this day
      const habitsCompletedOnDay = habits.filter(habit =>
        habit.completedDates?.some(completedDate =>
          new Date(completedDate).toDateString() === dateString
        )
      ).length

      const totalHabitsOnDay = habits.filter(habit => {
        const habitCreated = new Date(habit.createdAt)
        return habitCreated <= date
      }).length

      const completionRate = totalHabitsOnDay > 0 ? (habitsCompletedOnDay / totalHabitsOnDay) * 100 : 0

      calendarDays.push({
        day,
        date,
        completionRate,
        habitsCompleted: habitsCompletedOnDay,
        totalHabits: totalHabitsOnDay,
        isToday: dateString === new Date().toDateString()
      })
    }

    return calendarDays
  }

  // Generate weekly progress data for charts
  const generateWeeklyData = () => {
    const weeks = []
    const today = new Date()
    
    for (let i = 6; i >= 0; i--) {
      const weekStart = new Date(today)
      weekStart.setDate(today.getDate() - (i * 7))
      weekStart.setDate(weekStart.getDate() - weekStart.getDay()) // Start of week (Sunday)
      
      const weekEnd = new Date(weekStart)
      weekEnd.setDate(weekStart.getDate() + 6)

      let totalCompletions = 0
      let totalPossible = 0

      habits.forEach(habit => {
        for (let d = new Date(weekStart); d <= weekEnd; d.setDate(d.getDate() + 1)) {
          const habitCreated = new Date(habit.createdAt)
          if (habitCreated <= d) {
            totalPossible++
            if (habit.completedDates?.some(completedDate =>
              new Date(completedDate).toDateString() === d.toDateString()
            )) {
              totalCompletions++
            }
          }
        }
      })

      const completionRate = totalPossible > 0 ? Math.round((totalCompletions / totalPossible) * 100) : 0

      weeks.push({
        week: `Week ${i === 0 ? 'This' : i === 1 ? 'Last' : `-${i}`}`,
        completionRate,
        completions: totalCompletions
      })
    }

    return weeks
  }

  // Generate habit performance data
  const generateHabitPerformanceData = () => {
    return habits.map(habit => ({
      name: habit.name.length > 15 ? habit.name.substring(0, 15) + '...' : habit.name,
      streak: habit.streak || 0,
      bestStreak: habit.bestStreak || 0,
      completions: habit.completedDates?.length || 0
    })).sort((a, b) => b.streak - a.streak)
  }

  const calendarData = generateCalendarData()
  const weeklyData = generateWeeklyData()
  const habitPerformanceData = generateHabitPerformanceData()

  const navigateMonth = (direction) => {
    setSelectedMonth(prev => {
      const newDate = new Date(prev)
      newDate.setMonth(prev.getMonth() + direction)
      return newDate
    })
  }

  const getCompletionColor = (rate) => {
    if (rate === 0) return 'bg-gray-100'
    if (rate < 25) return 'bg-red-200'
    if (rate < 50) return 'bg-orange-200'
    if (rate < 75) return 'bg-yellow-200'
    if (rate < 100) return 'bg-green-200'
    return 'bg-green-400'
  }

  const achievements = [
    { 
      id: 'first_habit', 
      name: 'First Seed', 
      description: 'Plant your first habit',
      icon: '🌱',
      unlocked: habits.length > 0
    },
    { 
      id: 'week_streak', 
      name: 'Week Warrior', 
      description: 'Maintain a 7-day streak',
      icon: '🔥',
      unlocked: stats.longestStreak >= 7
    },
    { 
      id: 'perfect_day', 
      name: 'Perfect Day', 
      description: 'Complete all habits in one day',
      icon: '⭐',
      unlocked: stats.completedToday === stats.totalHabits && stats.totalHabits > 0
    },
    { 
      id: 'habit_master', 
      name: 'Habit Master', 
      description: 'Maintain 5 active habits',
      icon: '👑',
      unlocked: habits.length >= 5
    },
    { 
      id: 'month_champion', 
      name: 'Month Champion', 
      description: 'Maintain a 30-day streak',
      icon: '🏆',
      unlocked: stats.longestStreak >= 30
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            📊 Progress Tracker
          </h1>
          <p className="text-gray-600">
            Track your journey and celebrate your growth
          </p>
        </motion.div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            <Card>
              <CardContent className="p-4 text-center">
                <Target className="h-8 w-8 mx-auto mb-2 text-blue-500" />
                <p className="text-2xl font-bold text-gray-800">{stats.totalHabits}</p>
                <p className="text-sm text-gray-600">Total Habits</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <CardContent className="p-4 text-center">
                <Flame className="h-8 w-8 mx-auto mb-2 text-orange-500" />
                <p className="text-2xl font-bold text-gray-800">{stats.longestStreak}</p>
                <p className="text-sm text-gray-600">Best Streak</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <CardContent className="p-4 text-center">
                <TrendingUp className="h-8 w-8 mx-auto mb-2 text-green-500" />
                <p className="text-2xl font-bold text-gray-800">{stats.completionRate}%</p>
                <p className="text-sm text-gray-600">Today's Rate</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <CardContent className="p-4 text-center">
                <Star className="h-8 w-8 mx-auto mb-2 text-purple-500" />
                <p className="text-2xl font-bold text-gray-800">{stats.totalCompletions}</p>
                <p className="text-sm text-gray-600">Total Completions</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Calendar View */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Monthly Progress
                </CardTitle>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigateMonth(-1)}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <span className="text-sm font-medium min-w-[120px] text-center">
                    {selectedMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigateMonth(1)}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-2 mb-4">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                  <div key={day} className="text-center text-sm font-medium text-gray-600 p-2">
                    {day}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-2">
                {calendarData.map((dayData, index) => (
                  <div
                    key={index}
                    className={`aspect-square flex items-center justify-center text-sm rounded-lg transition-all duration-200 ${
                      dayData
                        ? `${getCompletionColor(dayData.completionRate)} hover:scale-105 cursor-pointer ${
                            dayData.isToday ? 'ring-2 ring-blue-500 ring-offset-2' : ''
                          }`
                        : 'bg-transparent'
                    }`}
                    title={dayData ? `${dayData.habitsCompleted}/${dayData.totalHabits} habits completed` : ''}
                  >
                    {dayData && (
                      <span className={`font-medium ${
                        dayData.completionRate === 100 ? 'text-green-800' : 'text-gray-700'
                      }`}>
                        {dayData.day}
                      </span>
                    )}
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-center gap-4 mt-4 text-xs text-gray-600">
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-gray-100 rounded"></div>
                  <span>No data</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-red-200 rounded"></div>
                  <span>0-25%</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-yellow-200 rounded"></div>
                  <span>50-75%</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-green-400 rounded"></div>
                  <span>100%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Charts */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Weekly Progress Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Weekly Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="week" />
                    <YAxis />
                    <Tooltip />
                    <Line 
                      type="monotone" 
                      dataKey="completionRate" 
                      stroke="#10b981" 
                      strokeWidth={2}
                      dot={{ fill: '#10b981' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          {/* Habit Performance Chart */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Habit Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={habitPerformanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="streak" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={achievement.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.9 + index * 0.1 }}
                    className={`p-4 rounded-lg border-2 transition-all duration-300 ${
                      achievement.unlocked
                        ? 'border-yellow-300 bg-yellow-50 shadow-md'
                        : 'border-gray-200 bg-gray-50 opacity-60'
                    }`}
                  >
                    <div className="text-center">
                      <div className="text-3xl mb-2">{achievement.icon}</div>
                      <h3 className="font-semibold text-gray-800 mb-1">
                        {achievement.name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {achievement.description}
                      </p>
                      {achievement.unlocked && (
                        <Badge className="mt-2 bg-yellow-500 text-yellow-900">
                          Unlocked!
                        </Badge>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}

export default ProgressTracker

