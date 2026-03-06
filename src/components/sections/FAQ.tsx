import * as Accordion from '@radix-ui/react-accordion'
import { motion } from 'framer-motion'
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'

const faqItems = [
  {
    question:
      'Olire e Lirux estão no EMS Saúde, o Programa de Benefícios da EMS?',
    answer:
      'Sim, ambos os medicamentos fazem parte do EMS Saúde, o Programa de Benefícios da EMS, que oferece descontos e condições especiais para pacientes que utilizam medicamentos da linha EMS.',
  },
  {
    question:
      'O que significa Olire e Lirux serem de alta pureza? O que isso traz de ganho para o paciente? Existe algum risco diferenciado associado a tal pureza?',
    answer:
      'Olire e Lirux são produzidos com matéria-prima de alta pureza, o que significa que passaram por processos rigorosos de purificação durante a síntese química, garantindo a qualidade e segurança do produto final para o paciente.',
  },
  {
    question:
      'Vi uma matéria na revista exame e nas redes sociais sobre as canetas de vocês. Vocês vão lançar o genérico?',
    answer:
      'A matéria se refere ao lançamento da liraglutida pela EMS, disponível nas marcas Olire (para diabetes tipo 2) e Lirux (para obesidade). São medicamentos biossimilares que oferecem uma alternativa acessível e de qualidade para o tratamento dessas condições.',
  },
  {
    question: 'Como sei que a síntese química é segura?',
    answer:
      'A síntese química dos nossos medicamentos segue rigorosos padrões internacionais de qualidade. Todos os processos são validados e monitorados pela ANVISA, garantindo que cada lote atenda aos mais altos padrões de segurança e eficácia.',
  },
  {
    question:
      'Por que usaria um medicamento de uso diário, sendo que agora temos a GLP-1 de uso semanal?',
    answer:
      'A liraglutida de uso diário oferece vantagens como ajuste fino de dose, controle mais preciso dos efeitos colaterais e possibilidade de titulação gradual. Além disso, alguns pacientes podem se beneficiar da administração diária para um controle mais consistente dos níveis glicêmicos.',
  },
  {
    question:
      'Diante de tantas possibilidades de tratamento pra DM2 ou Obesidade, por que escolheria uma liraglutida injetável como terapia medicamentosa?',
    answer:
      'A liraglutida injetável oferece benefícios comprovados em redução de peso, controle glicêmico e proteção cardiovascular. Sua eficácia é respaldada por extensos estudos clínicos, e a apresentação em caneta facilita a administração pelo próprio paciente.',
  },
  {
    question:
      'Quais os diferenciais desses dois medicamentos em relação a medicamentos referência?',
    answer:
      'Olire e Lirux oferecem a mesma eficácia e segurança do medicamento referência, com a vantagem de maior acessibilidade. São produzidos com matéria-prima de alta pureza e passam por rigorosos controles de qualidade da EMS, a maior farmacêutica do Brasil.',
  },
]

export function FAQ() {
  const { ref, isVisible } = useIntersectionObserver(0.1)

  return (
    <section id="info" ref={ref} className="py-[60px] bg-[#fcfbf8]">
      <div className="max-w-[860px] mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="font-heading font-bold text-[22px] md:text-[26px] leading-[1.2]">
            <span
              style={{
                background:
                  'linear-gradient(87.2deg, rgb(0,145,255) 0.12%, rgb(244,157,37) 124.19%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Dúvidas Frequentes
            </span>{' '}
            <span className="text-[#192434]">sobre Olire e Lirux</span>
            {' - '}
            <span className="text-[#6c7c93] font-normal">Lançamentos EMS</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion.Root
            type="single"
            collapsible
            className="flex flex-col gap-3"
          >
            {faqItems.map((item, i) => (
              <Accordion.Item
                key={i}
                value={`item-${i}`}
                className="bg-white rounded-[16px] border border-[#d9d9d9] overflow-hidden shadow-[0px_4px_4px_rgba(0,0,0,0.06)] data-[state=open]:shadow-[0px_4px_8px_rgba(0,0,0,0.1)] transition-shadow duration-200"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="w-full flex items-center justify-between gap-4 px-6 py-[24px] text-left font-heading font-medium text-[16px] md:text-[18px] text-[#1c1b1f] tracking-[0.15px] leading-[27px] hover:text-[#0091ff] transition-colors cursor-pointer group">
                    <span>{item.question}</span>
                    <img
                      src="/assets/icon-faq-chevron.svg"
                      alt=""
                      className="w-[20px] h-[20px] shrink-0 group-data-[state=open]:rotate-180 transition-transform duration-200"
                    />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="overflow-hidden data-[state=open]:animate-slideDown data-[state=closed]:animate-slideUp">
                  <div className="px-6 pb-6 font-body text-[14px] md:text-[15px] text-[#6c7c93] leading-[1.7]">
                    {item.answer}
                  </div>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </motion.div>
      </div>
    </section>
  )
}
