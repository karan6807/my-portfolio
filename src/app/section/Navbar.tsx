'use client'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { gsap } from 'gsap'

export default function Navbar() {
  const pathname = usePathname()
  
  useEffect(() => {
    // Only run animations on home page
    if (pathname === '/') {
      gsap.fromTo(".nav-link", 
        { opacity: 0, y: -50, filter: "blur(5px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 1, delay: 1.2 }
      );
    }
  }, [pathname])
    
  const [activeSection, setActiveSection] = useState('home')

  const scrollToSection = (id: string) => {
    setActiveSection(id)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 hidden xl:block">
      <div className="bg-white backdrop-blur-md rounded-full px-2 py-2">
        <div className="flex items-center space-x-8">
          <button 
            onClick={() => scrollToSection('home')} 
            className={`nav-link font-medium transition-colors duration-200 px-4 py-2 rounded-full ${
              activeSection === 'home' ? 'bg-gray-200 text-black' : 'text-black hover:text-black hover:bg-gray-200'
            }`}
          >
            Home
          </button>
          <button 
            onClick={() => scrollToSection('about')} 
            className={`nav-link font-medium transition-colors duration-200 px-4 py-2 rounded-full ${
              activeSection === 'about' ? 'bg-gray-200 text-black' : 'text-black hover:text-black hover:bg-gray-200'
            }`}
          >
            About
          </button>
          <button 
            onClick={() => scrollToSection('projects')} 
            className={`nav-link font-medium transition-colors duration-200 px-4 py-2 rounded-full ${
              activeSection === 'projects' ? 'bg-gray-200 text-black' : 'text-black hover:text-black hover:bg-gray-200'
            }`}
          >
            Works
          </button>
          <button 
            onClick={() => scrollToSection('contact')} 
            className={`nav-link font-medium transition-colors duration-200 px-4 py-2 rounded-full ${
              activeSection === 'contact' ? 'bg-gray-200 text-black' : 'text-black hover:bg-gray-200'
            }`}
          >
            Contact
          </button>
        </div>
      </div>
    </nav>
  )
}