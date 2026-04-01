import { Server, Globe, Cpu, Zap, Database, Code } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function SkillsPage() {
  const skills = {
    backend: {
      icon: Server,
      title: 'Backend & Databases',
      items: [
        { name: 'Node.js', level: 90 },
        { name: 'Express', level: 85 },
        { name: 'Socket.io', level: 75 },
        { name: 'PostgreSQL', level: 85 },
        { name: 'MySQL', level: 80 },
        { name: 'MongoDB', level: 85 },
        { name: 'Redis', level: 70 }
      ]
    },
    frontend: {
      icon: Globe,
      title: 'Frontend',
      items: [
        { name: 'HTML5', level: 95 },
        { name: 'CSS3', level: 90 },
        { name: 'JavaScript', level: 90 },
        { name: 'TypeScript', level: 85 },
        { name: 'React', level: 90 },
        { name: 'Next.js', level: 85 },
        { name: 'Tailwind CSS', level: 88 },
        { name: 'Framer Motion', level: 75 }
      ]
    },
    devops: {
      icon: Cpu,
      title: 'DevOps & Tools',
      items: [
        { name: 'AWS', level: 75 },
        { name: 'Vercel', level: 85 },
        { name: 'Render', level: 80 },
        { name: 'Docker', level: 70 },
        { name: 'GitHub', level: 90 },
        { name: 'GitLab', level: 80 },
        { name: 'Postman', level: 85 },
        { name: 'Figma', level: 75 }
      ]
    }
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Header activePage="skills" />

      {/* Main Content */}
      <main>
        <div className="px-6 py-20 pt-32 min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Skills
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A comprehensive overview of my technical expertise and proficiency levels across different domains.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {Object.entries(skills).map(([key, category]) => {
            const Icon = category.icon
            return (
              <div key={key} className="bg-gray-900/50 border border-gray-800 rounded-xl p-8 backdrop-blur-sm hover:border-gray-600 transition-all">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-3 bg-gray-800 rounded-lg">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-semibold">{category.title}</h2>
                </div>
                
                <div className="space-y-6">
                  {category.items.map((skill) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-200 font-medium">{skill.name}</span>
                        <span className="text-gray-400 text-sm">{skill.level}%</span>
                      </div>
                      <div className="w-full h-3 bg-gray-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-gray-600 to-white rounded-full transition-all duration-1000 ease-out"
                          style={{width: `${skill.level}%`}}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-8">
          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-8 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-gray-800 rounded-lg">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-semibold">Core Competencies</h3>
            </div>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-green-400 mt-1">•</span>
                Full-stack web application development
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 mt-1">•</span>
                RESTful API design and implementation
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 mt-1">•</span>
                Database design and optimization
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 mt-1">•</span>
                Cloud deployment and DevOps practices
              </li>
            </ul>
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-8 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-gray-800 rounded-lg">
                <Database className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-semibold">Additional Expertise</h3>
            </div>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">•</span>
                Microservices architecture
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">•</span>
                Real-time applications with WebSockets
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">•</span>
                Authentication and authorization systems
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">•</span>
                Performance optimization and monitoring
              </li>
            </ul>
          </div>
        </div>
      </div>
      </div>
      </main>

      <Footer />
    </div>
  )
}
