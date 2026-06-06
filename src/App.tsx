import { LanguageProvider } from './i18n/LanguageContext'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Features } from './components/Features'
import { Specs } from './components/Specs'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

function App() {
  return (
    <LanguageProvider>
      <div className="overflow-hidden">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Features />
          <Specs />
          <Contact />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  )
}

export default App
