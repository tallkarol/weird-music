import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import PageHero from '@/components/shared/PageHero'

export default function Media() {
  // Dummy media data
  const media = [
    {
      id: 1,
      type: 'photo',
      title: 'Festival 2024 Gallery',
      description: 'Photos from our annual festival',
      thumbnail: '📸'
    },
    {
      id: 2,
      type: 'video',
      title: 'Studio Session: Artist One',
      description: 'Behind the scenes recording session',
      thumbnail: '🎥'
    },
    {
      id: 3,
      type: 'podcast',
      title: 'Episode 12: Music Industry Insights',
      description: 'Conversations with industry professionals',
      thumbnail: '🎙️'
    },
    {
      id: 4,
      type: 'photo',
      title: 'Live Show Highlights',
      description: 'Best moments from recent shows',
      thumbnail: '📷'
    },
    {
      id: 5,
      type: 'video',
      title: 'Artist Interview Series',
      description: 'In-depth conversations with our artists',
      thumbnail: '🎬'
    },
    {
      id: 6,
      type: 'podcast',
      title: 'Episode 11: Community Spotlight',
      description: 'Highlighting local music community',
      thumbnail: '🎧'
    },
  ]

  const getTypeColor = (type) => {
    switch (type) {
      case 'photo':
        return 'bg-soft-lavender'
      case 'video':
        return 'bg-deep-wax-purple'
      case 'podcast':
        return 'bg-aged-brass'
      default:
        return 'bg-gray-200'
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <PageHero
        title="Media"
        description="Photos, videos, and podcasts from the Weird Music community"
        align="left"
      />
      
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {media.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <div className={`w-full h-48 ${getTypeColor(item.type)} rounded-lg mb-4 flex items-center justify-center text-6xl`}>
                    {item.thumbnail}
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`text-xs px-2 py-1 rounded ${getTypeColor(item.type)} text-white`}>
                      {item.type.toUpperCase()}
                    </span>
                  </div>
                  <CardTitle>{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
