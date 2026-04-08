import { Calendar, MapPin, Briefcase, Users, TrendingUp, Award } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function AboutPage() {
  const experiences = [
    {
      title: 'Backend Developer',
      company: 'Idealit Techno Pvt. Ltd.',
      period: 'Current',
      location: 'India',
      type: 'current',
      tech: ['Node.js', 'React.js', 'Express.js', 'MySQL', 'MongoDB', 'Redis', 'AWS'],
      achievements: [
        'Contributing to real-world products including social networking platforms',
        'Developing live sports applications with real-time features',
        'Designing and implementing microservices architectures',
        'Creating scalable RESTful APIs and responsive frontend interfaces',
        'Optimizing performance through database design and caching strategies'
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      <Header activePage="about" />

      {/* Main Content */}
      <main>
        <div className="px-4 sm:px-6 py-20 pt-32 min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            About Me
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-4xl mx-auto leading-relaxed px-2">
            A passionate Full Stack Developer with 1+ year of experience building scalable and high-performance applications using Node.js and React.js, specializing in microservices architectures and creating responsive, user-friendly interfaces.
          </p>
        </div>

        {/* Professional Summary */}
        <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4 sm:p-6 lg:p-8 backdrop-blur-sm mb-12 sm:mb-16">
          <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6 text-white">Professional Summary</h2>
          <div className="space-y-3 sm:space-y-4 text-gray-300 leading-relaxed text-sm sm:text-base">
            <p>
              I am a passionate Full Stack Developer with 1+ year of experience in building scalable and high-performance applications using Node.js and React.js. I specialize in designing microservices architectures, developing RESTful APIs, and creating responsive, user-friendly frontend interfaces.
            </p>
            <p>
              On the backend, I have strong expertise in Express.js, MySQL, MongoDB, and Redis, along with cloud-native development using AWS. On the frontend, I work with React.js to build dynamic, reusable, and responsive UI components, ensuring a smooth user experience.
            </p>
            <p>
              I have hands-on experience optimizing performance through database design, caching strategies, and efficient API development. Currently, I am working at Idealit Techno Pvt. Ltd., contributing to real-world products like social networking platforms and live sports applications.
            </p>
            <p>
              I enjoy collaborating with cross-functional teams and solving complex problems with clean, maintainable, and production-ready code. I am always eager to learn new technologies and continuously improve my full-stack development skills.
            </p>
          </div>
        </div>

        <div className="space-y-6 sm:space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="relative">
              {/* Timeline line */}
              {index < experiences.length - 1 && (
                <div className="absolute left-6 sm:left-8 top-20 sm:top-24 w-0.5 h-full bg-gray-800"></div>
              )}
              
              <div className="flex gap-4 sm:gap-8">
                {/* Timeline dot */}
            

                {/* Experience card */}
                <div className="flex-1 bg-gray-900/50 border border-gray-800 rounded-xl p-4 sm:p-6 lg:p-8 backdrop-blur-sm hover:border-gray-600 transition-all">
                  <div className="flex flex-col mb-4 sm:mb-6">
                    <div className="mb-3 sm:mb-4">
                   <div className='flex-1 flex flex-row justify-between'>
                       <h2 className="text-xl sm:text-2xl font-semibold mb-2">{exp.title}</h2>
                          <div className="flex-shrink-0">
                  <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center ${
                    exp.type === 'current' 
                      ? 'bg-gradient-to-r from-green-500 to-green-600 border-4 border-green-400/30' 
                      : 'bg-gray-800 border-4 border-gray-700'
                  }`}>
                    <Briefcase className={`w-5 h-5 sm:w-6 sm:h-6 ${exp.type === 'current' ? 'text-white' : 'text-gray-400'}`} />
                  </div>
                </div>
                   </div>
                      <p className="text-lg sm:text-xl text-gray-300 mb-2">{exp.company}</p>
                      <div className="flex flex-wrap gap-3 sm:gap-4 text-sm text-gray-400">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                          {exp.period}
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
                          {exp.location}
                        </div>
                      </div>
                    </div>
                    {exp.type === 'current' && (
                      <div className="px-3 py-1 bg-green-500/20 border border-green-500/30 rounded-full text-green-400 text-sm font-medium self-start">
                        Current Position
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4 sm:mb-6">
                    {exp.tech.map((tech) => (
                      <span key={tech} className="px-2 sm:px-3 py-1 bg-gray-800 border border-gray-700 rounded-full text-xs sm:text-sm text-gray-300">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="space-y-2 sm:space-y-3">
                    <h3 className="text-base sm:text-lg font-semibold text-gray-200 flex items-center gap-2">
                      <Award className="w-4 h-4 sm:w-5 sm:h-5" />
                      Key Achievements
                    </h3>
                    <ul className="space-y-2 sm:space-y-3 text-gray-300">
                      {exp.achievements.map((achievement, idx) => (
                        <li key={idx} className="flex items-start gap-2 sm:gap-3">
                          <span className="text-blue-400 mt-1 text-sm sm:text-lg">•</span>
                          <span className="text-sm sm:text-base">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 sm:mt-20 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4 sm:p-6 lg:p-8 backdrop-blur-sm text-center">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <Briefcase className="w-6 h-6 sm:w-8 sm:h-8 text-blue-400" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold mb-2">1+</h3>
            <p className="text-gray-400 text-sm sm:text-base">Years Experience</p>
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4 sm:p-6 lg:p-8 backdrop-blur-sm text-center">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <Users className="w-6 h-6 sm:w-8 sm:h-8 text-green-400" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold mb-2">10+</h3>
            <p className="text-gray-400 text-sm sm:text-base">Projects Delivered</p>
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4 sm:p-6 lg:p-8 backdrop-blur-sm text-center">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8 text-purple-400" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold mb-2">7+</h3>
            <p className="text-gray-400 text-sm sm:text-base">Technologies Mastered</p>
          </div>
        </div>
      </div>
      </div>
      </main>

      <Footer />
    </div>
  )
}
