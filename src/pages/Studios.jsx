import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import PageHero from '@/components/shared/PageHero'

export default function Studios() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <PageHero
        title="Weird Music Studios"
        description="A multipurpose professional recording studio located in Columbus, Ohio"
        align="left"
      />
      
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl">Our Mission</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg text-muted-foreground">
                Weird Music Studios is a multipurpose professional recording studio located in Columbus, Ohio. 
                Our mission is to provide a higher standard of craftsmanship in audio production in a place 
                designed to inspire, encourage creativity, professionalism and innovation.
              </p>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Card>
              <CardHeader>
                <CardTitle>Our Staff</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Our staff is comprised of active music industry professionals who understand the dynamics 
                  of being an artist in today's modern world. We specialize in audio production, composition, 
                  recording, mixing and mastering services accommodating all music styles and voice-over work.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Facility Features</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  In addition to audio recording, our facility hosts private events, local artists showcases, 
                  rehearsals and live performances all under one roof.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <p className="text-lg text-muted-foreground mb-6">
              Interested in booking studio time or learning more?
            </p>
            <Button asChild size="lg">
              <a href="/contact">Get In Touch</a>
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
