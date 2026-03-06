import { motion } from 'framer-motion'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const },
  },
}

export function Hero() {
  return (
    <section className="relative min-h-[900px] lg:min-h-[1020px] overflow-hidden">
      {/* Background video/image */}
      <div className="absolute inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/assets/hero-bg.jpg"
          className="w-full h-full object-cover"
        >
          <source src="/assets/hero-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
      </div>

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[120px] pt-[180px] md:pt-[240px] pb-[100px]">
        {/* Title block */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-4 max-w-[600px]"
        >
          <motion.h1
            variants={itemVariants}
            className="font-heading font-bold text-[40px] md:text-[50px] lg:text-[60px] leading-[1.05] tracking-[-1px]"
            style={{
              background: 'linear-gradient(to right, #2d79ff, #f49d25)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Médico Exponencial
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="font-heading font-semibold text-[24px] md:text-[32px] lg:text-[38px] leading-[1.03] text-white tracking-[-0.5px]"
          >
            Conectamos especialistas com evidências científicas.
          </motion.p>
        </motion.div>

        {/* Form card - glassmorphism */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] as const }}
          className="mt-10 w-full max-w-[510px] rounded-[34px] border-[0.85px] border-white/20 p-8 md:p-10"
          style={{
            backdropFilter: 'blur(8.5px)',
            background: 'rgba(0,0,0,0.1)',
            boxShadow:
              '0px 8.5px 17px 0px rgba(0,0,0,0.4), inset 0px 0px 25.5px 0px rgba(255,255,255,0.2)',
          }}
        >
          <div className="text-center mb-8">
            <h2 className="font-body font-semibold text-[28px] md:text-[35px] text-white leading-tight">
              Entre na lista!
            </h2>
            <p className="font-body text-[14px] md:text-[17.5px] text-white/80 mt-2">
              Aproveite por tempo limitado!
            </p>
          </div>

          <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block font-body font-medium text-[18px] md:text-[20.78px] text-white mb-2">
                Email
              </label>
              <input
                type="email"
                placeholder="Email"
                className="w-full h-[48px] rounded-[47px] px-6 text-white placeholder:text-white/45 text-[17px] border-[1.2px] border-[#efefef]/30 focus:outline-none focus:ring-2 focus:ring-white/30"
                style={{
                  background:
                    'linear-gradient(169deg, rgba(239,239,239,0.047) 0%, rgba(255,255,255,0.008) 100%)',
                  boxShadow: '0px 2.4px 15.3px 0px rgba(0,0,0,0.25)',
                }}
              />
            </div>

            <div>
              <label className="block font-body font-medium text-[18px] md:text-[20.78px] text-white mb-2">
                CRM
              </label>
              <input
                type="text"
                placeholder="CRM"
                className="w-full h-[48px] rounded-[47px] px-6 text-white placeholder:text-white/45 text-[17px] border-[1.2px] border-[#efefef]/30 focus:outline-none focus:ring-2 focus:ring-white/30"
                style={{
                  background:
                    'linear-gradient(169deg, rgba(239,239,239,0.047) 0%, rgba(255,255,255,0.008) 100%)',
                  boxShadow: '0px 2.4px 15.3px 0px rgba(0,0,0,0.25)',
                }}
              />
            </div>

            <div className="flex justify-center mt-2">
              <button
                type="submit"
                className="min-w-[168px] h-[51px] rounded-[47px] font-accent font-medium text-[22px] tracking-[0.66px] text-[#1e1e1e] cursor-pointer transition-all hover:opacity-90"
                style={{
                  background:
                    'linear-gradient(225.48deg, rgba(255,255,255,0.9) 38.45%, rgba(217,217,217,0.85) 61.55%)',
                  boxShadow:
                    '0 0 16px 4px rgba(255,255,255,0.25), 0 0 40px 8px rgba(255,255,255,0.1)',
                }}
              >
                Reservar
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
