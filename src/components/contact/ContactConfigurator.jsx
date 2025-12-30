import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ContactTypeSelector } from "./ContactTypeSelector"
import { ConditionalQuestions } from "./ConditionalQuestions"
import { AdditionalInfo } from "./AdditionalInfo"
import { ContactForm } from "./ContactForm"
import { SummaryView } from "./SummaryView"
import { ProgressIndicator } from "./ProgressIndicator"

export function ContactConfigurator() {
  const [step, setStep] = useState(1)
  const [config, setConfig] = useState({
    contactType: null,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState("idle")

  const updateConfig = (updates) => {
    setConfig((prev) => ({ ...prev, ...updates }))
  }

  const handleNext = () => {
    if (step === 1 && !config.contactType) {
      return // Can't proceed without selecting a contact type
    }
    setStep((prev) => Math.min(prev + 1, 5))
  }

  const handleBack = () => {
    setStep((prev) => Math.max(prev - 1, 1))
  }

  const handleContactTypeChange = (type) => {
    updateConfig({ contactType: type })
  }

  const handleSubmit = async (contactInfo) => {
    updateConfig({ contact: contactInfo })
    setIsSubmitting(true)
    setSubmitStatus("idle")
    
    try {
      // TODO: Replace with actual API endpoint
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          config,
          contact: contactInfo,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to send message")
      }

      setSubmitStatus("success")
      // Reset form after 3 seconds
      setTimeout(() => {
        setStep(1)
        setConfig({ contactType: null })
        setSubmitStatus("idle")
      }, 3000)
    } catch (error) {
      console.error("Submission error:", error)
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      <ProgressIndicator currentStep={step} totalSteps={5} />
      
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="mb-8">
              <h2 className="text-2xl font-display font-bold mb-4 text-graphite-ink">
                What are you looking for?
              </h2>
              <p className="text-gray-600 font-body">
                Select the type of inquiry below.
              </p>
            </div>
            <ContactTypeSelector
              selectedType={config.contactType}
              onChange={handleContactTypeChange}
              onNext={handleNext}
            />
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="mb-8">
              <h2 className="text-2xl font-display font-bold mb-4 text-graphite-ink">
                Tell us more
              </h2>
              <p className="text-gray-600 font-body">
                Help us understand your needs better.
              </p>
            </div>
            <ConditionalQuestions
              contactType={config.contactType}
              config={config}
              onUpdate={updateConfig}
              onNext={handleNext}
              onBack={handleBack}
            />
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <AdditionalInfo
              config={config}
              onUpdate={updateConfig}
              onNext={handleNext}
              onBack={handleBack}
            />
          </motion.div>
        )}

        {step === 4 && (
          <motion.div
            key="step4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <SummaryView
              config={config}
              onBack={handleBack}
              onNext={handleNext}
            />
          </motion.div>
        )}

        {step === 5 && (
          <motion.div
            key="step5"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <ContactForm
              onSubmit={handleSubmit}
              onBack={handleBack}
              isSubmitting={isSubmitting}
              submitStatus={submitStatus}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

