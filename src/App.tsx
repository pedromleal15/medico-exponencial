import { Navbar } from '@/components/layout/Navbar'
import { Hero } from '@/components/sections/Hero'
import { Especialidades } from '@/components/sections/Especialidades'
import { Cursos } from '@/components/sections/Cursos'
import { ClinicalTools } from '@/components/sections/ClinicalTools'
import { RecentContent } from '@/components/sections/RecentContent'
import { FAQ } from '@/components/sections/FAQ'
import { Footer } from '@/components/layout/Footer'

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Especialidades />
      <Cursos />
      <ClinicalTools />
      <RecentContent />
      <FAQ />
      <Footer />
    </div>
  )
}

export default App
