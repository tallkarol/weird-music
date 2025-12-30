import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import PageHero from '@/components/shared/PageHero'

export default function Photos() {
  // Dummy photo data
  const photos = [
    { id: 1, src: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800', title: 'Concert Performance', category: 'Events' },
    { id: 2, src: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=800', title: 'Studio Session', category: 'Studio' },
    { id: 3, src: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafb3?w=800', title: 'Festival Crowd', category: 'Events' },
    { id: 4, src: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800', title: 'Live Show', category: 'Events' },
    { id: 5, src: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=800', title: 'Recording Studio', category: 'Studio' },
    { id: 6, src: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafb3?w=800', title: 'Artist Portrait', category: 'Artists' },
    { id: 7, src: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800', title: 'Stage Setup', category: 'Events' },
    { id: 8, src: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=800', title: 'Sound Check', category: 'Studio' },
    { id: 9, src: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafb3?w=800', title: 'Backstage', category: 'Events' },
  ]

  const [selectedPhoto, setSelectedPhoto] = useState(null)
  const [filter, setFilter] = useState('All')

  const categories = ['All', 'Events', 'Studio', 'Artists']
  const filteredPhotos = filter === 'All' ? photos : photos.filter(p => p.category === filter)

  const openLightbox = (photo) => {
    setSelectedPhoto(photo)
  }

  const closeLightbox = () => {
    setSelectedPhoto(null)
  }

  const navigatePhoto = (direction) => {
    const currentIndex = filteredPhotos.findIndex(p => p.id === selectedPhoto.id)
    let newIndex
    if (direction === 'next') {
      newIndex = (currentIndex + 1) % filteredPhotos.length
    } else {
      newIndex = (currentIndex - 1 + filteredPhotos.length) % filteredPhotos.length
    }
    setSelectedPhoto(filteredPhotos[newIndex])
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <PageHero
        title="Photos"
        description="Gallery of moments from events, studio sessions, and the Weird Music community"
        align="left"
      />
      
      <div className="container mx-auto px-4 py-16">
        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setFilter(category)
                setSelectedPhoto(null)
              }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filter === category
                  ? 'bg-deep-wax-purple text-white'
                  : 'bg-gray-200 text-graphite-ink hover:bg-gray-300'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPhotos.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="relative group cursor-pointer overflow-hidden rounded-lg aspect-square"
              onClick={() => openLightbox(photo)}
            >
              <img
                src={photo.src}
                alt={photo.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h3 className="font-semibold">{photo.title}</h3>
                  <p className="text-sm opacity-90">{photo.category}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox/Slider */}
        <AnimatePresence>
          {selectedPhoto && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
              onClick={closeLightbox}
            >
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                className="relative max-w-6xl max-h-full"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={closeLightbox}
                  className="absolute top-4 right-4 z-10 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition-colors"
                  aria-label="Close"
                >
                  <X className="h-6 w-6" />
                </button>

                {/* Navigation Buttons */}
                {filteredPhotos.length > 1 && (
                  <>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        navigatePhoto('prev')
                      }}
                      className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition-colors"
                      aria-label="Previous photo"
                    >
                      <ChevronLeft className="h-6 w-6" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        navigatePhoto('next')
                      }}
                      className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition-colors"
                      aria-label="Next photo"
                    >
                      <ChevronRight className="h-6 w-6" />
                    </button>
                  </>
                )}

                {/* Photo */}
                <motion.img
                  key={selectedPhoto.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  src={selectedPhoto.src}
                  alt={selectedPhoto.title}
                  className="max-w-full max-h-[90vh] object-contain rounded-lg"
                />

                {/* Photo Info */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-lg">
                  <h3 className="text-white text-xl font-semibold mb-1">{selectedPhoto.title}</h3>
                  <p className="text-white/80">{selectedPhoto.category}</p>
                  <p className="text-white/60 text-sm mt-2">
                    {filteredPhotos.findIndex(p => p.id === selectedPhoto.id) + 1} of {filteredPhotos.length}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

