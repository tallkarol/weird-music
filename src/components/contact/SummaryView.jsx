import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const getTypeLabel = (type) => {
  const labels = {
    play: "Want to Play",
    work: "Work With Us",
    "street-team": "Street Team",
    general: "General Inquiry",
  }
  return labels[type] || type
}

export function SummaryView({ config, onBack, onNext }) {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-display font-bold mb-4 text-graphite-ink">
          Review Your Information
        </h2>
        <p className="text-gray-600 font-body">
          Review your selections before submitting. You can go back to make changes.
        </p>
      </div>

      <div className="space-y-6">
        {/* Contact Type */}
        <Card className="border-gray-200 bg-pulp-ivory">
          <CardContent className="pt-6">
            <h3 className="text-lg font-display font-bold mb-3 text-graphite-ink">
              Inquiry Type
            </h3>
            <span className="rounded-full bg-deep-wax-purple/10 px-3 py-1 text-sm font-medium text-deep-wax-purple font-display">
              {getTypeLabel(config.contactType)}
            </span>
          </CardContent>
        </Card>

        {/* Play Details */}
        {config.play && (
          <Card className="border-gray-200 bg-pulp-ivory">
            <CardContent className="pt-6">
              <h3 className="text-lg font-display font-bold mb-3 text-graphite-ink">
                Performance Details
              </h3>
              <div className="space-y-2 text-sm text-gray-600 font-body">
                {config.play.genre && <p>Genre: {config.play.genre}</p>}
                {config.play.experience && <p>Experience: {config.play.experience}</p>}
                {config.play.venue && <p>Venue Type: {config.play.venue}</p>}
                {config.play.links && <p>Links: {config.play.links}</p>}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Work Details */}
        {config.work && (
          <Card className="border-gray-200 bg-pulp-ivory">
            <CardContent className="pt-6">
              <h3 className="text-lg font-display font-bold mb-3 text-graphite-ink">
                Work Details
              </h3>
              <div className="space-y-2 text-sm text-gray-600 font-body">
                {config.work.position && <p>Position Type: {config.work.position}</p>}
                {config.work.department && <p>Department: {config.work.department}</p>}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Street Team Details */}
        {config.streetTeam && (
          <Card className="border-gray-200 bg-pulp-ivory">
            <CardContent className="pt-6">
              <h3 className="text-lg font-display font-bold mb-3 text-graphite-ink">
                Street Team Details
              </h3>
              <div className="space-y-2 text-sm text-gray-600 font-body">
                {config.streetTeam.availability && <p>Availability: {config.streetTeam.availability}</p>}
                {config.streetTeam.experience && <p>Experience: {config.streetTeam.experience}</p>}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Message */}
        {config.message && (
          <Card className="border-gray-200 bg-pulp-ivory">
            <CardContent className="pt-6">
              <h3 className="text-lg font-display font-bold mb-3 text-graphite-ink">
                Additional Information
              </h3>
              <p className="text-sm text-gray-600 font-body whitespace-pre-wrap">
                {config.message}
              </p>
            </CardContent>
          </Card>
        )}

        {/* Additional Info */}
        {config.additional && (
          <Card className="border-gray-200 bg-pulp-ivory">
            <CardContent className="pt-6">
              <h3 className="text-lg font-display font-bold mb-3 text-graphite-ink">
                Timeline & Notes
              </h3>
              <div className="space-y-2 text-sm text-gray-600 font-body">
                {config.additional.timeline && <p>Timeline: {config.additional.timeline}</p>}
                {config.additional.anythingElse && (
                  <p>Notes: {config.additional.anythingElse}</p>
                )}
              </div>
            </CardContent>
          </Card>
        )}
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

