import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import HabitCard from './HabitCard'
import HabitForm from './HabitForm'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Plus, Sparkles, Target, TrendingUp } from 'lucide-react'

const GardenView = ({ 
  habits, 
  onAddHabit, 
  onEditHabit, 
  onDeleteHabit, 
  onCompleteHabit, 
  onSkipHabit,
  stats 
}) => {
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingHabit, setEditingHabit] = useState(null)

  const handleEditHabit = (habit) => {
    setEditingHabit(habit)
    setIsFormOpen(true)
  }

  const handleFormClose = () => {
    setIsFormOpen(false)
    setEditingHabit(null)
  }

  const handleFormSubmit = (habitData) => {
    if (editingHabit) {
      onEditHabit(habitData)
    } else {
      onAddHabit(habitData)
    }
    handleFormClose()
  }

  const getMotivationalMessage = () => {
    const { completionRate, totalHabits, completedToday } = stats
    
    if (totalHabits === 0) {
      return "🌱 Welcome to your Digital Habit Garden! Plant your first habit to start growing."
    }
    
    if (completedToday === totalHabits) {
      return "🎉 Amazing! You've completed all your habits today. Your garden is thriving!"
    }
    
    if (completionRate >= 80) {
      return "🌟 Excellent progress! Your habits are growing strong."
    }
    
    if (completionRate >= 50) {
      return "🌿 Good work! Keep nurturing your habits to see them bloom."
    }
    
    return "🌱 Every small step counts. Your garden is waiting to grow!"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            🌱 Digital Habit Garden
          </h1>
          <p className="text-lg text-gray-600 mb-4">
            Grow your habits, nurture your potential
          </p>
          
          {/* Motivational Message */}
          <motion.div
            key={getMotivationalMessage()}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/70 backdrop-blur-sm rounded-lg p-4 mb-6 border border-green-200"
          >
            <p className="text-green-700 font-medium">
              {getMotivationalMessage()}
            </p>
          </motion.div>

          {/* Stats Dashboard */}
          <div className="flex flex-wrap justify-center gap-4 mb-6">
            <Badge variant="secondary" className="px-4 py-2 text-sm">
              <Target className="h-4 w-4 mr-2" />
              {stats.completedToday}/{stats.totalHabits} Today
            </Badge>
            <Badge variant="secondary" className="px-4 py-2 text-sm">
              <TrendingUp className="h-4 w-4 mr-2" />
              {stats.completionRate}% Rate
            </Badge>
            <Badge variant="secondary" className="px-4 py-2 text-sm">
              <Sparkles className="h-4 w-4 mr-2" />
              {stats.longestStreak} Best Streak
            </Badge>
          </div>
        </motion.div>

        {/* Garden Grid */}
        <div className="relative">
          {habits.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <div className="text-6xl mb-4">🌱</div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                Your garden is empty
              </h3>
              <p className="text-gray-500 mb-6">
                Plant your first habit to start your journey!
              </p>
              <Button
                onClick={() => setIsFormOpen(true)}
                className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-full text-lg font-medium shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Plus className="h-5 w-5 mr-2" />
                Plant Your First Habit
              </Button>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              <AnimatePresence>
                {habits.map((habit, index) => (
                  <motion.div
                    key={habit.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <HabitCard
                      habit={habit}
                      onComplete={onCompleteHabit}
                      onSkip={onSkipHabit}
                      onEdit={handleEditHabit}
                      onDelete={onDeleteHabit}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}

          {/* Floating Add Button */}
          {habits.length > 0 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5 }}
              className="fixed bottom-6 right-6 z-50"
            >
              <Button
                onClick={() => setIsFormOpen(true)}
                className="bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
              >
                <Plus className="h-6 w-6" />
              </Button>
            </motion.div>
          )}
        </div>

        {/* Habit Form Modal */}
        <HabitForm
          onAddHabit={handleFormSubmit}
          editHabit={editingHabit}
          onEditHabit={handleFormSubmit}
          isOpen={isFormOpen}
          onOpenChange={handleFormClose}
        />
      </div>
    </div>
  )
}

export default GardenView

