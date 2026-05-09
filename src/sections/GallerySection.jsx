import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules'
import {
  X, ChevronLeft, ChevronRight, Heart, ArrowRight, Camera,
} from 'lucide-react'
import CarouselArrows from '../components/CarouselArrows'

import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import 'swiper/css/effect-fade'

const categories = [
  'All', 'Education', 'Environment', 'Healthcare',
  'Women Empowerment', 'Animal Welfare', 'Social Drives',
]

const galleryData = [
  { id: 1, title: 'School Supply Distribution', category: 'Education', location: 'Maharashtra', emoji: '📚', gradient: 'from-blue-500 to-cyan-400', size: 'large' },
  { id: 2, title: 'Coastal Cleanup Drive', category: 'Environment', location: 'Mumbai Beach', emoji: '🏖️', gradient: 'from-emerald-500 to-teal-400', size: 'medium' },
  { id: 3, title: 'Free Health Checkup Camp', category: 'Healthcare', location: 'Rural Village', emoji: '🏥', gradient: 'from-red-500 to-rose-400', size: 'medium' },
  { id: 4, title: 'Women Leadership Workshop', category: 'Women Empowerment', location: 'Community Hall', emoji: '👩‍🎓', gradient: 'from-purple-500 to-pink-400', size: 'small' },
  { id: 5, title: 'Stray Animal Feeding Program', category: 'Animal Welfare', location: 'City Streets', emoji: '🐾', gradient: 'from-amber-500 to-orange-400', size: 'small' },
  { id: 6, title: 'Tree Plantation Initiative', category: 'Environment', location: 'Green Belt', emoji: '🌱', gradient: 'from-green-500 to-lime-400', size: 'large' },
  { id: 7, title: 'Nutrition Drive for Children', category: 'Social Drives', location: 'Slum Area', emoji: '🍲', gradient: 'from-yellow-500 to-amber-400', size: 'medium' },
  { id: 8, title: 'Digital Literacy Class', category: 'Education', location: 'Learning Center', emoji: '💻', gradient: 'from-indigo-500 to-blue-400', size: 'small' },
  { id: 9, title: 'Hygiene Kit Distribution', category: 'Women Empowerment', location: 'Rural District', emoji: '🧴', gradient: 'from-pink-500 to-rose-400', size: 'medium' },
  { id: 10, title: 'Beach Cleaning Campaign', category: 'Environment', location: 'Coastal Area', emoji: '🌊', gradient: 'from-cyan-500 to-blue-400', size: 'medium' },
  { id: 11, title: 'Medical Camp for Elderly', category: 'Healthcare', location: 'Senior Center', emoji: '👨‍⚕️', gradient: 'from-teal-500 to-emerald-400', size: 'small' },
  { id: 12, title: 'Animal Rescue Mission', category: 'Animal Welfare', location: 'Flood Area', emoji: '🐕', gradient: 'from-orange-500 to-red-400', size: 'medium' },
]

const featuredSlides = [
  { title: 'Education For Every Child', desc: 'Providing quality education and school supplies to underprivileged children across rural communities.', emoji: '📚', gradient: 'from-blue-600 to-indigo-800' },
  { title: 'Protecting Our Environment', desc: 'Tree plantation drives and coastal cleanups to create a greener, cleaner planet for future generations.', emoji: '🌿', gradient: 'from-emerald-600 to-green-800' },
  { title: 'Healthcare For All', desc: 'Free medical camps bringing essential healthcare services to remote and underserved communities.', emoji: '🏥', gradient: 'from-red-600 to-rose-800' },
  { title: 'Women Empowerment', desc: 'Skill development workshops and leadership programs helping women achieve financial independence.', emoji: '👩‍👧', gradient: 'from-purple-600 to-pink-800' },
  { title: 'Compassion For Animals', desc: 'Rescue, rehabilitation and feeding programs for stray animals in need of care and compassion.', emoji: '🐾', gradient: 'from-amber-600 to-orange-800' },
]

