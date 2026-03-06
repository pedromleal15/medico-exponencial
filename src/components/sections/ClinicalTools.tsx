import { motion } from 'framer-motion'
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'

interface Tool {
  icon: string
  title: string
  description: string
  iconBg: string
  borderColor: string
}

const tools: Tool[] = [
  {
    icon: '/assets/icon-calculadora-imc.svg',
    title: 'Calculadora de IMC',
    description:
      'Calcule o IMC e classifique o grau de obesidade com recomendações personalizadas.',
    iconBg: 'rgba(0,145,255,0.2)',
    borderColor: 'rgba(15,97,138,0.2)',
  },
  {
    icon: '/assets/icon-score-risco.svg',
    title: 'Score de Risco Metabólico',
    description:
      'Avaliação integrada de risco cardiometabólico com base em parâmetros clínicos e laboratoriais.',
    iconBg: 'rgba(41,163,153,0.1)',
    borderColor: 'rgba(41,163,153,0.2)',
  },
  {
    icon: '/assets/icon-acompanhamento.svg',
    title: 'Acompanhamento de Progresso',
    description:
      'Ferramentas de monitoramento para evolução ponderal, composição corporal e metas terapêuticas.',
    iconBg: 'rgba(244,157,37,0.1)',
    borderColor: 'rgba(244,157,37,0.2)',
  },
  {
    icon: '/assets/icon-relatorios.svg',
    title: 'Gerador de Relatórios',
    description:
      'Relatórios clínicos padronizados para documentação e comunicação entre especialistas.',
    iconBg: 'rgba(252,112,237,0.2)',
    borderColor: 'rgba(15,97,138,0.2)',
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

export function ClinicalTools() {
  const { ref, isVisible } = useIntersectionObserver(0.1)

  return (
    <section ref={ref} className="relative py-[80px] bg-black overflow-hidden">
      {/* Decorative blurred ellipses */}
      <div
        className="absolute top-[10%] left-[-5%] w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: '#f49d25',
          opacity: 0.1,
          filter: 'blur(120px)',
        }}
      />
      <div
        className="absolute bottom-[10%] right-[-5%] w-[350px] h-[350px] rounded-full pointer-events-none"
        style={{
          background: '#29a399',
          opacity: 0.1,
          filter: 'blur(120px)',
        }}
      />

      <div className="relative max-w-[768px] mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          {/* Badge */}
          <span className="inline-block font-body font-medium text-[12px] tracking-[0.5px] text-[#f49d25] border border-[#f49d25]/30 rounded-full px-4 py-1.5 mb-4">
            Recursos Exclusivos
          </span>

          <h2 className="font-display font-bold text-[28px] md:text-[32px] leading-[1.1]">
            <span className="text-[#f0f2f5]">Ferramentas </span>
            <span className="text-[#f49d25]">Clínicas</span>
          </h2>
          <p className="font-body text-[14px] md:text-[16px] text-[#f0f2f5]/60 mt-3 max-w-[550px] mx-auto">
            Recursos práticos para apoiar sua tomada de decisão no dia a dia
            clínico.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 gap-[20px]"
        >
          {tools.map((tool, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="rounded-[16px] p-5 flex flex-row items-start gap-[15px]"
              style={{
                background: 'rgba(240,242,245,0.05)',
                backdropFilter: 'blur(1.5px)',
                border: `1px solid ${tool.borderColor}`,
              }}
            >
              {/* Icon */}
              <div
                className="w-[48px] h-[48px] min-w-[48px] rounded-[12px] flex items-center justify-center"
                style={{ background: tool.iconBg }}
              >
                <img src={tool.icon} alt="" className="w-[24px] h-[24px]" />
              </div>

              {/* Content */}
              <div className="flex flex-col flex-1 min-w-0">
                <h3 className="font-display font-bold text-[16px] text-[#f0f2f5] mb-1">
                  {tool.title}
                </h3>
                <p className="font-body text-[14px] leading-[1.5] text-[#f0f2f5]/60 mb-3">
                  {tool.description}
                </p>
                <a
                  href="#"
                  className="flex items-center gap-[6px] text-[#f49d25] font-body font-medium text-[14px] hover:opacity-80 transition-opacity"
                >
                  Acessar
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M4.5 2.5L8 6L4.5 9.5"
                      stroke="#f49d25"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
