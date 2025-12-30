import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Link } from 'react-router-dom'

export default function EventHero() {
  // Dummy featured event data
  const featuredEvent = {
    title: "Weird Music Festival 2025",
    date: "March 15, 2025",
    venue: "Columbus Convention Center",
    description: "Join us for our biggest event of the year featuring local and national artists.",
    cta: "Get Tickets"
  }

  return (
    <section className="relative bg-gradient-to-r from-deep-wax-purple to-soft-lavender text-white py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            {featuredEvent.title}
          </h1>
          <div className="flex items-center gap-4 mb-6 text-lg">
            <span>{featuredEvent.date}</span>
            <span>•</span>
            <span>{featuredEvent.venue}</span>
          </div>
          <p className="text-xl mb-8 opacity-90">
            {featuredEvent.description}
          </p>
          <div className="flex gap-4">
            <Button asChild size="lg" className="bg-aged-brass hover:bg-aged-brass/90 text-graphite-ink">
              <Link to="/events">{featuredEvent.cta}</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
              <Link to="/events">View All Events</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

