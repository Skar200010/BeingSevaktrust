import { useRef } from 'react'
import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Navigation } from 'swiper/modules'
import { Sparkles } from 'lucide-react'
import TestimonialCard from '../components/TestimonialCard'
import CarouselArrows from '../components/CarouselArrows'

import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Beneficiary, Mission Vidhya',
    quote: 'Being Sevak gave my children access to quality education. Today, my daughter is the first in our family to attend college. Their support changed our lives forever.',
  },
  {
    name: 'Rahul Verma',
    role: 'Volunteer, Mission Annapurna',
    quote: 'Volunteering with Being Sevak has been the most fulfilling experience of my life. Seeing smiles on faces we serve every day reminds me why humanity matters.',
  },
  {
    name: 'Anita Deshmukh',
    role: 'Community Leader',
    quote: 'The healthcare camps organized by Being Sevak reached our remote village when no one else would. They brought not just medicine, but hope to our people.',
  },
  {
    name: 'Vikram Singh',
    role: 'Donor & Supporter',
    quote: 'What sets Being Sevak apart is their transparency and genuine connection with communities. Every rupee donated reaches those who need it the most.',
  },
  {
    name: 'Sunita Patel',
    role: 'Mission Aurat Graduate',
    quote: 'Through their women empowerment program, I learned skills that helped me start my own business. I am now financially independent and proud.',
  },
  {
    name: 'Arjun Nair',
    role: 'Environmental Activist',
    quote: 'The Beachsevak initiative inspired our entire community to take action. We have cleaned over 5 km of coastline together. Real change starts with small steps.',
  },
  {
    name: 'Meera Joshi',
    role: 'Beneficiary, Baby Care Center',
    quote: 'When my baby was malnourished, Being Sevak provided medical care and nutrition support free of cost. My child is healthy today because of them.',
  },
  {
    name: 'Karan Mehta',
    role: 'Project H2O Coordinator',
    quote: 'Bringing clean water to drought-hit areas is challenging but incredibly rewarding. Seeing children drink safe water for the first time is indescribable.',
  },
]

const FloatingOrb = ({ className, delay = 0, duration = 6 }) => (
  <motion.div
    className={`absolute rounded-full blur-3xl pointer-events-none ${className}`}
    animate={{ y: [0, -20, 0], opacity: [0.4, 0.7, 0.4] }}
    transition={{ duration, repeat: Infinity, ease: 'easeInOut', delay }}
  />
)

const Testimonials = () => {
  const swiperRef = useRef(null)

  return (
    <section className="relative py-16 md:py-24 overflow-hidden bg-gradient-to-b from-white via-light-sky/15 to-white">
      <FloatingOrb
        className="-top-24 -left-24 w-96 h-96 bg-primary/5"
        delay={0}
        duration={7}
      />
      <FloatingOrb
        className="-bottom-32 -right-24 w-[30rem] h-[30rem] bg-accent/5"
        delay={2}
        duration={9}
      />
      <FloatingOrb
        className="top-1/3 left-1/2 w-64 h-64 bg-primary/3"
        delay={1}
        duration={8}
      />

      <div className="absolute top-12 left-1/4 opacity-5">
        <Sparkles className="w-6 h-6 text-primary" />
      </div>
      <div className="absolute bottom-16 right-1/4 opacity-5 rotate-12">
        <Sparkles className="w-5 h-5 text-accent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <motion.span
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full mb-3"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.4 }}
          >
            <span className="relative flex w-2 h-2">
              <span className="absolute inset-0 bg-accent rounded-full animate-ping opacity-75" />
              <span className="relative w-2 h-2 bg-accent rounded-full" />
            </span>
            Testimonials
          </motion.span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-dark-navy">
            Voices of{' '}
            <span className="text-primary">Impact</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-lg mx-auto mt-2">
            Real stories from the people whose lives have been transformed by your support.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className="relative px-0 md:px-10 lg:px-14">
            <Swiper
              ref={swiperRef}
              modules={[Autoplay, Pagination, Navigation]}
              spaceBetween={20}
              slidesPerView={1}
              loop={true}
              speed={700}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              pagination={{
                clickable: true,
                bulletClass: 'swiper-pagination-bullet !bg-primary/25 !opacity-100 !w-2.5 !h-2.5 !transition-all !duration-300',
                bulletActiveClass: 'swiper-pagination-bullet-active !bg-primary !w-8 !h-2.5 !rounded-full',
              }}
              navigation={{
                prevEl: '.testimonial-prev',
                nextEl: '.testimonial-next',
              }}
              breakpoints={{
                640: { slidesPerView: 2, spaceBetween: 20 },
                1024: { slidesPerView: 3, spaceBetween: 24 },
              }}
              className="!pb-14"
            >
              {testimonials.map((testimonial, i) => (
                <SwiperSlide key={testimonial.name}>
                  <TestimonialCard testimonial={testimonial} index={i} />
                </SwiperSlide>
              ))}
            </Swiper>

            <CarouselArrows prevClass="testimonial-prev" nextClass="testimonial-next" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials
