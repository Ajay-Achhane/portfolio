import { ExternalLink, Github, Star, Clock, Users, Zap } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function ProjectsPage() {

  const projects = [
    {
      title: 'AVLOCA – Social Networking & Business Platform',
      description:
        'A social networking platform connecting users and businesses through short videos, reels, and live content with role-based access and engagement features.',
      tech: ['Node.js', 'Express', 'MySQL', 'Sequelize'],
      category: 'Backend Development',
      status: 'Production',
      image: '/assets/avloca.png',
      demo: 'https://apps.apple.com/in/app/avloca/id6758076954',

      features: [
        'Role-based access (Admin, Business, User)',
        'Reels & image posting system',
        'Follow / Following system',
        'Category management',
        'Likes, referrals & engagement tracking'
      ]
    },

    {
      title: 'IQONS – Football Social Platform',
      description:
        'A football-based social platform enabling users to interact via live match chats, post videos, and connect with football communities.',
      tech: ['Node.js', 'Express', 'MySQL'],
      github: '#',
      demo: 'https://apps.apple.com/in/app/iqons/id6745962114',
      category: 'Backend Development',
      status: 'Live',
      image: '/assets/iqons.png',

      features: [
        'User-generated video & post content',
        'Live match chat system',
        'Likes & comments system',
        'Follow / social connections',
        'Community-based feeds'
      ]
    },

    {
      title: 'KICKSCORE – Live Sports Score Platform',
      description:
        'Backend system supporting live football and basketball scores with analytics, player stats, and real-time updates.',
      tech: ['Node.js', 'Express', 'MySQL', 'Sports APIs'],
      github: '#',
      demo: 'https://kickscore.ng/',
      category: 'Sports Analytics',
      status: 'Production',
      image: '/assets/kickscoreApp.png',

      features: [
        'Live match score updates',
        'Player statistics integration',
        'Third-party sports API integration',
        'Match fixtures & analytics',
        'Real-time performance insights'
      ]
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Production':
      case 'Live':
        return 'bg-green-500/20 border-green-500/30 text-green-400'

      case 'Beta':
        return 'bg-yellow-500/20 border-yellow-500/30 text-yellow-400'

      case 'Development':
        return 'bg-blue-500/20 border-blue-500/30 text-blue-400'

      default:
        return 'bg-gray-500/20 border-gray-500/30 text-gray-400'
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Backend Development':
        return 'bg-purple-500/20 text-purple-400'

      case 'Sports Analytics':
        return 'bg-green-500/20 text-green-400'

      default:
        return 'bg-blue-500/20 text-blue-400'
    }
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Header activePage="projects" />

      <main>
        <div className="px-4 sm:px-6 py-20 pt-32 min-h-screen bg-black text-white">

          <div className="max-w-7xl mx-auto">

            {/* Heading */}
            <div className="text-center mb-12 sm:mb-16">

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                Projects
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-3xl mx-auto px-2">
                Real-world backend systems powering social platforms, sports analytics,
                and real-time engagement features.
              </p>

            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-12 sm:mb-16">

              <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-3 sm:p-4 lg:p-6 text-center">
                <Star className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 mx-auto mb-2 sm:mb-3 text-blue-400" />
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-1">3+</h3>
                <p className="text-gray-400 text-xs sm:text-sm">Production Projects</p>
              </div>

              <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-3 sm:p-4 lg:p-6 text-center">
                <Users className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 mx-auto mb-2 sm:mb-3 text-green-400" />
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-1">1000+</h3>
                <p className="text-gray-400 text-xs sm:text-sm">Active Users</p>
              </div>

              <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-3 sm:p-4 lg:p-6 text-center">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 mx-auto mb-2 sm:mb-3 text-purple-400" />
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-1">5000+</h3>
                <p className="text-gray-400 text-xs sm:text-sm">Development Hours</p>
              </div>

              <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-3 sm:p-4 lg:p-6 text-center">
                <Zap className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 mx-auto mb-2 sm:mb-3 text-orange-400" />
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-1">10+</h3>
                <p className="text-gray-400 text-xs sm:text-sm">Technologies Used</p>
              </div>

            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">

              {projects.map((project, index) => (

                <div
                  key={index}
                  className="bg-gray-900/50 border border-gray-800 rounded-xl overflow-hidden hover:border-gray-600 transition-all group"
                >

                  {/* Project Image */}
                  <div className="w-full h-40 sm:h-48 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <div className="p-4 sm:p-6 lg:p-8">

                    {/* Title */}
                    <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold mb-2 group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h2>

                    {/* Description */}
                    <p className="text-gray-400 leading-relaxed mb-3 sm:mb-4 text-sm sm:text-base">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4 sm:mb-6">

                      <span className={`px-2 sm:px-3 py-1 rounded-full text-xs font-medium border ${getCategoryColor(project.category)}`}>
                        {project.category}
                      </span>

                      <span className={`px-2 sm:px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(project.status)}`}>
                        {project.status}
                      </span>

                    </div>

                    {/* Features */}
                    <div className="mb-4 sm:mb-6">

                      <h3 className="text-xs sm:text-sm font-semibold text-gray-300 mb-2 sm:mb-3">
                        Key Features:
                      </h3>

                      <ul className="text-xs sm:text-sm text-gray-400 space-y-1 sm:space-y-2">

                        {project.features.slice(0, 3).map((feature, idx) => (

                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-blue-400 mt-0.5">•</span>
                            <span>{feature}</span>
                          </li>

                        ))}

                      </ul>

                    </div>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-6">

                      {project.tech.map((tech) => (

                        <span
                          key={tech}
                          className="px-2 sm:px-3 py-1 bg-gray-800 border border-gray-700 rounded-full text-xs text-gray-300"
                        >
                          {tech}
                        </span>

                      ))}

                    </div>

                    {/* Links */}
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-3 sm:pt-4 border-t border-gray-800">

                      {/* <a
                        href={project.github}
                        className="inline-flex items-center justify-center gap-2 text-gray-400 hover:text-white transition-colors text-xs sm:text-sm font-medium"
                      >
                        <Github className="w-3 h-3 sm:w-4 sm:h-4" />
                        View Code
                      </a> */}

                      <a
                        href={project.demo}
                        className="inline-flex items-center justify-center gap-2 text-gray-400 hover:text-white transition-colors text-xs sm:text-sm font-medium"
                      >
                        <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4" />
                        Live Demo
                      </a>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          </div>

        </div>
      </main>

      <Footer />
    </div>
  )
}


