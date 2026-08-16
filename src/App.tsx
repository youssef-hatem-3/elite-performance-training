
import './App.css'
import { Navbar } from './components/layout/navBar'
import { Hero } from './components/sections/HeroSection'
import { Stats } from './components/sections/Stats'
import { Results } from'./components/sections/Results'
import { Programs } from './components/sections/Programs'
import { Faq } from './components/sections/Faq'
import { FinalCta } from './components/sections/FinalCta'
import { Footer } from './components/sections/Footer'

function App() {

  return (
    <>  
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Results />
        <Programs />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}

export default App
