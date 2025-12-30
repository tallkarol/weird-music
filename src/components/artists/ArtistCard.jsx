import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { motion } from 'framer-motion'

export default function ArtistCard({ artist, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card className="h-full hover:shadow-lg transition-shadow">
        <CardHeader>
          <div className="w-full h-48 bg-soft-lavender rounded-lg mb-4 flex items-center justify-center">
            <span className="text-4xl">🎵</span>
          </div>
          <CardTitle>{artist.name}</CardTitle>
          <CardDescription>{artist.genre}</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
            {artist.bio}
          </p>
          {artist.socialLinks && (
            <div className="flex gap-2">
              {artist.socialLinks.map((link, i) => (
                <a
                  key={i}
                  href={link.url}
                  className="text-xs text-deep-wax-purple hover:underline"
                >
                  {link.platform}
                </a>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}

