import { motion } from 'framer-motion'
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'

const specialties = [
  { label: 'Endocrinologia', icon: '/assets/icon-endocrinologia.svg' },
  { label: 'Cardiologia', icon: '/assets/icon-cardiologia.svg' },
  { label: 'Psiquiatria', icon: '/assets/icon-psiquiatria.svg' },
  { label: 'Nutrição', icon: '/assets/icon-nutricao.svg' },
  { label: 'Med. Esportiva', icon: '/assets/icon-med-esportiva.svg' },
  { label: 'Farmacologia', icon: '/assets/icon-farmacologia.svg' },
  { label: 'Cirurgia Bariátrica', icon: '/assets/icon-cirurgia-bariatrica.svg' },
  { label: 'Pneumologia', icon: '/assets/icon-pneumologia.svg' },
]

export function Especialidades() {
  const { ref, isVisible } = useIntersectionObserver(0.1)

  return (
    <section ref={ref} className="py-[60px] bg-[#fcfbf8]">
      <div className="max-w-[1050px] mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="font-display font-bold text-[26px] md:text-[32px] leading-[1.1]">
            <span className="text-[#192434]">Especialidades </span>
            <span
              style={{
                background:
                  'linear-gradient(163.617deg, rgb(38,131,235) 0%, rgb(244,157,37) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Conectadas
            </span>
          </h2>
          <p className="font-body text-[18px] md:text-[24px] leading-[1.4] text-[#6c7c93] mt-3 max-w-[700px] mx-auto">
            Abordagem multidisciplinar para o manejo integral da obesidade.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-[12px] max-w-[880px] mx-auto"
        >
          {specialties.map((s) => (
            <div
              key={s.label}
              className="flex items-center gap-[9px] bg-white border-[1.146px] border-[#e0e6eb] rounded-full px-[19px] py-[13px] hover:shadow-sm transition-shadow"
            >
              <img src={s.icon} alt="" className="w-[18px] h-[18px]" />
              <span className="font-body font-medium text-[14px] md:text-[16px] text-[#192434] whitespace-nowrap">
                {s.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
