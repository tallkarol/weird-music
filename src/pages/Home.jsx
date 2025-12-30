import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import EventHero from '@/components/events/EventHero'

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Hero Section - Featured Event */}
      <EventHero />

      {/* Latest Content Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-graphite-ink mb-8 font-display">Latest</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>New Artist Spotlight</CardTitle>
              <CardDescription>Discover emerging talent</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                We're excited to introduce our newest artist to the Weird Music family.
              </p>
              <Button asChild variant="outline">
                <Link to="/artists">View Artists</Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Studio Sessions</CardTitle>
              <CardDescription>Behind the scenes</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Take a look at what's happening in Weird Music Studios.
              </p>
              <Button asChild variant="outline">
                <Link to="/media">View Media</Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Latest Blog Post</CardTitle>
              <CardDescription>Community updates</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Read our latest thoughts on the music industry and community.
              </p>
              <Button asChild variant="outline">
                <Link to="/blog">Read More</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-graphite-ink mb-8 font-display">What We Do</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
            className="group"
          >
            <Link to="/services/event-management" className="block">
              <div className="bg-pulp-ivory rounded-lg border border-gray-200 hover:border-deep-wax-purple/30 transition-all hover:shadow-sm h-full flex flex-col overflow-hidden">
                <div 
                  className="h-40 w-full"
                  style={{
                    backgroundImage: 'url(/event-illustration-colorful.png)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat'
                  }}
                />
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-lg font-semibold text-graphite-ink mb-2 font-display group-hover:text-deep-wax-purple transition-colors">
                    Event Management
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-grow">
                    Full-service event production and management for concerts, festivals, and live performances.
                  </p>
                  <span className="text-sm text-deep-wax-purple font-medium group-hover:underline">
                    Learn More →
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="group"
          >
            <Link to="/services/artist-management" className="block">
              <div className="bg-pulp-ivory rounded-lg border border-gray-200 hover:border-deep-wax-purple/30 transition-all hover:shadow-sm h-full flex flex-col overflow-hidden">
                <div 
                  className="h-40 w-full"
                  style={{
                    backgroundImage: 'url(/artist-management-illustration.png)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat'
                  }}
                />
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-lg font-semibold text-graphite-ink mb-2 font-display group-hover:text-deep-wax-purple transition-colors">
                    Artist Management
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-grow">
                    Comprehensive support for artists at every stage of their career, from development to promotion.
                  </p>
                  <span className="text-sm text-deep-wax-purple font-medium group-hover:underline">
                    Learn More →
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="group"
          >
            <Link to="/services/recording-studio-sessions" className="block">
              <div className="bg-pulp-ivory rounded-lg border border-gray-200 hover:border-deep-wax-purple/30 transition-all hover:shadow-sm h-full flex flex-col overflow-hidden">
                <div 
                  className="h-40 w-full"
                  style={{
                    backgroundImage: 'url(/recording-studio-illustration.png)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat'
                  }}
                />
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-lg font-semibold text-graphite-ink mb-2 font-display group-hover:text-deep-wax-purple transition-colors">
                    Recording Studio Sessions
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-grow">
                    Professional recording, mixing, and mastering services in our state-of-the-art studio.
                  </p>
                  <span className="text-sm text-deep-wax-purple font-medium group-hover:underline">
                    Learn More →
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-soft-lavender py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center mb-4">
            <img 
              src="/wm-wax-seal-icon.png" 
              alt="Weird Music" 
              className="h-16 w-16"
            />
          </div>
          <h2 className="text-3xl font-bold text-graphite-ink mb-4">
            Join the Weird Music Community
          </h2>
          <p className="text-lg text-graphite-ink/80 mb-8 max-w-2xl mx-auto">
            Whether you're an artist, event organizer, or music lover, there's a place for you here.
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild size="lg">
              <Link to="/contact">Get In Touch</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/events">View Events</Link>
            </Button>
          </div>
        </div>
      </section>
    </motion.div>
  )
}

