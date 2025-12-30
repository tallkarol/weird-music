import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import PageHero from '@/components/shared/PageHero'

export default function LiveStreams() {
  // Dummy live stream data
  const streams = [
    {
      id: 1,
      title: 'Upcoming: Artist Showcase Live',
      date: 'February 20, 2025 at 8:00 PM',
      description: 'Join us for a live performance featuring multiple artists from the Weird Music community.',
      platform: 'YouTube',
      status: 'upcoming'
    },
    {
      id: 2,
      title: 'Studio Session Live',
      date: 'February 15, 2025 at 7:00 PM',
      description: 'Watch artists record in real-time at Weird Music Studios.',
      platform: 'Twitch',
      status: 'upcoming'
    },
    {
      id: 3,
      title: 'Festival Recap Stream',
      date: 'January 25, 2025',
      description: 'Highlights and behind-the-scenes from our recent festival.',
      platform: 'YouTube',
      status: 'archive'
    },
    {
      id: 4,
      title: 'Artist Interview Live',
      date: 'January 18, 2025',
      description: 'Live Q&A with featured artists.',
      platform: 'Instagram',
      status: 'archive'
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
        title="Live Streams"
        description="Watch live performances, interviews, and behind-the-scenes content"
        align="left"
      />
      
      <div className="container mx-auto px-4 py-16">
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-graphite-ink mb-4">Upcoming Streams</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {streams.filter(s => s.status === 'upcoming').map((stream, index) => (
              <motion.div
                key={stream.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card className="h-full border-2 border-deep-wax-purple">
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs px-2 py-1 rounded bg-deep-wax-purple text-white">
                        LIVE SOON
                      </span>
                      <span className="text-xs text-muted-foreground">{stream.platform}</span>
                    </div>
                    <CardTitle>{stream.title}</CardTitle>
                    <CardDescription>{stream.date}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">{stream.description}</p>
                    <Button>Set Reminder</Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-graphite-ink mb-4">Archive</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {streams.filter(s => s.status === 'archive').map((stream, index) => (
              <motion.div
                key={stream.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs px-2 py-1 rounded bg-gray-200 text-graphite-ink">
                        ARCHIVE
                      </span>
                      <span className="text-xs text-muted-foreground">{stream.platform}</span>
                    </div>
                    <CardTitle>{stream.title}</CardTitle>
                    <CardDescription>{stream.date}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">{stream.description}</p>
                    <Button variant="outline">Watch Now</Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
