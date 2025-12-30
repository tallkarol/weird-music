import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import PageHero from '@/components/shared/PageHero'

export default function Blog() {
  // Dummy blog posts
  const posts = [
    {
      id: 1,
      title: 'The Future of Live Music in Columbus',
      excerpt: 'Exploring how the local music scene is evolving and what that means for artists and fans.',
      date: 'January 15, 2025',
      author: 'Weird Music Team',
      category: 'Community'
    },
    {
      id: 2,
      title: 'Studio Tips: Getting the Best Recording',
      excerpt: 'Professional advice on how to prepare for your recording session and get the most out of your time in the studio.',
      date: 'January 10, 2025',
      author: 'Studio Staff',
      category: 'Studio'
    },
    {
      id: 3,
      title: 'Artist Spotlight: Rising Stars',
      excerpt: 'Meet the artists who are making waves in the Columbus music scene.',
      date: 'January 5, 2025',
      author: 'Weird Music Team',
      category: 'Artists'
    },
    {
      id: 4,
      title: 'Event Production: Behind the Scenes',
      excerpt: 'A look at what goes into producing a successful music event, from planning to execution.',
      date: 'December 28, 2024',
      author: 'Sweetheart Productions',
      category: 'Events'
    },
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <PageHero
        title="Blog"
        description="Stories, insights, and updates from the Weird Music community"
        align="left"
      />
      
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs px-2 py-1 rounded bg-soft-lavender text-graphite-ink">
                      {post.category}
                    </span>
                    <span className="text-xs text-muted-foreground">{post.date}</span>
                  </div>
                  <CardTitle className="text-2xl">{post.title}</CardTitle>
                  <CardDescription>{post.author}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{post.excerpt}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
