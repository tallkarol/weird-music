import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function ContactForm({ onSubmit, onBack, isSubmitting = false, submitStatus = "idle" }) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [errors, setErrors] = useState({})

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const newErrors = {}
    if (!name.trim()) newErrors.name = "Name is required"
    if (!email.trim()) newErrors.email = "Email is required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email"
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    onSubmit({ name: name.trim(), email: email.trim(), phone: phone.trim() || undefined })
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-display font-bold mb-4 text-graphite-ink">
          Your Contact Information
        </h2>
        <p className="text-gray-600 font-body">
          Let&apos;s connect. We&apos;ll review your information and get back to you soon.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-sm font-medium text-graphite-ink font-display">
            Name <span className="text-red-500">*</span>
          </Label>
          <Input
            id="name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              if (errors.name) setErrors({ ...errors, name: undefined })
            }}
            className={`border-gray-200 bg-pulp-ivory ${
              errors.name ? "border-red-500" : ""
            }`}
            placeholder="Your name"
          />
          {errors.name && (
            <p className="text-xs text-red-500 font-body">{errors.name}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" className="text-sm font-medium text-graphite-ink font-display">
            Email <span className="text-red-500">*</span>
          </Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              if (errors.email) setErrors({ ...errors, email: undefined })
            }}
            className={`border-gray-200 bg-pulp-ivory ${
              errors.email ? "border-red-500" : ""
            }`}
            placeholder="your@email.com"
          />
          {errors.email && (
            <p className="text-xs text-red-500 font-body">{errors.email}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone" className="text-sm font-medium text-graphite-ink font-display">
            Phone <span className="text-gray-400 text-xs">(Optional)</span>
          </Label>
          <Input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="border-gray-200 bg-pulp-ivory"
            placeholder="Your phone number"
          />
        </div>

        <div className="flex justify-between pt-6">
          <Button
            type="button"
            onClick={onBack}
            variant="outline"
            className="rounded-full border-gray-200 bg-pulp-ivory text-sm text-gray-700 hover:border-deep-wax-purple hover:text-graphite-ink font-display"
          >
            ← Back
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="rounded-full bg-deep-wax-purple px-8 py-2 text-sm font-semibold text-white hover:bg-deep-wax-purple/90 font-display disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Sending..." : "Submit"}
          </Button>
        </div>
      </form>

      {submitStatus === "success" && (
        <div className="mt-6 p-4 rounded-lg bg-green-50 border border-green-200">
          <p className="text-green-700 font-semibold font-body">
            ✓ Thank you! Your information has been submitted. We&apos;ll be in touch soon.
          </p>
        </div>
      )}

      {submitStatus === "error" && (
        <div className="mt-6 p-4 rounded-lg bg-red-50 border border-red-200">
          <p className="text-red-700 font-semibold font-body">
            Something went wrong. Please try again or{" "}
            <a href="mailto:info@weirdmusic.us" className="underline hover:text-red-800">
              email us directly
            </a>
            .
          </p>
        </div>
      )}
    </div>
  )
}

