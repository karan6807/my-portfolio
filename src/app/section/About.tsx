

"use client"

export default function About() {

  return (
    <section id="about" className="min-h-screen flex items-center justify-center bg-white">
      <div className="max-w-6xl mx-auto px-6 py-20">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 id="heading" className="text-3xl md:text-5xl lg:text-6xl font-normal md:font-thin text-black mb-4 tracking-wide">
            About Me
          </h2>
          <div id="line" className="w-24 h-px bg-black mx-auto"></div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div id="left-content" className="space-y-8">
            <div>
              <h3 className="text-xl md:text-2xl font-medium md:font-thin text-black mb-6 tracking-wide">
                Passionate Web Developer
              </h3>
              <p className="text-base md:text-lg text-gray-600 leading-relaxed mb-6">
                Fresh graduate with a <span className="font-medium text-black">Diploma in Computer Engineering</span> from <span className="font-medium text-black">
                KPGU University</span> (2025) with an outstanding <span className="font-medium text-black">
                CGPA of 9.3</span>.
              </p>
              <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                I specialize in creating modern, responsive web applications that deliver exceptional user experiences and solve real-world problems through clean, efficient code.
              </p>
            </div>

            {/* Skills Grid */}
            <div>
              <h4 className="text-lg md:text-xl font-medium md:font-thin text-black mb-6 tracking-wide">Tech Stack</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  'HTML5',
                  'CSS3',
                  'JavaScript',
                  'React.js',
                  'Next.js',
                  'MERN Stack',
                  'Supabase',
                  'Tailwind CSS',
                  'GSAP'
                ].map((skill, index) => (
                  <div
                    key={index}
                    className="border border-gray-400 px-4 py-3 text-center hover:border-black hover:bg-black transition-all duration-300 cursor-pointer group"
                  >
                    <span className="text-sm font-light tracking-wide text-black group-hover:text-white transition-colors duration-300">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-gray-200">
              <div className="text-center">
                <div className="text-3xl font-thin text-black mb-2">9.3</div>
                <div className="text-sm text-gray-500 tracking-wide">CGPA</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-thin text-black mb-2">2025</div>
                <div className="text-sm text-gray-500 tracking-wide">Graduate</div>
              </div>
            </div>
          </div>

          {/* Right Content - Photo/Visual */}
          <div id="right-content">
            <div className="aspect-square overflow-hidden border-2 border-gray-300 rounded-lg shadow-lg">
              <img
                src="/student.jpg"
                alt="Karan - Web Developer"
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
          </div>
        </div>

        {/* Bottom Quote/Mission */}
        <div className="text-center mt-20 pt-16 border-t border-gray-200"></div>
      </div>
    </section>
  )
}