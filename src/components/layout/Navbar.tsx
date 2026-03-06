import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HambergerMenu, CloseSquare } from 'iconsax-react'

const navLinks = [
  { label: 'Arquivos EMS', href: '#arquivos' },
  { label: 'Informações Olire', href: '#info' },
  { label: 'Sobre o Lirux', href: '#lirux' },
  { label: 'Navegue', href: '#navegue' },
  { label: 'Termos e Outros', href: '#termos' },
  { label: 'Parceiros', href: '#parceiros' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-white/90 backdrop-blur-lg shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-8 lg:px-16 flex items-center justify-between h-[68px]">
        <div className="flex items-center gap-3">
          <img
            src="/assets/logo-medico-exponencial.png"
            alt="Médico Exponencial"
            className="h-10 w-auto"
          />
        </div>

        {/* Desktop nav links */}
        <div className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`font-heading text-[14px] font-medium tracking-[0.1px] transition-colors whitespace-nowrap ${
                scrolled
                  ? 'text-[#192434] hover:text-[#0091ff]'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <img
            src="/assets/logo-ems.png"
            alt="EMS"
            className="h-8 w-auto"
          />

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <CloseSquare
                size={28}
                color="#192434"
                variant="Outline"
              />
            ) : (
              <HambergerMenu
                size={28}
                color={scrolled ? '#192434' : '#ffffff'}
                variant="Outline"
              />
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            className="lg:hidden overflow-hidden bg-white/95 backdrop-blur-lg border-t border-[#d9d9d9]"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-heading text-[16px] font-medium text-[#192434] hover:text-[#0091ff] py-3 px-3 rounded-lg hover:bg-[#f0f2f5] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
