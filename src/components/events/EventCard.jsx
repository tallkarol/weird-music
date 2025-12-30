import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'

export default function EventCard({ event, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card className="h-full flex flex-col hover:shadow-lg transition-shadow">
        <CardHeader>
          <CardTitle className="text-xl">{event.title}</CardTitle>
          <CardDescription>
            {event.date} • {event.venue}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-grow">
          <p className="text-sm text-muted-foreground mb-4">{event.description}</p>
          {event.lineup && (
            <div className="mb-4">
              <p className="text-xs font-semibold mb-2">Lineup:</p>
              <div className="flex flex-wrap gap-2">
                {event.lineup.map((artist, i) => (
                  <span key={i} className="text-xs bg-soft-lavender px-2 py-1 rounded">
                    {artist}
                  </span>
                ))}
              </div>
            </div>
          )}
        </CardContent>
        <CardFooter>
          <Button className="w-full" variant="outline">
            {event.ticketLink ? 'Get Tickets' : 'Learn More'}
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  )
}

