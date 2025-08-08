export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header Navigation */}
      <header className="container mx-auto px-6 py-6 flex justify-between items-center">
        <div className="flex items-center">
          <div className="w-3 h-3 bg-orange-500 rounded-full mr-3"></div>
          <div>
            <span className="font-bold text-gray-900 text-lg">Sobia Naveed</span>
            <span className="text-gray-600 text-sm ml-2">Developer</span>
          </div>
        </div>
        <nav className="hidden md:flex space-x-6 text-gray-700">
          <a href="/resume.pdf" className="hover:text-gray-900 transition-colors">Resume</a>
          <span className="text-gray-400">|</span>
          <a href="#projects" className="hover:text-gray-900 transition-colors">Projects</a>
          <span className="text-gray-400">|</span>
          <a href="mailto:sobia.naveed@rutgers.edu" className="hover:text-gray-900 transition-colors">Contact</a>
        </nav>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-12">
          {/* Left Side - Portrait */}
          <div className="lg:w-1/2 flex justify-center lg:justify-start">
            <div className="w-80 h-80 rounded-full overflow-hidden shadow-lg bg-gray-200 flex items-center justify-center">
              {/* Placeholder for your image - replace the div below with an img tag */}
              <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
                <span className="text-gray-600 text-lg">Your Photo Here</span>
              </div>
              {/* Uncomment and use this when you have your image:
              <img 
                src="/your-photo.jpg" 
                alt="Sobia Naveed" 
                className="w-full h-full object-cover"
              />
              */}
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="lg:w-1/2 space-y-8">
            <h1 className="text-6xl font-bold text-gray-900 leading-tight">
              Hello
            </h1>
            
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                A Bit About Me
              </h2>
              <p className="text-gray-700 leading-relaxed text-lg">
                I'm a 3rd year Computer Science student at Rutgers University, passionate about software development, 
                artificial intelligence, and creating innovative solutions that make a real impact. 
                My journey in tech started with curiosity and has evolved into a deep love for problem-solving and building.
              </p>
              <p className="text-gray-700 leading-relaxed text-lg mt-4">
                Currently, I'm exploring various areas of computer science including web development, 
                data structures & algorithms, and machine learning. I love collaborating on projects, 
                participating in hackathons, and contributing to the tech community.
              </p>
            </div>

            {/* Call-to-Action Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-24 h-24 rounded-full bg-orange-500 hover:bg-orange-600 transition-colors flex items-center justify-center text-white font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Resume
              </a>
              <a
                href="https://github.com/sobianaveed"
                target="_blank"
                rel="noopener noreferrer"
                className="w-24 h-24 rounded-full bg-red-500 hover:bg-red-600 transition-colors flex items-center justify-center text-white font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Projects
              </a>
              <a
                href="mailto:sobia.naveed@rutgers.edu"
                className="w-24 h-24 rounded-full bg-teal-500 hover:bg-teal-600 transition-colors flex items-center justify-center text-white font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center py-8 text-gray-600">
        <p>&copy; 2025 Sobia Naveed. Built with Next.js and deployed on Vercel.</p>
      </footer>
    </main>
  )
}
