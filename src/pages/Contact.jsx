import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import PageHero from '@/components/shared/PageHero'
import { ContactConfigurator } from '@/components/contact/ContactConfigurator'

export default function Contact() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <PageHero
        title="Get In Touch"
        description="Tell us what you're looking for and we'll help structure the right solution. This quick configurator helps us understand your needs before we connect."
        align="center"
      />
      
      <div className="container mx-auto px-4 py-16">
        <ContactConfigurator />
      </div>
    </motion.div>
  )
}
