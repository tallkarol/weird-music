import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import PageHero from '@/components/shared/PageHero'

export default function EventManagement() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <PageHero
        title="Event Management"
        description="Full-service event production and management for concerts, festivals, and live performances"
        align="left"
      />
      
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8 mb-12">
            <Card>
              <CardHeader>
                <CardTitle>Event Planning & Coordination</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  From concept to execution, we handle all aspects of event planning including 
                  venue selection, artist booking, scheduling, and logistics coordination.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Production Services</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Through our sister company Sweetheart Productions, we provide comprehensive 
                  production services including stage setup, technical services, sound and 
                  lighting, and day-of-show operations.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Marketing & Promotion</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  We develop and execute marketing campaigns to promote your event, including 
                  social media, press releases, advertising, and community outreach.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Vendor & Staff Management</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  We coordinate with vendors, manage staffing needs, and ensure all personnel 
                  are properly trained and positioned for a successful event.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <p className="text-lg text-muted-foreground mb-6">
              Planning your next event?
            </p>
            <div className="flex gap-4 justify-center">
              <Button asChild size="lg">
                <Link to="/contact">Get In Touch</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/services">View All Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
