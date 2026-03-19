import Navbar      from './components/NavBar'
import Hero        from './components/Hero'
import About       from './components/About'
import Tracks      from './components/Tracks'
import MixSection  from './components/MixSection'
import Gigs        from './components/Gigs'
import Contact     from './components/Contact'
import Footer      from './components/Footer'

export default function App(){
  return (
    <>
     <Navbar />
      <Hero />
      <About />
      <Tracks />
      <MixSection />
      <Gigs />
      <Contact />
      <Footer />
    </>
  )
}