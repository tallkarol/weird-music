import { QuestionCard } from "./QuestionCard"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const questionsByType = {
  play: {
    genre: ["Rock", "Hip-Hop", "Electronic", "Jazz", "Folk", "Other"],
    experience: ["New Artist", "1-2 years", "3-5 years", "5+ years"],
    venue: ["Small Venue", "Medium Venue", "Large Venue", "Festival"],
  },
  work: {
    position: ["Full-time", "Part-time", "Contract", "Internship"],
    department: ["Event Management", "Artist Relations", "Marketing", "Operations", "Other"],
  },
  "street-team": {
    availability: ["Weekends", "Weekdays", "Evenings", "Flexible"],
    experience: ["None", "Some", "Experienced"],
  },
  general: {},
}

export function ConditionalQuestions({ contactType, config, onUpdate, onNext, onBack }) {
  const questions = questionsByType[contactType] || {}

  return (
    <div className="space-y-8">
      {contactType === "play" && (
        <>
          <div>
            <h3 className="text-xl font-display font-bold mb-4 text-graphite-ink">
              What genre do you perform?
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {questions.genre.map((option) => (
                <QuestionCard
                  key={option}
                  label={option}
                  selected={config.play?.genre === option}
                  onClick={() => onUpdate({ play: { ...config.play, genre: option } })}
                />
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-display font-bold mb-4 text-graphite-ink">
              How long have you been performing?
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {questions.experience.map((option) => (
                <QuestionCard
                  key={option}
                  label={option}
                  selected={config.play?.experience === option}
                  onClick={() => onUpdate({ play: { ...config.play, experience: option } })}
                />
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-display font-bold mb-4 text-graphite-ink">
              What type of venue are you interested in?
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {questions.venue.map((option) => (
                <QuestionCard
                  key={option}
                  label={option}
                  selected={config.play?.venue === option}
                  onClick={() => onUpdate({ play: { ...config.play, venue: option } })}
                />
              ))}
            </div>
          </div>

          <div>
            <Label htmlFor="play-links" className="text-sm font-medium text-graphite-ink mb-2 block">
              Links to your music (Optional)
            </Label>
            <Input
              id="play-links"
              type="text"
              value={config.play?.links || ""}
              onChange={(e) => onUpdate({ play: { ...config.play, links: e.target.value } })}
              placeholder="Spotify, SoundCloud, Bandcamp, etc."
              className="border-gray-200 bg-pulp-ivory"
            />
          </div>
        </>
      )}

      {contactType === "work" && (
        <>
          <div>
            <h3 className="text-xl font-display font-bold mb-4 text-graphite-ink">
              What type of position are you interested in?
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {questions.position.map((option) => (
                <QuestionCard
                  key={option}
                  label={option}
                  selected={config.work?.position === option}
                  onClick={() => onUpdate({ work: { ...config.work, position: option } })}
                />
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-display font-bold mb-4 text-graphite-ink">
              Which department interests you?
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {questions.department.map((option) => (
                <QuestionCard
                  key={option}
                  label={option}
                  selected={config.work?.department === option}
                  onClick={() => onUpdate({ work: { ...config.work, department: option } })}
                />
              ))}
            </div>
          </div>
        </>
      )}

      {contactType === "street-team" && (
        <>
          <div>
            <h3 className="text-xl font-display font-bold mb-4 text-graphite-ink">
              What's your availability?
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {questions.availability.map((option) => (
                <QuestionCard
                  key={option}
                  label={option}
                  selected={config.streetTeam?.availability === option}
                  onClick={() => onUpdate({ streetTeam: { ...config.streetTeam, availability: option } })}
                />
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-display font-bold mb-4 text-graphite-ink">
              Do you have experience with promotion/marketing?
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {questions.experience.map((option) => (
                <QuestionCard
                  key={option}
                  label={option}
                  selected={config.streetTeam?.experience === option}
                  onClick={() => onUpdate({ streetTeam: { ...config.streetTeam, experience: option } })}
                />
              ))}
            </div>
          </div>
        </>
      )}

      {(contactType === "general" || contactType === "play" || contactType === "work" || contactType === "street-team") && (
        <div>
          <Label htmlFor="message" className="text-sm font-medium text-graphite-ink mb-2 block">
            Tell us more about yourself
          </Label>
          <Textarea
            id="message"
            placeholder="Additional information, questions, or anything else you'd like us to know..."
            value={config.message || ""}
            onChange={(e) => onUpdate({ message: e.target.value })}
            className="min-h-[120px] border-gray-200 bg-pulp-ivory"
          />
        </div>
      )}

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

