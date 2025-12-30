import { motion } from 'framer-motion'
import ArtistCard from '@/components/artists/ArtistCard'
import PageHero from '@/components/shared/PageHero'

export default function Artists() {
  // Dummy artists data
  const artists = [
    {
      id: 1,
      name: "Artist One",
      genre: "Indie Rock",
      bio: "An emerging indie rock band from Columbus, known for their energetic live performances and introspective lyrics.",
      socialLinks: [
        { platform: "Instagram", url: "#" },
        { platform: "Spotify", url: "#" }
      ]
    },
    {
      id: 2,
      name: "Artist Two",
      genre: "Electronic",
      bio: "Electronic producer creating atmospheric soundscapes that blend ambient and dance music.",
      socialLinks: [
        { platform: "SoundCloud", url: "#" },
        { platform: "Bandcamp", url: "#" }
      ]
    },
    {
      id: 3,
      name: "Artist Three",
      genre: "Hip Hop",
      bio: "Columbus-based rapper bringing fresh perspectives to the hip hop scene.",
      socialLinks: [
        { platform: "YouTube", url: "#" },
        { platform: "Instagram", url: "#" }
      ]
    },
    {
      id: 4,
      name: "Artist Four",
      genre: "Folk",
      bio: "Singer-songwriter crafting heartfelt folk songs with modern sensibilities.",
      socialLinks: [
        { platform: "Spotify", url: "#" }
      ]
    },
    {
      id: 5,
      name: "Artist Five",
      genre: "Jazz",
      bio: "Jazz ensemble pushing boundaries with innovative compositions and improvisation.",
      socialLinks: [
        { platform: "Bandcamp", url: "#" }
      ]
    },
    {
      id: 6,
      name: "Artist Six",
      genre: "Pop",
      bio: "Pop artist creating catchy melodies with meaningful lyrics.",
      socialLinks: [
        { platform: "Instagram", url: "#" },
        { platform: "TikTok", url: "#" }
      ]
    },
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <PageHero
        title="Artists"
        description="Discover the talented artists in the Weird Music community"
        align="left"
      />
      
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {artists.map((artist, index) => (
            <ArtistCard key={artist.id} artist={artist} index={index} />
          ))}
        </div>
      </div>
    </motion.div>
  )
}
