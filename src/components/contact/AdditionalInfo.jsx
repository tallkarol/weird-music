import { QuestionCard } from "./QuestionCard"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

export function AdditionalInfo({ config, onUpdate, onNext, onBack }) {
  const additional = config.additional || {}

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-display font-bold mb-4 text-graphite-ink">
          Additional Information
        </h2>
        <p className="text-gray-600 font-body">
          Help us understand your timeline and any other details.
        </p>
      </div>

      <div>
        <h3 className="text-xl font-display font-bold mb-4 text-graphite-ink">
          Timeline?
        </h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {["ASAP", "1-3 months", "3-6 months", "Flexible"].map((option) => (
            <QuestionCard
              key={option}
              label={option}
              selected={additional.timeline === option}
              onClick={() => onUpdate({ additional: { ...additional, timeline: option } })}
            />
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xl font-display font-bold mb-4 text-graphite-ink">
          Anything else we should know?
        </h3>
        <Textarea
          placeholder="Additional context, specific requirements, or questions..."
          value={additional.anythingElse || ""}
          onChange={(e) =>
            onUpdate({ additional: { ...additional, anythingElse: e.target.value } })
          }
          className="min-h-[120px] border-gray-200 bg-pulp-ivory"
        />
      </div>

      <div className="flex justify-between pt-6">
        <Button
          onClick={onBack}
          variant="outline"
          className="rounded-full border-gray-200 bg-pulp-ivory text-sm text-gray-700 hover:border-deep-wax-purple hover:text-graphite-ink font-display"
        >
          ← Back
        </Button>
        <Button
          onClick={onNext}
          className="rounded-full bg-deep-wax-purple px-8 py-2 text-sm font-semibold text-white hover:bg-deep-wax-purple/90 font-display"
        >
          Continue →
        </Button>
      </div>
    </div>
  )
}

