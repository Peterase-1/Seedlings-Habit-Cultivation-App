import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Sparkles, Target, TrendingUp, Award, Heart, Code } from 'lucide-react'

const About = () => {
  const features = [
    {
      icon: Target,
      title: 'Habit Tracking',
      description: 'Track your daily habits with an intuitive and beautiful interface',
      color: 'text-blue-500'
    },
    {
      icon: Sparkles,
      title: 'Plant Growth System',
      description: 'Watch your habits grow from seeds to beautiful trees as you maintain streaks',
      color: 'text-green-500'
    },
    {
      icon: TrendingUp,
      title: 'Progress Analytics',
      description: 'Visualize your progress with detailed charts and calendar views',
      color: 'text-purple-500'
    },
    {
      icon: Award,
      title: 'Achievements',
      description: 'Unlock achievements and celebrate your milestones along the journey',
      color: 'text-yellow-500'
    }
  ]

  const technologies = [
    'React 18',
    'Tailwind CSS',
    'Framer Motion',
    'Recharts',
    'Lucide Icons',
    'shadcn/ui'
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 p-4 pb-20">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="text-6xl mb-4">🌱</div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Digital Habit Garden
          </h1>
          <p className="text-xl text-gray-600 mb-4">
            Grow your habits, nurture your potential
          </p>
          <Badge variant="secondary" className="text-sm px-4 py-2">
            Version 1.0.0
          </Badge>
        </motion.div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Digital Habit Garden transforms the way campus students build and maintain positive habits. 
                By visualizing each habit as a growing plant, we make habit formation engaging, motivating, 
                and rewarding. Watch your dedication bloom into beautiful achievements as you cultivate 
                a garden of personal growth.
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-center text-2xl">
                ✨ Key Features
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                {features.map((feature, index) => {
                  const Icon = feature.icon
                  return (
                    <motion.div
                      key={feature.title}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="flex gap-4 p-4 rounded-lg bg-white/50 border border-gray-200"
                    >
                      <div className={`p-3 rounded-full bg-gray-100 ${feature.color}`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800 mb-2">
                          {feature.title}
                        </h3>
                        <p className="text-gray-600 text-sm">
                          {feature.description}
                        </p>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* How It Works */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-center text-2xl">
                🌿 How It Works
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-6 text-center">
                <div className="space-y-3">
                  <div className="text-4xl">🌱</div>
                  <h3 className="font-semibold">Plant a Habit</h3>
                  <p className="text-sm text-gray-600">
                    Start with a seed by adding a new habit to track
                  </p>
                </div>
                <div className="space-y-3">
                  <div className="text-4xl">🌿</div>
                  <h3 className="font-semibold">Daily Care</h3>
                  <p className="text-sm text-gray-600">
                    Complete your habits daily to help them grow
                  </p>
                </div>
                <div className="space-y-3">
                  <div className="text-4xl">🌸</div>
                  <h3 className="font-semibold">Watch It Bloom</h3>
                  <p className="text-sm text-gray-600">
                    Maintain streaks to see your plants flourish
                  </p>
                </div>
                <div className="space-y-3">
                  <div className="text-4xl">🌳</div>
                  <h3 className="font-semibold">Grow a Forest</h3>
                  <p className="text-sm text-gray-600">
                    Build a beautiful garden of healthy habits
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Technology Stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-center gap-2 text-2xl">
                <Code className="h-6 w-6" />
                Built With Modern Technology
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap justify-center gap-3">
                {technologies.map((tech, index) => (
                  <motion.div
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 + index * 0.05 }}
                  >
                    <Badge variant="outline" className="px-4 py-2">
                      {tech}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <Card className="bg-gradient-to-r from-green-500 to-blue-500 text-white">
            <CardContent className="p-8 text-center">
              <Heart className="h-12 w-12 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-4">
                Start Your Journey Today
              </h2>
              <p className="text-lg opacity-90 mb-6">
                Transform your daily routines into a thriving garden of personal growth. 
                Every habit is a seed waiting to bloom into something beautiful.
              </p>
              <div className="text-sm opacity-75">
                Made with ❤️ for campus students who want to grow
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center text-gray-500 text-sm"
        >
          <p>
            Digital Habit Garden - Cultivating better habits, one day at a time
          </p>
        </motion.div>
      </div>
    </div>
  )
}

export default About

