import { ExternalLink, Github, Star, Clock, Users, Zap } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function ProjectsPage() {
  const projects = [
    {
      title: 'ECommerce Platform',
      description: 'Microservice-based eCommerce backend with independent cart, order, and product services, designed for scalability and performance.',
      tech: ['Next.js', 'Node.js', 'MongoDB', 'Redis', 'Docker'],
      github: '#',
      demo: '#',
      category: 'Full Stack',
      status: 'Production',
      features: [
        'Microservices architecture',
        'Real-time inventory management',
        'Payment gateway integration',
        'Admin dashboard',
        'Order tracking system'
      ]
    },
    {
      title: 'Job Portal',
      description: 'Full-stack job portal with resume builder, live preview, customizable templates, and centralized state management.',
      tech: ['React', 'TypeScript', 'Express', 'PostgreSQL', 'Tailwind'],
      github: '#',
      demo: '#',
      category: 'Web Application',
      status: 'Live',
      features: [
        'Resume builder with templates',
        'Real-time collaboration',
        'Advanced job filtering',
        'Company profiles',
        'Application tracking'
      ]
    },
    {
      title: 'Price Comparison Tool',
      description: 'Full-stack price comparison platform with authentication, admin panel, advanced filters, and AI-powered smart search.',
      tech: ['Next.js', 'Prisma', 'PostgreSQL', 'OpenAI', 'Vercel'],
      github: '#',
      demo: '#',
      category: 'AI Powered',
      status: 'Beta',
      features: [
        'AI-powered search',
        'Real-time price tracking',
        'Price history analytics',
        'User preferences',
        'Mobile responsive design'
      ]
    },
    {
      title: 'Backend Starter Kit',
      description: 'Production-ready backend starter kit with clean modular architecture, built-in logging, validation, and CLI tools.',
      tech: ['Node.js', 'Express', 'TypeScript', 'Jest', 'Docker'],
      github: '#',
      demo: '#',
      category: 'Open Source',
      status: 'Active',
      features: [
        'Modular architecture',
        'Authentication system',
        'API documentation',
        'Database migrations',
        'CI/CD pipeline'
      ]
    },
    {
      title: 'Social Media Dashboard',
      description: 'Analytics dashboard for social media management with real-time data visualization and scheduling features.',
      tech: ['React', 'D3.js', 'Node.js', 'MongoDB', 'Socket.io'],
      github: '#',
      demo: '#',
      category: 'Analytics',
      status: 'Development',
      features: [
        'Real-time analytics',
        'Content scheduling',
        'Multi-platform support',
        'Custom reports',
        'Team collaboration'
      ]
    },
    {
      title: 'Task Management System',
      description: 'Collaborative task management platform with Kanban boards, time tracking, and team productivity analytics.',
      tech: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Tailwind'],
      github: '#',
      demo: '#',
      category: 'Productivity',
      status: 'Live',
      features: [
        'Kanban boards',
        'Time tracking',
        'Team analytics',
        'File attachments',
        'Mobile app support'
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
      case 'Full Stack':
        return 'bg-purple-500/20 text-purple-400'
      case 'AI Powered':
        return 'bg-pink-500/20 text-pink-400'
      case 'Open Source':
        return 'bg-orange-500/20 text-orange-400'
      default:
        return 'bg-blue-500/20 text-blue-400'
    }
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Header activePage="projects" />

      {/* Main Content */}
      <main>
        <div className="px-6 py-20 pt-32 min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Projects
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A showcase of my diverse portfolio spanning full-stack applications, AI-powered tools, and open-source contributions.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 backdrop-blur-sm text-center">
            <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <Star className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="text-2xl font-bold mb-1">6+</h3>
            <p className="text-gray-400 text-sm">Projects Completed</p>
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 backdrop-blur-sm text-center">
            <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <Users className="w-6 h-6 text-green-400" />
            </div>
            <h3 className="text-2xl font-bold mb-1">1000+</h3>
            <p className="text-gray-400 text-sm">Active Users</p>
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 backdrop-blur-sm text-center">
            <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <Clock className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-2xl font-bold mb-1">5000+</h3>
            <p className="text-gray-400 text-sm">Development Hours</p>
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 backdrop-blur-sm text-center">
            <div className="w-12 h-12 bg-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <Zap className="w-6 h-6 text-orange-400" />
            </div>
            <h3 className="text-2xl font-bold mb-1">15+</h3>
            <p className="text-gray-400 text-sm">Technologies Used</p>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-gray-900/50 border border-gray-800 rounded-xl p-8 backdrop-blur-sm hover:border-gray-600 transition-all group">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h2 className="text-2xl font-semibold mb-2 group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h2>
                  <p className="text-gray-400 leading-relaxed">{project.description}</p>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getCategoryColor(project.category)}`}>
                  {project.category}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(project.status)}`}>
                  {project.status}
                </span>
              </div>
              
              {/* Features */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-300 mb-3">Key Features:</h3>
                <ul className="text-sm text-gray-400 space-y-2">
                  {project.features.slice(0, 3).map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-blue-400 mt-0.5">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                  {project.features.length > 3 && (
                    <li className="text-gray-500 italic">
                      +{project.features.length - 3} more features
                    </li>
                  )}
                </ul>
              </div>
              
              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech) => (
                  <span key={tech} className="px-3 py-1 bg-gray-800 border border-gray-700 rounded-full text-xs text-gray-300">
                    {tech}
                  </span>
                ))}
              </div>
              
              {/* Links */}
              <div className="flex gap-4 pt-4 border-t border-gray-800">
                <a 
                  href={project.github} 
                  className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm font-medium"
                >
                  <Github className="w-4 h-4" />
                  View Code
                </a>
                <a 
                  href={project.demo} 
                  className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm font-medium"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </a>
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
