import Navbar from './section/Navbar'
import Home from './section/Home'
import About from './section/About'
import Project from './section/Project'
import Contact from './section/Contact'
import LoopLogo from './section/LoopLogo'

export default function Page() {
  return (
    <>
      <Navbar />
      <Home />
      <LoopLogo/>
      <About />
      <Project />
      <Contact />
    </>
  )
}
