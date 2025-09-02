/* eslint-disable react/no-unescaped-entities */
"use client"
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { gsap } from 'gsap'

export default function Home() {
  const pathname = usePathname()
  
  useEffect(() => {
    // Only run animations on home page
    if (pathname === '/') {
      gsap.fromTo(".head", 
        { opacity: 0, y: 30, filter: "blur(10px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", stagger: 0.2, duration: 1 }
      );
      
      gsap.fromTo(".sub-head", 
        { opacity: 0, y: 30, filter: "blur(10px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", stagger: 0.2, duration: 1, delay: 0.5 }
      );
      
      gsap.fromTo("#down", 
        { opacity: 0, y: 30, filter: "blur(5px)" },
        { opacity: 1, y: 0,filter: "blur(0px)", duration: 1, delay: 1 }
      );
      
      gsap.fromTo(["#left", "#right"], 
        { opacity: 0, y: -30 },
        { opacity: 1, y: 0, duration: 1, delay: 1.2 }
      );
    }
  }, [pathname])

    return (
        <section id="home" className="min-h-screen flex flex-col bg-white pt-2 xl:pt-0">
            {/* Top section with name and download button - NO GSAP ANIMATION */}
            <div className="flex justify-between items-center px-8 xl:mt-6">
                <div id='left' className="text-lg md:text-2xl font-bold text-gray-800">
                    Karan Parmar
                </div>
                <button id='right' className="bg-black text-white px-6 py-3 rounded-full hover:bg-gray-800 transition-colors font-medium">
                    Download Resume
                </button>
            </div>

            {/* Center content - WITH GSAP ANIMATIONS */}
            <div className="flex-1 flex items-center justify-center px-8">
                <div className="text-center max-w-4xl">
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-light md:font-thin text-gray-900 leading-tight font-sans tracking-tight" style={{ fontFamily: 'Helvetica Neue, Helvetica, Arial, sans-serif' }}>
                        <span className="head block -mb-2">Building Modern</span>
                        <span className="head block -mb-2 text-gray-800">Web Experiences</span>
                        <span className="head block text-gray-800">That Convert!</span>
                    </h1>

                    <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed"
                    >
                        <span className="sub-head block">Passionate web developer specializing in React, Next.js, and modern</span>
                        <span className="sub-head block">frontend technologies. I create fast, responsive websites that deliver</span>
                        <span className="sub-head block">exceptional user experiences.</span> 
                    </p>

                    <div id='down' className="flex flex-col items-center space-y-3">
                        <button className="bg-black text-white px-8 py-4 rounded-full hover:bg-gray-800 transition-colors font-medium text-lg flex items-center">
                            Download Me
                            <span className="ml-2">→</span>
                        </button>
                        <p className="text-gray-500 text-sm flex items-center">
                            📄 Yes, that's my resume.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}