import dynamic from 'next/dynamic'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Skills from '@/components/sections/Skills'
import Contact from '@/components/sections/Contact'

// Heavy sections lazy-loaded after hero paint
const Hero = dynamic(() => import('@/components/sections/Hero'), { ssr: true })
const About = dynamic(() => import('@/components/sections/About'), { ssr: false })
const Projects = dynamic(() => import('@/components/sections/Projects'), { ssr: false })

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