const ParticleCanvas = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight }
    resize()
    window.addEventListener('resize', resize)

    const particles = Array.from({ length: 30 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 0.5,
      dx: (Math.random() - 0.5) * 0.15,
      dy: (Math.random() - 0.5) * 0.15,
      alpha: Math.random() * 0.25 + 0.05,
    }))

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((p) => {
        p.x += p.dx; p.y += p.dy
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(10, 77, 155, ${p.alpha})`
        ctx.fill()
      })
      animId = requestAnimationFrame(animate)
    }
    animate()
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize) }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />
}

const GalleryCard = ({ item, index, onClick }) => {
  const sizeClasses = {
    large: 'row-span-2 col-span-2',
    medium: 'row-span-1 col-span-1',
    small: 'row-span-1 col-span-1',
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 20 }}
      transition={{ delay: index * 0.05, duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`relative group cursor-pointer overflow-hidden rounded-2xl ${sizeClasses[item.size] || 'col-span-1 row-span-1'}`}
      onClick={() => onClick(item)}
      whileHover={{ y: -4 }}
    >
      <div className={`relative w-full h-full min-h-[200px] bg-gradient-to-br ${item.gradient} flex items-center justify-center overflow-hidden`}>
        <motion.div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(circle at 30% 40%, rgba(255,255,255,0.3) 0%, transparent 60%)',
          }}
          animate={{ scale: [1, 1.1, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />

        <motion.span
          className="relative text-5xl sm:text-6xl md:text-7xl z-10"
          animate={{ scale: [1, 1.05, 1], rotate: [0, -2, 2, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: index * 0.2 }}
        >
          {item.emoji}
        </motion.span>

        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-dark-navy/80 via-dark-navy/20 to-transparent z-20"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-5">
            <div className="overflow-hidden">
              <motion.span
                className="inline-block text-[10px] font-semibold text-accent bg-dark-navy/60 px-2 py-0.5 rounded-full mb-2"
                initial={{ y: 20, opacity: 0 }}
                whileHover={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                {item.category}
              </motion.span>
            </div>
            <motion.h3
              className="text-sm sm:text-base font-bold text-white leading-tight"
              initial={{ y: 15, opacity: 0 }}
              whileHover={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.05 }}
            >
              {item.title}
            </motion.h3>
            <motion.p
              className="text-xs text-white/60 mt-0.5"
              initial={{ y: 10, opacity: 0 }}
              whileHover={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              {item.location}
            </motion.p>
            <motion.button
              className="mt-2 text-xs font-semibold text-accent flex items-center gap-1"
              initial={{ y: 10, opacity: 0 }}
              whileHover={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.15 }}
            >
              <Camera className="w-3 h-3" />
              View Photo
            </motion.button>
          </div>
        </motion.div>

        <div
          className="absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{ boxShadow: 'inset 0 0 30px rgba(255,212,0,0.1)' }}
        />
      </div>
    </motion.div>
  )
}

const LightboxModal = ({ item, onClose, onPrev, onNext, hasPrev, hasNext, total, currentIndex }) => {
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft' && hasPrev) onPrev()
      if (e.key === 'ArrowRight' && hasNext) onNext()
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [onClose, onPrev, onNext, hasPrev, hasNext])

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="absolute inset-0 bg-dark-navy/95 backdrop-blur-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={onClose}
      />

      <motion.div
        className="relative z-10 w-full max-w-4xl"
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className={`relative rounded-2xl overflow-hidden bg-gradient-to-br ${item.gradient} min-h-[300px] sm:min-h-[400px] flex flex-col items-center justify-center`}>
          <motion.div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.3) 0%, transparent 60%)',
            }}
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          />

          <motion.span
            className="relative text-7xl sm:text-8xl md:text-9xl"
            animate={{ scale: [1, 1.03, 1], rotate: [0, -2, 2, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            {item.emoji}
          </motion.span>

          <div className="relative text-center px-6 pb-6 mt-4">
            <span className="inline-block text-xs font-semibold text-white/80 bg-dark-navy/40 px-3 py-1 rounded-full mb-3">
              {item.category}
            </span>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">{item.title}</h3>
            <p className="text-white/60 text-sm mt-1">{item.location}</p>
          </div>
        </div>

        <div className="absolute top-4 right-4 flex items-center gap-2 z-20">
          <span className="text-white/50 text-xs font-medium bg-dark-navy/60 px-2.5 py-1 rounded-full">
            {currentIndex + 1} / {total}
          </span>
          <motion.button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-dark-navy/60 backdrop-blur-sm flex items-center justify-center text-white/70 hover:text-white hover:bg-dark-navy/80 transition-all cursor-pointer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <X className="w-4 h-4" />
          </motion.button>
        </div>

        {hasPrev && (
          <motion.button
            onClick={onPrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-dark-navy/60 backdrop-blur-sm flex items-center justify-center text-white/70 hover:text-white hover:bg-dark-navy/80 transition-all cursor-pointer"
            whileHover={{ scale: 1.1, x: -2 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronLeft className="w-5 h-5" />
          </motion.button>
        )}
        {hasNext && (
          <motion.button
            onClick={onNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-dark-navy/60 backdrop-blur-sm flex items-center justify-center text-white/70 hover:text-white hover:bg-dark-navy/80 transition-all cursor-pointer"
            whileHover={{ scale: 1.1, x: 2 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronRight className="w-5 h-5" />
          </motion.button>
        )}
      </motion.div>
    </motion.div>
  )
}

const GallerySection = () => {
  const [activeCategory, setActiveCategory] = useState('All')
  const [lightboxItem, setLightboxItem] = useState(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const swiperRef = useRef(null)

  const filtered = activeCategory === 'All'
    ? galleryData
    : galleryData.filter((item) => item.category === activeCategory)

  const openLightbox = (item) => {
    const idx = filtered.findIndex((i) => i.id === item.id)
    setCurrentIndex(idx)
    setLightboxItem(item)
  }

  const closeLightbox = () => setLightboxItem(null)

  const goToPrev = useCallback(() => {
    const idx = (currentIndex - 1 + filtered.length) % filtered.length
    setCurrentIndex(idx)
    setLightboxItem(filtered[idx])
  }, [currentIndex, filtered])

  const goToNext = useCallback(() => {
    const idx = (currentIndex + 1) % filtered.length
    setCurrentIndex(idx)
    setLightboxItem(filtered[idx])
  }, [currentIndex, filtered])

  return (
    <section id="gallery" className="relative py-20 md:py-28 lg:py-32 overflow-hidden bg-gradient-to-b from-white via-light-sky/10 to-white">
      <ParticleCanvas />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -left-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-40 -right-32 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <motion.span
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full mb-4"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.4 }}
          >
            <span className="relative flex w-2 h-2">
              <span className="absolute inset-0 bg-accent rounded-full animate-ping opacity-75" />
              <span className="relative w-2 h-2 bg-accent rounded-full" />
            </span>
            Our Impact In Action
          </motion.span>

          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-dark-navy leading-[1.1]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            Moments That{' '}
            <span className="relative inline-block">
              <span className="relative text-primary z-10">Create Hope</span>
              <motion.span
                className="absolute -bottom-1 left-0 right-0 h-2 bg-accent/20 rounded-full"
                initial={{ scaleX: 0, transformOrigin: 'left' }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.6, ease: 'easeOut' }}
              />
            </span>
          </motion.h2>

          <motion.p
            className="text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto mt-4 leading-relaxed"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            Every photograph tells a story of compassion, hope, and transformation. Explore our journey through the moments that define our mission.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <div className="relative px-0 md:px-10 lg:px-14">
            <Swiper
              ref={swiperRef}
              modules={[Autoplay, Pagination, Navigation, EffectFade]}
              effect="fade"
              fadeEffect={{ crossFade: true }}
              spaceBetween={0}
              slidesPerView={1}
              loop={true}
              speed={800}
              autoplay={{ delay: 5500, disableOnInteraction: false, pauseOnMouseEnter: true }}
              pagination={{
                clickable: true,
                bulletClass: 'swiper-pagination-bullet !bg-white/40 !opacity-100 !w-2.5 !h-2.5 !transition-all !duration-300',
                bulletActiveClass: 'swiper-pagination-bullet-active !bg-accent !w-8 !h-2.5 !rounded-full',
              }}
              navigation={{
                prevEl: '.gallery-featured-prev',
                nextEl: '.gallery-featured-next',
              }}
              className="rounded-2xl overflow-hidden !pb-12 md:!pb-14"
            >
              {featuredSlides.map((slide, i) => (
                <SwiperSlide key={i}>
                  <div className={`relative w-full h-[300px] sm:h-[400px] md:h-[500px] bg-gradient-to-br ${slide.gradient} flex items-center justify-center overflow-hidden rounded-2xl`}>
                    <motion.div
                      className="absolute inset-0 opacity-20"
                      style={{
                        backgroundImage: 'radial-gradient(circle at 30% 40%, rgba(255,255,255,0.3) 0%, transparent 60%), radial-gradient(circle at 70% 60%, rgba(255,212,0,0.1) 0%, transparent 50%)',
                      }}
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                    />

                    <div className="absolute inset-0 bg-gradient-to-r from-dark-navy/60 via-dark-navy/20 to-transparent" />

                    <motion.span
                      className="absolute right-[10%] top-1/2 -translate-y-1/2 text-8xl sm:text-9xl md:text-[12rem] opacity-30"
                      animate={{ scale: [1, 1.05, 1], rotate: [0, -3, 3, 0] }}
                      transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      {slide.emoji}
                    </motion.span>

                    <div className="relative z-10 w-full h-full flex flex-col justify-center px-6 sm:px-10 md:px-16">
                      <motion.span
                        className="text-accent text-xs sm:text-sm font-semibold tracking-wider uppercase mb-2"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                      >
                        Featured Story
                      </motion.span>
                      <motion.h3
                        className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white max-w-xl leading-tight"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                      >
                        {slide.title}
                      </motion.h3>
                      <motion.p
                        className="text-white/70 text-sm sm:text-base max-w-md mt-3 leading-relaxed"
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4, duration: 0.5 }}
                      >
                        {slide.desc}
                      </motion.p>
                      <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5, duration: 0.5 }}
                      >
                        <motion.a
                          href="#volunteer"
                          className="relative inline-flex items-center gap-2 mt-4 px-5 py-2.5 bg-accent text-dark-navy font-bold text-sm rounded-xl overflow-hidden group"
                          whileHover={{ scale: 1.04 }}
                          whileTap={{ scale: 0.96 }}
                        >
                          <span className="relative flex items-center gap-2">
                            Join the Mission
                            <ArrowRight className="w-4 h-4" />
                          </span>
                        </motion.a>
                      </motion.div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            <CarouselArrows prevClass="gallery-featured-prev" nextClass="gallery-featured-next" />
          </div>
        </motion.div>

        <motion.div
          className="mt-14 md:mt-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8 md:mb-10">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-4 py-2 text-xs font-semibold rounded-full transition-all duration-300 cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-primary text-white shadow-md shadow-primary/20'
                    : 'bg-white text-gray-500 border border-gray-200 hover:border-primary/30 hover:text-primary'
                }`}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                {cat}
                {activeCategory === cat && (
                  <motion.span
                    className="absolute inset-0 rounded-full"
                    layoutId="activeTab"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </motion.button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 auto-rows-[150px] sm:auto-rows-[180px] md:auto-rows-[200px] gap-3 md:gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {filtered.map((item, i) => (
                <GalleryCard key={item.id} item={item} index={i} onClick={openLightbox} />
              ))}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <p className="text-gray-400 text-xs sm:text-sm flex items-center justify-center gap-2">
            <Heart className="w-3.5 h-3.5 text-primary/40" />
            Every image tells a story of hope and transformation
            <Heart className="w-3.5 h-3.5 text-primary/40" />
          </p>
        </motion.div>
      </div>

      <AnimatePresence>
        {lightboxItem && (
          <LightboxModal
            item={lightboxItem}
            onClose={closeLightbox}
            onPrev={goToPrev}
            onNext={goToNext}
            hasPrev={filtered.length > 1}
            hasNext={filtered.length > 1}
            total={filtered.length}
            currentIndex={currentIndex}
          />
        )}
      </AnimatePresence>
    </section>
  )
}

export default GallerySection
