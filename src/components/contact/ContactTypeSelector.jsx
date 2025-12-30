import { ContactTypeCard } from "./ContactTypeCard"
import { Button } from "@/components/ui/button"

const contactTypes = [
  {
    id: "play",
    title: "Want to Play",
    description: "Interested in performing at our events",
  },
  {
    id: "work",
    title: "Work With Us",
    description: "Job opportunities and collaborations",
  },
  {
    id: "street-team",
    title: "Street Team",
    description: "Join our street team and help promote events",
  },
  {
    id: "general",
    title: "General Inquiry",
    description: "General questions and information",
  },
]

export function ContactTypeSelector({ selectedType, onChange, onNext }) {
  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2">
        {contactTypes.map((type) => (
          <ContactTypeCard
            key={type.id}
            title={type.title}
            description={type.description}
            selected={selectedType === type.id}
            onClick={() => onChange(type.id)}
          />
        ))}
      </div>

      <div className="flex justify-end pt-4">
        <Button
          onClick={onNext}
          disabled={!selectedType}
          className="rounded-full bg-deep-wax-purple px-8 py-2 text-sm font-semibold text-white hover:bg-deep-wax-purple/90 font-display disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue →
        </Button>
      </div>
    </div>
  )
}

