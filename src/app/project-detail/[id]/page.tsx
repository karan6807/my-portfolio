'use client'
import { useParams, useRouter } from 'next/navigation'

export default function ProjectDetail() {
  const params = useParams()
  const router = useRouter()
  const projectId = params.id

  const projects = {
    '1': {
      title: "PrimeTube - Video Streaming Platform",
      description: "A comprehensive video streaming platform with dual authentication system (User/Admin) featuring OTP-based security, video upload capabilities, and administrative dashboard for complete platform management.",
      image: "/PrimeTube.png",
      video: "/prime.mp4",
      technologies: ["React.js", "Next.js", "Supabase", "Tailwind CSS", "OTP Authentication"],
      features: [
        "Dual Authentication System (User & Admin)",
        "OTP-Based Secure Login",
        "Video Upload & Management",
        "Video Streaming & Playback",
        "Admin Dashboard with Analytics",
        "User Management System",
        "Responsive Video Player",
        "Content Discovery & Browse"
      ],
      challenges: [
        "Implementing secure OTP authentication system for both users and admins",
        "Managing video uploads and storage with Supabase",
        "Creating role-based access control for different user types",
        "Building comprehensive admin dashboard for platform oversight"
      ],
      process: "Developed a full-stack video streaming platform using Next.js and React. Integrated Supabase for backend services including authentication, database, and file storage. Implemented OTP-based authentication for enhanced security with separate user and admin access levels. Built responsive UI with Tailwind CSS and created an admin panel for complete platform management including user oversight and content moderation.",
      liveUrl: "#",
      githubUrl: "#"
    },
    '2': {
      title: "FixMyTech - Tech Support Platform", 
      description: "A comprehensive tech repair management system with multi-role authentication (User, Admin, Engineer) featuring request management, assignment workflow, and real-time tracking from request to completion.",
      image: "/tech_thumb.png",
      video: "/fixmytech.mp4",
      technologies: ["React.js", "Next.js", "MongoDB", "Socket.io", "JWT", "Tailwind CSS"],
      features: [
        "Triple Authentication System (User, Admin, Engineer)",
        "Repair Request Management",
        "Admin Assignment Dashboard",
        "Engineer Task Management",
        "Real-time Status Updates",
        "Request Tracking System",
        "Role-based Access Control",
        "Notification System"
      ],
      challenges: [
        "Building complex multi-role authentication and authorization system",
        "Creating efficient request-to-engineer assignment workflow",
        "Implementing real-time updates across different user roles",
        "Managing state synchronization between admin assignments and engineer tasks"
      ],
      process: "Built a comprehensive tech repair management platform with distinct workflows for three user types. Users submit repair requests, admins review and assign engineers, and engineers manage their assigned tasks. Implemented JWT authentication with role-based middleware using Next.js API routes, created separate dashboards for each user type, and used Socket.io for real-time notifications and status updates throughout the repair process lifecycle.",
      liveUrl: "#",
      githubUrl: "#"
    },
    '3': {
      title: "Urban Trash - Waste Management System",
      description: "Urban Trash is a B2B waste aggregation platform dedicated to sustainable waste management. They provide solutions for businesses, ensuring efficient waste collection.",
      image: "/api/placeholder/400/250",
      video: "",
      technologies: ["React", "Node.js", "Express", "MySQL", "Google Maps API", "Chart.js"],
      features: [
        "Route Optimization",
        "Waste Collection Scheduling",
        "Analytics Dashboard",
        "GPS Tracking",
        "Client Management"
      ],
      challenges: [
        "Integrating Google Maps for route optimization",
        "Building complex scheduling algorithms",
        "Creating data visualization for waste analytics"
      ],
      process: "Built a comprehensive B2B platform focusing on waste management efficiency. Integrated Google Maps API for route planning and GPS tracking. Developed analytics dashboard using Chart.js for data visualization. Used MySQL for robust data management.",
      liveUrl: "#",
      githubUrl: "#"
    }
  }

  const project = projects[projectId as keyof typeof projects]

  if (!project) {
    return <div>Project not found</div>
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="flex justify-between items-center p-8">
        <button 
          onClick={() => router.push('/')}
          className="flex items-center text-gray-600 hover:text-black transition-colors"
        >
          ← Back
        </button>
        <div className="text-lg md:text-2xl font-bold text-gray-800">Karan</div>
      </div>

      {/* Project Content */}
      <div className="max-w-6xl mx-auto px-8 pb-20">
        <div className="mb-12">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-normal md:font-thin text-black mb-6">{project.title}</h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl">{project.description}</p>
        </div>

        {/* Project Media */}
        <div className="mb-12">
          {project.video ? (
            <video 
              className="w-full max-w-4xl mx-auto rounded-lg"
              controls
              poster={project.image}
            >
              <source src={project.video} type="video/mp4" />
            </video>
          ) : (
            <img 
              src={project.image} 
              alt={project.title}
              className="w-full max-w-4xl mx-auto rounded-lg"
            />
          )}
        </div>

        {/* Development Process */}
        <div className="mb-12">
          <h3 className="text-xl md:text-2xl font-medium md:font-thin text-black mb-6">Development Process</h3>
          <p className="text-gray-600 leading-relaxed">{project.process}</p>
        </div>

        {/* Key Features */}
        <div className="mb-12">
          <h3 className="text-xl md:text-2xl font-medium md:font-thin text-black mb-6">Key Features</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {project.features.map((feature, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-black rounded-full"></div>
                <span className="text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Challenges & Solutions */}
        <div className="mb-12">
          <h3 className="text-xl md:text-2xl font-medium md:font-thin text-black mb-6">Challenges & Solutions</h3>
          <div className="space-y-4">
            {project.challenges.map((challenge, index) => (
              <div key={index} className="border-l-2 border-gray-200 pl-4">
                <p className="text-gray-600">{challenge}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Technologies */}
        <div className="mb-12">
          <h3 className="text-xl md:text-2xl font-medium md:font-thin text-black mb-6">Technologies Used</h3>
          <div className="flex flex-wrap gap-3">
            {project.technologies.map((tech, index) => (
              <span 
                key={index}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-full text-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <a 
            href={project.liveUrl}
            className="px-8 py-3 bg-black text-white hover:bg-gray-800 transition-colors"
          >
            Live Preview
          </a>
          <a 
            href={project.githubUrl}
            className="px-8 py-3 border border-gray-300 text-gray-700 hover:border-black hover:text-black transition-all"
          >
            GitHub
          </a>
        </div>
      </div>
    </div>
  )
}