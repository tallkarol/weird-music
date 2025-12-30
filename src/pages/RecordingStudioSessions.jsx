import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import PageHero from '@/components/shared/PageHero'

export default function RecordingStudioSessions() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <PageHero
        title="Recording Studio Sessions"
        description="Professional recording, mixing, and mastering services in our state-of-the-art studio"
        align="left"
        icon="/recording-studio-illustration.png"
        showWaxSeal={false}
      />
      
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8 mb-12">
            <Card>
              <CardHeader>
                <CardTitle>Recording Services</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Our professional recording studio offers high-quality audio capture for music, 
                  voice-over work, and podcasts. We accommodate all music styles and provide 
                  a creative, inspiring environment for your project.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Mixing & Mastering</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Our experienced engineers provide mixing and mastering services to polish your 
                  recordings to professional standards. We ensure your music sounds great across 
                  all platforms and playback systems.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Production & Composition</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Work with our team of active music industry professionals who understand the 
                  dynamics of being an artist. We offer composition services and creative 
                  collaboration to bring your vision to life.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Studio Features</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Our multipurpose facility hosts private events, local artist showcases, 
                  rehearsals, and live performances all under one roof. The studio is designed 
                  to inspire creativity, professionalism, and innovation.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <p className="text-lg text-muted-foreground mb-6">
              Ready to book a session?
            </p>
            <div className="flex gap-4 justify-center">
              <Button asChild size="lg">
                <Link to="/contact">Get In Touch</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/studios">Learn More About Our Studio</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
