import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Navigation } from 'swiper/modules'
import ProjectCard from '../components/ProjectCard'
import CarouselArrows from '../components/CarouselArrows'

import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

const projects = [
  {
    title: 'Mission Annapurna',
    tag: 'Food & Nutrition',
    gradient: 'linear-gradient(135deg, #e74c3c, #f39c12)',
    desc: 'Providing nutritious meals to underprivileged communities and ensuring no one sleeps hungry.',
  },
  {
    title: 'Mission Vidhya',
    tag: 'Education',
    gradient: 'linear-gradient(135deg, #0A4D9B, #2980b9)',
    desc: 'Quality education access for underprivileged children through school supplies, tutoring and scholarships.',
  },
  {
    title: 'Mission Atma Nirbhar',
    tag: 'Skill Development',
    gradient: 'linear-gradient(135deg, #8e44ad, #3498db)',
    desc: 'Vocational training and skill development programs for self-reliance and economic independence.',
  },
  {
    title: 'Mission Bezubaan',
    tag: 'Animal Welfare',
    gradient: 'linear-gradient(135deg, #27ae60, #2ecc71)',
    desc: 'Rescue, rehabilitation and medical care for stray animals in need of compassion and support.',
  },
  {
    title: 'Mission Aurat',
    tag: 'Women Empowerment',
    gradient: 'linear-gradient(135deg, #e91e63, #ff5722)',
    desc: 'Empowering women through leadership training, financial literacy and entrepreneurship programs.',
  },
  {
    title: 'Mission Beachsevak',
    tag: 'Environment',
    gradient: 'linear-gradient(135deg, #00b4d8, #0077b6)',
    desc: 'Coastal cleanup drives and marine conservation efforts to protect our beaches and oceans.',
  },
  {
    title: 'Project H2O',
    tag: 'Clean Water',
    gradient: 'linear-gradient(135deg, #00695c, #26a69a)',
    desc: 'Clean drinking water initiatives including well digging, filtration systems and sanitation awareness.',
  },
  {
    title: 'Baby Care Center',
    tag: 'Child Healthcare',
    gradient: 'linear-gradient(135deg, #f48fb1, #ce93d8)',
    desc: 'Essential healthcare, nutrition and support for infants and new mothers in underserved areas.',
  },
  {
    title: 'Dialysis Centre',
    tag: 'Healthcare',
    gradient: 'linear-gradient(135deg, #1565c0, #42a5f5)',
    desc: 'Free dialysis treatment and kidney health services for patients who cannot afford medical care.',
  },
]

const ProjectsCarousel = () => {
  return (
    <section className="relative py-16 md:py-24 overflow-hidden bg-white">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-primary/3 blur-3xl translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-accent/3 blur-3xl -translate-x-1/4 translate-y-1/4" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-10 md:mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full mb-3">
            <span className="w-1.5 h-1.5 bg-accent rounded-full" />
            Our Projects
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-dark-navy">
            Making a Difference{' '}
            <span className="text-primary">Together</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-lg mx-auto mt-2">
            Each project is a step toward a better world. Explore our initiatives and join the mission.
          </p>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="relative px-0 md:px-10 lg:px-14">
            <Swiper
              modules={[Autoplay, Pagination, Navigation]}
              spaceBetween={16}
              slidesPerView={1}
              loop={true}
              autoplay={{
                delay: 4000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              pagination={{
                clickable: true,
                bulletClass: 'swiper-pagination-bullet !bg-primary/30 !opacity-100 !w-2.5 !h-2.5',
                bulletActiveClass: 'swiper-pagination-bullet-active !bg-primary !w-3 !h-3',
              }}
              navigation={{
                nextEl: '.projects-next',
                prevEl: '.projects-prev',
              }}
              breakpoints={{
                640: { slidesPerView: 2, spaceBetween: 20 },
                1024: { slidesPerView: 3, spaceBetween: 24 },
              }}
              className="!pb-12"
            >
              {projects.map((project, i) => (
                <SwiperSlide key={project.title}>
                  <ProjectCard project={project} index={i} />
                </SwiperSlide>
              ))}
            </Swiper>

            <CarouselArrows prevClass="projects-prev" nextClass="projects-next" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ProjectsCarousel
