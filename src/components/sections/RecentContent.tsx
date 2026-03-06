import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'

const tabs = [
  'Atualizações Mundiais',
  'PubMed Traduzido',
  'Vídeos',
  'Artigos',
  'Podcasts',
]

interface ContentCard {
  image: string
  title: string
  description: string
  publisher: string
}

const cards: ContentCard[] = [
  {
    image: '/assets/article-liraglutida.png',
    title:
      'Efeitos da liraglutida nas funções gastrointestinais e no peso na obesidade: um ensaio clínico e farmacogenômico randomizado',
    description: 'Abstrato',
    publisher: 'Wiley Online Library',
  },
  {
    image: '/assets/article-glp1-food.png',
    title:
      'Compra de alimentos para consumidores após a iniciação do agonista do receptor do peptídeo-1 semelhante ao glucagon',
    description: 'Abstrato',
    publisher: 'JamaNetwork',
  },
  {
    image: '/assets/article-glp1-food.png',
    title:
      'Inibidores de SGLT2 versus agonistas do receptor de GLP-1 para resultados renais em indivíduos com diabetes tipo 2',
    description: 'Abstrato',
    publisher: 'JamaNetwork',
  },
  {
    image: '/assets/article-glp1-food.png',
    title:
      'Ética do aconselhamento sobre estilo de vida sozinho na era do GLP-1',
    description: 'Abstrato',
    publisher: 'JamaNetwork',
  },
]

export function RecentContent() {
  const [activeTab, setActiveTab] = useState(0)
  const { ref, isVisible } = useIntersectionObserver(0.1)
  const scrollRef = useRef<HTMLDivElement>(null)

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -264, behavior: 'smooth' })
  }

  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: 264, behavior: 'smooth' })
  }

  return (
    <section id="arquivos" ref={ref} className="py-[60px] bg-[#fcfbf8]">
      <div className="max-w-[1050px] mx-auto px-6 md:px-8">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-3 mb-8"
        >
          <img
            src="/assets/icon-recently-added.svg"
            alt=""
            className="w-[28px] h-[28px]"
          />
          <h2 className="font-heading text-[20px] md:text-[23px] leading-[1.3]">
            <span className="font-light text-[#192434]">Conteúdos </span>
            <span className="font-bold text-[#192434]">
              adicionados recentemente
            </span>
          </h2>
        </motion.div>

        {/* White container card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="bg-white border-[0.874px] border-[#d9d9d9] rounded-[28px] p-6 md:p-8"
        >
          {/* Tabs - underline style */}
          <div className="flex items-center gap-6 border-b border-[#e0e6eb] mb-6 overflow-x-auto">
            {tabs.map((tab, i) => (
              <button
                key={tab}
                onClick={() => setActiveTab(i)}
                className="relative pb-3 whitespace-nowrap font-heading text-[14px] transition-all cursor-pointer"
                style={{
                  color: activeTab === i ? '#2a5a9a' : '#788393',
                  fontWeight: activeTab === i ? 600 : 400,
                }}
              >
                {tab}
                {activeTab === i && (
                  <span className="absolute bottom-0 left-0 right-0 h-[3.5px] bg-[#2a5a9a] rounded-full" />
                )}
              </button>
            ))}
          </div>

          {/* Cards carousel */}
          <div className="relative">
            {/* Scroll arrows */}
            <button
              onClick={scrollLeft}
              className="absolute left-[-16px] top-1/2 -translate-y-1/2 z-10 w-[35px] h-[35px] rounded-full flex items-center justify-center cursor-pointer opacity-50 hover:opacity-80 transition-opacity"
              style={{
                backdropFilter: 'blur(2.623px)',
                background: 'rgba(255,255,255,0.37)',
              }}
            >
              <img
                src="/assets/icon-arrow-left.svg"
                alt="Anterior"
                className="w-[16px] h-[16px]"
              />
            </button>
            <button
              onClick={scrollRight}
              className="absolute right-[-16px] top-1/2 -translate-y-1/2 z-10 w-[35px] h-[35px] rounded-full flex items-center justify-center cursor-pointer opacity-50 hover:opacity-80 transition-opacity"
              style={{
                backdropFilter: 'blur(2.623px)',
                background: 'rgba(255,255,255,0.37)',
              }}
            >
              <img
                src="/assets/icon-arrow-right.svg"
                alt="Próximo"
                className="w-[16px] h-[16px]"
              />
            </button>

            <div
              ref={scrollRef}
              className="flex gap-[16px] overflow-x-auto pb-2"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {cards.map((card, i) => (
                <article
                  key={i}
                  className="min-w-[245px] max-w-[245px] rounded-[10px] overflow-hidden flex-shrink-0 shadow-[0px_4px_9px_3.5px_rgba(0,0,0,0.05)]"
                >
                  <div className="relative h-[140px] overflow-hidden">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-3">
                    <h3 className="font-heading font-bold text-[14px] leading-[1.4] text-[#142545] mb-1 line-clamp-3">
                      {card.title}
                    </h3>
                    <p className="font-heading text-[11px] leading-[1.5] text-[#64748b] mb-3">
                      {card.description}
                    </p>
                  </div>
                  <div className="border-t border-[#f0f0f0] px-3 py-2">
                    <span className="font-heading text-[10px] text-[#939495]">
                      Publicado por{' '}
                      <span className="font-medium text-[#3b3d3e]">
                        {card.publisher}
                      </span>
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
