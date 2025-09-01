import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useHabits } from './hooks/useHabits'
import GardenView from './components/GardenView'
import ProgressTracker from './components/ProgressTracker'
import Settings from './components/Settings'
import About from './components/About'
import Navigation from './components/Navigation'
import './App.css'

function App() {
  const [currentView, setCurrentView] = useState('garden')
  const {
    habits,
    addHabit,
    editHabit,
    deleteHabit,
    completeHabit,
    skipHabit,
    getHabitStats
  } = useHabits()

  const stats = getHabitStats()

  const handleImportHabits = (importedHabits) => {
    importedHabits.forEach(habit => {
      addHabit(habit)
    })
  }

  const handleClearAllData = () => {
    localStorage.removeItem('digital-habit-garden-habits')
    window.location.reload()
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'garden':
        return (
          <GardenView
            habits={habits}
            onAddHabit={addHabit}
            onEditHabit={editHabit}
            onDeleteHabit={deleteHabit}
            onCompleteHabit={completeHabit}
            onSkipHabit={skipHabit}
            stats={stats}
          />
        )
      case 'progress':
        return (
          <ProgressTracker
            habits={habits}
            stats={stats}
          />
        )
      case 'settings':
        return (
          <Settings
            habits={habits}
            onImportHabits={handleImportHabits}
            onClearAllData={handleClearAllData}
          />
        )
      case 'about':
        return <About />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentView}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {renderCurrentView()}
        </motion.div>
      </AnimatePresence>
      
      <Navigation
        currentView={currentView}
        onViewChange={setCurrentView}
      />
    </div>
  )
}

export default App
