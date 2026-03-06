import { motion } from 'framer-motion'
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'
import { Book1, Clock, People, Star1, ArrowRight2 } from 'iconsax-react'

interface Course {
  level: string
  title: string
  description: string
  modules: number
  hours: number
  students: number
  rating: number
}

const courses: Course[] = [
  {
    level: 'Iniciante',
    title: 'Fundamentos da Obesidade',
    description:
      'Fisiopatologia, epidemiologia e bases do tratamento multidisciplinar da obesidade.',
    modules: 8,
    hours: 12,
    students: 1240,
    rating: 4.9,
  },
  {
    level: 'Avançado',
    title: 'Farmacoterapia Avançada',
    description:
      'GLP-1, GIP, combinações terapêuticas e manejo de comorbidades metabólicas.',
    modules: 6,
    hours: 9,
    students: 860,
    rating: 4.8,
  },
  {
    level: 'Intermediário',
    title: 'Abordagem Nutricional Baseada em Evidências',
    description:
      'Estratégias nutricionais com base em evidências para manejo da obesidade.',
    modules: 10,
    hours: 15,
    students: 980,
    rating: 4.7,
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const },
  },
}

export function Cursos() {
  const { ref, isVisible } = useIntersectionObserver(0.1)

  return (
    <section ref={ref} className="relative py-[80px] overflow-hidden">
      {/* Background video */}
      <div className="absolute inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/assets/cursos-bg-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/70" />
      </div>

      <div className="relative max-w-[1050px] mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="font-display font-bold text-[28px] md:text-[32px] leading-[1.1]">
            <span
              style={{
                background:
                  'linear-gradient(163.617deg, rgb(38,131,235) 0%, rgb(244,157,37) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Trilha de Cursos
            </span>
          </h2>
          <p className="font-body text-[16px] text-white/80 mt-3">
            Formação estruturada com certificação para profissionais de saúde.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-3 gap-[20px]"
        >
          {courses.map((course, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="bg-white border border-[#e0e6eb] rounded-[12px] overflow-hidden flex flex-col"
            >
              {/* Gradient header */}
              <div
                className="px-5 py-4 flex items-center justify-between"
                style={{
                  background:
                    'linear-gradient(76.1deg, rgb(0,145,255) 2%, rgb(244,157,37) 113%)',
                }}
              >
                <span className="bg-[rgba(244,157,37,0.2)] border border-white/30 rounded-full px-[14px] py-[5px] text-white font-body font-semibold text-[12px]">
                  {course.level}
                </span>
              </div>

              {/* Card body */}
              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-display font-bold text-[18px] leading-[1.4] text-[#192434] mb-2">
                  {course.title}
                </h3>
                <p className="font-body text-[14px] leading-[1.5] text-[#6c7c93] mb-5">
                  {course.description}
                </p>

                {/* Metadata */}
                <div className="flex items-center gap-4 text-[#6c7c93] mb-5 mt-auto">
                  <div className="flex items-center gap-[6px]">
                    <Book1 size={16} color="#6c7c93" variant="Outline" />
                    <span className="font-body text-[12px]">
                      {course.modules} módulos
                    </span>
                  </div>
                  <div className="flex items-center gap-[6px]">
                    <Clock size={16} color="#6c7c93" variant="Outline" />
                    <span className="font-body text-[12px]">
                      {course.hours}h
                    </span>
                  </div>
                  <div className="flex items-center gap-[6px]">
                    <People size={16} color="#6c7c93" variant="Outline" />
                    <span className="font-body text-[12px]">
                      {course.students}
                    </span>
                  </div>
                  <div className="flex items-center gap-[6px]">
                    <Star1 size={16} color="#f49d25" variant="Bold" />
                    <span className="font-body text-[12px]">
                      {course.rating}
                    </span>
                  </div>
                </div>

                {/* Button */}
                <button className="w-full bg-[#0091ff] rounded-[12px] py-[10px] flex items-center justify-center gap-2 cursor-pointer hover:bg-[#007ae6] transition-colors">
                  <span className="font-display font-semibold text-[14px] text-white">
                    Acessar Curso
                  </span>
                  <ArrowRight2 size={16} color="#ffffff" variant="Outline" />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
