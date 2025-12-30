import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import PageHero from '@/components/shared/PageHero'

export default function SweetheartProductions() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <PageHero
        title="Sweetheart Productions"
        description="Event production and operations for concerts and festivals"
        align="left"
      />
      
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl">About Sweetheart Productions</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg text-muted-foreground mb-4">
                We set up live music events and manage the production of festivals via our sister company — 
                Sweetheart Productions. Sweetheart specializes in the operations for concerts and festivals 
                from set-up to tear-down.
              </p>
              <p className="text-lg text-muted-foreground">
                Our mission is to ensure that events run smoothly.
              </p>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Card>
              <CardHeader>
                <CardTitle>What We Do</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Stage setup and configuration</li>
                  <li>• Technical services and equipment</li>
                  <li>• Day-of-show operations</li>
                  <li>• Staffing and stage hands</li>
                  <li>• Event management and coordination</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Our Services</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Concert production</li>
                  <li>• Festival management</li>
                  <li>• Venue operations</li>
                  <li>• Technical support</li>
                  <li>• Event staffing</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <p className="text-lg text-muted-foreground mb-6">
              Need help with your next event?
            </p>
            <Button asChild size="lg">
              <a href="/contact">Contact Us</a>
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
