
"use client"

export default function LoopLogo() {
  const logos = Array.from({ length: 12 }, (_, i) => `/${i + 1}-logo.png`)

  return (
    <div className="w-full overflow-hidden bg-white py-8">
      <div className="flex animate-scroll">
        {/* First set of logos */}
        <div className="flex items-center space-x-8 min-w-max">
          {logos.map((logo, index) => (
            <img
              key={index}
              src={logo}
              alt={`Logo ${index + 1}`}
              className="h-16 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
            />
          ))}
        </div>
        {/* Duplicate set for seamless loop */}
        <div className="flex items-center space-x-8 min-w-max ml-8">
          {logos.map((logo, index) => (
            <img
              key={`duplicate-${index}`}
              src={logo}
              alt={`Logo ${index + 1}`}
              className="h-16 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
            />
          ))}
        </div>
      </div>
      
      <style jsx global>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-scroll {
          animation: scroll 20s linear infinite;
        }
        
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  )
}