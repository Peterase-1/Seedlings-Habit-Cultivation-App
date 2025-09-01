import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { BookOpen, Dumbbell, Coffee, Code, Heart, Star, Check, X, Edit, Trash2 } from 'lucide-react'
import { motion } from 'framer-motion'

const habitIcons = {
  reading: BookOpen,
  exercise: Dumbbell,
  coffee: Coffee,
  coding: Code,
  health: Heart,
  general: Star
}

const plantStages = [
  { emoji: '🌱', name: 'Seed', color: 'text-yellow-600' },
  { emoji: '🌿', name: 'Sprout', color: 'text-green-400' },
  { emoji: '🌱', name: 'Small Plant', color: 'text-green-500' },
  { emoji: '🌸', name: 'Flower', color: 'text-pink-500' },
  { emoji: '🌳', name: 'Tree', color: 'text-green-700' }
]

const HabitCard = ({ habit, onComplete, onSkip, onEdit, onDelete }) => {
  const [isCompleting, setIsCompleting] = useState(false)
  const [isSkipping, setIsSkipping] = useState(false)

  const IconComponent = habitIcons[habit.icon] || Star
  const currentStage = plantStages[habit.growthStage] || plantStages[0]
  
  // Check if habit was completed today
  const today = new Date().toDateString()
  const isCompletedToday = habit.completedDates?.some(date => 
    new Date(date).toDateString() === today
  )

  const handleComplete = async () => {
    if (isCompletedToday) return
    
    setIsCompleting(true)
    await new Promise(resolve => setTimeout(resolve, 300)) // Animation delay
    onComplete(habit.id)
    setIsCompleting(false)
  }

  const handleSkip = async () => {
    if (isCompletedToday) return
    
    setIsSkipping(true)
    await new Promise(resolve => setTimeout(resolve, 300)) // Animation delay
    onSkip(habit.id)
    setIsSkipping(false)
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.02 }}
      className="w-full"
    >
      <Card className={`relative overflow-hidden border-2 transition-all duration-300 ${
        isCompletedToday 
          ? 'border-green-400 bg-green-50 shadow-green-100' 
          : 'border-gray-200 hover:border-green-300 hover:shadow-md'
      }`}>
        <CardContent className="p-4">
          {/* Header with Icon and Actions */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-full ${
                isCompletedToday ? 'bg-green-200' : 'bg-gray-100'
              }`}>
                <IconComponent className={`h-5 w-5 ${
                  isCompletedToday ? 'text-green-700' : 'text-gray-600'
                }`} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 text-sm leading-tight">
                  {habit.name}
                </h3>
                <Badge variant="secondary" className="text-xs mt-1">
                  {habit.frequency}
                </Badge>
              </div>
            </div>
            
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onEdit(habit)}
                className="h-8 w-8 p-0 text-gray-500 hover:text-blue-600"
              >
                <Edit className="h-3 w-3" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onDelete(habit.id)}
                className="h-8 w-8 p-0 text-gray-500 hover:text-red-600"
              >
                <Trash2 className="h-3 w-3" />
              </Button>
            </div>
          </div>

          {/* Plant Growth Display */}
          <div className="text-center mb-4">
            <motion.div
              animate={isCompleting ? { scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] } : {}}
              transition={{ duration: 0.6 }}
              className="text-4xl mb-2"
            >
              {currentStage.emoji}
            </motion.div>
            <p className={`text-xs font-medium ${currentStage.color}`}>
              {currentStage.name}
            </p>
          </div>

          {/* Streak Information */}
          <div className="flex justify-between items-center mb-4 text-xs text-gray-600">
            <span>Streak: {habit.streak} days</span>
            <span>Best: {habit.bestStreak} days</span>
          </div>

          {/* Action Buttons */}
          {!isCompletedToday ? (
            <div className="flex gap-2">
              <motion.div className="flex-1">
                <Button
                  onClick={handleComplete}
                  disabled={isCompleting || isSkipping}
                  className={`w-full h-9 text-xs font-medium transition-all duration-300 ${
                    isCompleting 
                      ? 'bg-green-600 text-white' 
                      : 'bg-green-500 hover:bg-green-600 text-white'
                  }`}
                >
                  {isCompleting ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.5, repeat: Infinity, ease: "linear" }}
                    >
                      <Check className="h-4 w-4" />
                    </motion.div>
                  ) : (
                    <>
                      <Check className="h-4 w-4 mr-1" />
                      Complete
                    </>
                  )}
                </Button>
              </motion.div>
              
              <Button
                onClick={handleSkip}
                disabled={isCompleting || isSkipping}
                variant="outline"
                className="h-9 px-3 text-xs text-gray-600 hover:text-red-600 hover:border-red-300"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <div className="flex items-center justify-center py-2">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="flex items-center gap-2 text-green-600 font-medium text-sm"
              >
                <Check className="h-4 w-4" />
                Completed Today!
              </motion.div>
            </div>
          )}

          {/* Notes */}
          {habit.notes && (
            <div className="mt-3 pt-3 border-t border-gray-100">
              <p className="text-xs text-gray-500 italic">
                {habit.notes}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}

export default HabitCard

