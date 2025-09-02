'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { gsap } from 'gsap'
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Projects() {
  const router = useRouter()

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Reset elements to initial state
    gsap.set(["#head-p", "#line-p", ".project"], { opacity: 1, y: 0, filter: "blur(0px)" });

    // Kill existing ScrollTriggers
    ScrollTrigger.getAll().forEach(trigger => trigger.kill());

    gsap.from("#head-p", {
      opacity: 0,
      y: 50,
      filter: "blur(5px)",
      duration: 1,
      scrollTrigger: {
        trigger: "#projects",
        start: "top 80%",
      },
    });

    gsap.from("#line-p", {
      opacity: 0,
      delay: 0.3,
      duration: 1,
      scrollTrigger: {
        trigger: "#projects",
        start: "top 80%",
      },
    });

    gsap.from(".project", {
      opacity: 0,
      y: 40,
      delay: 0.3,
      duration: 1,
      scrollTrigger: {
        trigger: "#projects",
        start: "top 80%",
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

  const projects = [
    {
      id: 1,
      title: "PrimeTube - Video Streaming Platform",
      description: "A modern video streaming platform built with React and Next.js, featuring seamless video playback, user authentication, and responsive design.",
      image: "/PrimeTube.png",
      video: "/prime.mp4",
      bgColor: "from-blue-500 to-purple-600",
      textColor: "text-white"
    },
    {
      id: 2,
      title: "FixMyTech - Tech Support Platform",
      description: "A comprehensive tech support platform providing solutions for hardware and software issues, featuring real-time chat support and troubleshooting guides.",
      image: "/tech_thumb.png",
      video: "/fixmytech.mp4",
      bgColor: "from-teal-600 to-teal-700",
      textColor: "text-white"
    },
    {
      id: 3,
      title: "Urban Trash - Waste management system",
      description: "Urban Trash is a B2B waste aggregation platform dedicated to sustainable waste management. They provide solutions for businesses, ensuring efficient waste collection.",
      image: "/api/placeholder/400/250",
      bgColor: "from-green-400 to-green-500",
      textColor: "text-white"
    }
  ];

  return (
    <section id="projects" className="min-h-screen flex items-center justify-center bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 id='head-p' className="text-3xl md:text-5xl lg:text-6xl font-normal md:font-thin text-black mb-4 tracking-wide">
            My Projects
          </h2>
          <div id='line-p' className="w-24 h-px bg-black mx-auto"></div>
        </div>

        {/* Projects Grid */}
        <div className="project grid lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group cursor-pointer"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              onClick={() => router.push(`/project-detail/${project.id}`)}
            >
              {/* Project Image/Visual */}
              <div className={`relative h-64 rounded-2xl mb-6 overflow-hidden ${project.id === 1 || project.id === 2
                  ? 'border border-gray-200 shadow-lg group-hover:shadow-xl transition-all duration-300'
                  : 'bg-black'
                }`}>
                {project.id === 1 || project.id === 2 ? (
                  // Projects with image/video functionality
                  <>
                    {hoveredProject === project.id && project.video ? (
                      <video
                        className="w-full h-full object-cover"
                        autoPlay
                        muted
                        loop
                      >
                        <source src={project.video} type="video/mp4" />
                      </video>
                    ) : (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    )}
                    {/* Subtle overlay for better text contrast */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  </>
                ) : (
                  // Other projects with gradient background
                  <>
                    <div className={`absolute inset-0 bg-gradient-to-br ${project.bgColor}`}></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                        <div className="text-2xl font-bold text-white mb-2">
                          {project.title.split(' ')[0]}
                        </div>
                        <div className="w-16 h-px bg-white/50"></div>
                      </div>
                    </div>
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="text-white font-light">View Project</div>
                    </div>
                  </>
                )}
              </div>

              {/* Project Info */}
              <div className="space-y-4">
                <h3 className="text-lg md:text-xl font-medium text-black leading-tight group-hover:text-gray-600 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                {/* Action Buttons */}
                <div className="pt-4 flex gap-3">
                  <button className="flex-1 inline-flex items-center justify-center px-4 py-2.5 bg-black text-white text-sm font-light tracking-wide hover:bg-gray-800 transition-colors duration-300 rounded-lg">
                    <svg className="mr-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    Live Preview
                  </button>
                  <button className="flex-1 inline-flex items-center justify-center px-4 py-2.5 border border-gray-300 text-gray-700 text-sm font-light tracking-wide hover:border-black hover:text-black transition-all duration-300 rounded-lg">
                    <svg className="mr-2 w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    GitHub
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}