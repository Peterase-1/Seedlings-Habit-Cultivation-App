import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Plus, BookOpen, Dumbbell, Coffee, Code, Heart, Star } from 'lucide-react'

const habitIcons = {
  reading: BookOpen,
  exercise: Dumbbell,
  coffee: Coffee,
  coding: Code,
  health: Heart,
  general: Star
}

const HabitForm = ({ onAddHabit, editHabit, onEditHabit, isOpen, onOpenChange }) => {
  const [formData, setFormData] = useState({
    name: editHabit?.name || '',
    frequency: editHabit?.frequency || 'daily',
    icon: editHabit?.icon || 'general',
    notes: editHabit?.notes || ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name.trim()) return

    const habitData = {
      id: editHabit?.id || Date.now().toString(),
      ...formData,
      createdAt: editHabit?.createdAt || new Date().toISOString(),
      completedDates: editHabit?.completedDates || [],
      streak: editHabit?.streak || 0,
      bestStreak: editHabit?.bestStreak || 0,
      growthStage: editHabit?.growthStage || 0 // 0: seed, 1: sprout, 2: plant, 3: flower, 4: tree
    }

    if (editHabit) {
      onEditHabit(habitData)
    } else {
      onAddHabit(habitData)
    }

    // Reset form
    setFormData({
      name: '',
      frequency: 'daily',
      icon: 'general',
      notes: ''
    })
    
    onOpenChange(false)
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button className="bg-green-500 hover:bg-green-600 text-white rounded-full p-3 shadow-lg">
          <Plus className="h-6 w-6" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-green-700">
            {editHabit ? 'Edit Habit' : 'Plant a New Habit'}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-sm font-medium">
              Habit Name
            </Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="e.g., Read for 20 minutes"
              className="w-full"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="frequency" className="text-sm font-medium">
              Frequency
            </Label>
            <Select value={formData.frequency} onValueChange={(value) => handleInputChange('frequency', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select frequency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="daily">Daily</SelectItem>
                <SelectItem value="weekly">Weekly</SelectItem>
                <SelectItem value="weekdays">Weekdays Only</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="icon" className="text-sm font-medium">
              Icon
            </Label>
            <Select value={formData.icon} onValueChange={(value) => handleInputChange('icon', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Choose an icon" />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(habitIcons).map(([key, Icon]) => (
                  <SelectItem key={key} value={key}>
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4" />
                      <span className="capitalize">{key}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes" className="text-sm font-medium">
              Notes (Optional)
            </Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => handleInputChange('notes', e.target.value)}
              placeholder="Any additional notes or motivation..."
              className="w-full h-20 resize-none"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-green-500 hover:bg-green-600 text-white"
            >
              {editHabit ? 'Update Habit' : 'Plant Habit'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default HabitForm

