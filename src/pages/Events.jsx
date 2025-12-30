import { motion } from 'framer-motion'
import EventCard from '@/components/events/EventCard'
import PageHero from '@/components/shared/PageHero'

export default function Events() {
  // Dummy events data
  const events = [
    {
      id: 1,
      title: "Weird Music Festival 2025",
      date: "March 15, 2025",
      venue: "Columbus Convention Center",
      description: "Join us for our biggest event of the year featuring local and national artists.",
      lineup: ["Artist One", "Artist Two", "Artist Three"],
      ticketLink: "#"
    },
    {
      id: 2,
      title: "Local Showcase Night",
      date: "February 28, 2025",
      venue: "Weird Music Studios",
      description: "An intimate evening featuring Columbus's best emerging artists.",
      lineup: ["Local Artist A", "Local Artist B"],
      ticketLink: "#"
    },
    {
      id: 3,
      title: "Electronic Night",
      date: "February 14, 2025",
      venue: "Downtown Venue",
      description: "A night of electronic music and visual art.",
      lineup: ["DJ One", "DJ Two"],
      ticketLink: "#"
    },
    {
      id: 4,
      title: "Acoustic Sessions",
      date: "February 7, 2025",
      venue: "Weird Music Studios",
      description: "Intimate acoustic performances in our studio space.",
      lineup: ["Singer-Songwriter A"],
      ticketLink: "#"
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
        title="Events"
        description="Upcoming shows, festivals, and community events"
        align="left"
        icon="/events-illustration.png"
        showWaxSeal={false}
      />
      
      <div className="container mx-auto px-4 py-16">
        {events.length === 0 ? (
          <div className="text-center py-16">
            <div className="max-w-md mx-auto mb-8">
              <img 
                src="/events-illustration.png" 
                alt="Events" 
                className="w-full h-auto opacity-50"
              />
            </div>
            <p className="text-lg text-muted-foreground">
              No upcoming events at this time. Check back soon!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event, index) => (
              <EventCard key={event.id} event={event} index={index} />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}
