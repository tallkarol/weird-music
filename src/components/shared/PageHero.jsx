import { motion } from 'framer-motion'

export default function PageHero({ 
  title, 
  description, 
  align = 'left', // 'left' or 'center'
  heroImage,
  icon,
  showWaxSeal = true, // Show wax seal by default
  className = ''
}) {
  const alignmentClasses = align === 'center' ? 'text-center' : 'text-left'
  const containerClasses = align === 'center' ? 'max-w-4xl mx-auto' : ''

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`relative ${heroImage ? 'min-h-[400px] md:min-h-[500px]' : 'py-16 md:py-20'} ${className}`}
    >
      {heroImage ? (
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt={title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-graphite-ink/90 via-graphite-ink/70 to-transparent" />
        </div>
      ) : (
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-deep-wax-purple/10 via-soft-lavender/5 to-aged-brass/10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(90,42,131,0.1),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(199,164,91,0.08),transparent_50%)]" />
        </div>
      )}
      
      <div className={`container mx-auto px-4 ${heroImage ? 'relative z-10 pt-24 pb-16' : 'relative z-10'}`}>
        {(showWaxSeal || icon) && align === 'left' ? (
          <div className={`${containerClasses} flex flex-col md:flex-row items-start md:items-center`}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex-shrink-0 mb-6 md:mb-0"
            >
              {icon ? (
                typeof icon === 'string' ? (
                  <img 
                    src={icon} 
                    alt="" 
                    className="h-32 w-32 md:h-40 md:w-40 lg:h-48 lg:w-48 block"
                  />
                ) : (
                  icon
                )
              ) : showWaxSeal ? (
                <img 
                  src="/wm-wax-seal-icon.png" 
                  alt="Weird Music" 
                  className="h-32 w-32 md:h-40 md:w-40 lg:h-48 lg:w-48 block"
                />
              ) : null}
            </motion.div>
            
            <div className={`${alignmentClasses} md:pl-6 lg:pl-8`}>
              <h1 className={`text-4xl md:text-5xl lg:text-6xl font-bold mb-4 font-display ${
                heroImage ? 'text-white' : 'text-graphite-ink'
              }`}>
                {title}
              </h1>
              {description && (
                <p className={`text-lg md:text-xl font-body ${
                  heroImage ? 'text-white/90' : 'text-muted-foreground'
                }`}>
                  {description}
                </p>
              )}
            </div>
          </div>
        ) : (
          <div className={containerClasses}>
            {(showWaxSeal || icon) && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className={`flex ${align === 'center' ? 'justify-center' : 'justify-start'} mb-6 md:mb-8`}
              >
                {icon ? (
                  typeof icon === 'string' ? (
                    <img 
                      src={icon} 
                      alt="" 
                      className="h-32 w-32 md:h-40 md:w-40 lg:h-48 lg:w-48"
                    />
                  ) : (
                    icon
                  )
                ) : showWaxSeal ? (
                  <img 
                    src="/wm-wax-seal-icon.png" 
                    alt="Weird Music" 
                    className="h-32 w-32 md:h-40 md:w-40 lg:h-48 lg:w-48"
                  />
                ) : null}
              </motion.div>
            )}
            
            <div className={alignmentClasses}>
              <h1 className={`text-4xl md:text-5xl lg:text-6xl font-bold mb-4 font-display ${
                heroImage ? 'text-white' : 'text-graphite-ink'
              }`}>
                {title}
              </h1>
              {description && (
                <p className={`text-lg md:text-xl font-body ${
                  heroImage ? 'text-white/90' : 'text-muted-foreground'
                }`}>
                  {description}
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </motion.section>
  )
}
