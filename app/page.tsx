'use client'

import { Github, Linkedin, Mail, ArrowRight, Download } from 'lucide-react'
import Link from 'next/link'
import Header from './components/Header'
import Footer from './components/Footer'
import { useState, useEffect } from 'react'

export default function Home() {
  const [contributions, setContributions] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchContributions = async () => {
      try {
        // Using GitHub's GraphQL API or a simpler approach with GitHub's contribution API
        const response = await fetch('https://api.github.com/users/Ajay-Achhane/events')
        const events = await response.json()
        
        // Process events to create contribution data
        const contributionData = processGitHubEvents(events)
        setContributions(contributionData)
      } catch (error) {
        console.error('Error fetching GitHub data:', error)
        // Fallback: generate sample data
        setContributions(generateSampleData())
      } finally {
        setLoading(false)
      }
    }

    fetchContributions()
  }, [])

  const processGitHubEvents = (events: any[]) => {
    // Process GitHub events to create contribution data for the last year
    const contributionMap = new Map()
    const today = new Date()
    const oneYearAgo = new Date(today.getFullYear() - 1, today.getMonth(), today.getDate())
    
    // Initialize all days with 0 contributions
    for (let d = new Date(oneYearAgo); d <= today; d.setDate(d.getDate() + 1)) {
      const dateStr = d.toISOString().split('T')[0]
      contributionMap.set(dateStr, 0)
    }
    
    // Count contributions from events
    events.forEach(event => {
      if (event.type === 'PushEvent' || event.type === 'PullRequestEvent' || event.type === 'IssuesEvent') {
        const dateStr = new Date(event.created_at).toISOString().split('T')[0]
        if (contributionMap.has(dateStr)) {
          contributionMap.set(dateStr, contributionMap.get(dateStr) + 1)
        }
      }
    })
    
    return Array.from(contributionMap.entries()).map(([date, count]) => ({ date, count }))
  }

  const generateSampleData = () => {
    // Generate sample contribution data for demonstration
    const data = []
    const today = new Date()
    for (let i = 365; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      const count = Math.floor(Math.random() * 10)
      data.push({
        date: date.toISOString().split('T')[0],
        count
      })
    }
    return data
  }

  const getContributionColor = (count: number) => {
    if (count === 0) return 'bg-gray-800'
    if (count <= 2) return 'bg-green-900'
    if (count <= 4) return 'bg-green-700'
    if (count <= 6) return 'bg-green-500'
    return 'bg-green-300'
  }

  const getWeeks = () => {
    const weeks = []
    for (let i = 0; i < contributions.length; i += 7) {
      weeks.push(contributions.slice(i, i + 7))
    }
    return weeks
  }
  return (
    <div className="min-h-screen bg-black text-white">
      <Header activePage="home" />

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 pt-20">
        <div className="max-w-5xl w-full">
          <div className="text-center mb-12 sm:mb-16">
            {/* Logo */}
            <div className="mb-6 sm:mb-8">
              <img 
                src="/assets/logo.jpeg" 
                alt="Ajay Logo" 
                className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 lg:w-50 lg:h-50 rounded-full mx-auto object-cover border-4 border-gray-800 shadow-2xl shadow-white/10"
              />
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Hi, I'm Ajay
            </h1>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-gray-400 mb-6 sm:mb-8 font-light">
              Full Stack Developer
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-400 mb-8 sm:mb-12 max-w-3xl mx-auto leading-relaxed px-2">
              I build production-ready web systems with a strong focus on full-stack development, 
              modern technologies, and clean interfaces that scale.
            </p>
            <div className="flex flex-wrap gap-2 sm:gap-3 justify-center mb-8 sm:mb-12">
              {['Node.js', 'MongoDB','My SQL', 'TypeScript', 'Javascript', 'React','AWS', 'Docker','Next.js'].map((tech) => (
                <span key={tech} className="px-3 sm:px-4 py-1.5 sm:py-2 bg-gray-900 border border-gray-800 rounded-full text-xs sm:text-sm font-medium text-gray-300 hover:border-gray-600 transition-colors">
                  {tech}
                </span>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center">
              <a 
                href="/AJAY_ACHHANE_CV.pdf" 
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 sm:px-8 py-3 sm:py-4 bg-white text-black rounded-lg hover:bg-gray-200 transition-all transform hover:scale-105 flex items-center justify-center gap-2 font-medium text-sm sm:text-base"
              >
                <Download className="w-4 h-4 sm:w-5 sm:h-5" />
                Resume / CV
              </a>
              <a
  href="mailto:ajayachhane1122@gmail.com?subject=Contact%20from%20Portfolio&body=Hello%20Ajay,%0A%0AI%20would%20like%20to%20connect%20with%20you."
  className="px-6 sm:px-8 py-3 sm:py-4 border border-gray-600 rounded-lg hover:bg-gray-900 transition-all transform hover:scale-105 flex items-center justify-center gap-2 font-medium text-sm sm:text-base"
>
  Get in touch
  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
</a>
            </div>
          </div>

          {/* GitHub Activity */}
          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4 sm:p-6 lg:p-8 backdrop-blur-sm">
            <h3 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4 flex items-center gap-3 text-white">
              <Github className="w-5 h-5 sm:w-6 sm:h-6" />
              GitHub Activity
            </h3>
            <p className="text-gray-400 mb-4 sm:mb-6 text-sm sm:text-base">ajay-achhane's coding journey over the past year</p>
            
            {loading ? (
              <div className="mt-4 sm:mt-6 h-32 sm:h-40 bg-black/50 rounded-lg border border-gray-700 flex items-center justify-center text-gray-400">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-6 w-6 sm:h-8 sm:w-8 border-b-2 border-gray-400 mx-auto mb-2 sm:mb-3"></div>
                  <p className="text-xs sm:text-sm">Loading GitHub activity...</p>
                </div>
              </div>
            ) : (
              <div className="mt-4 sm:mt-6">
                <div className="overflow-x-auto -mx-2 sm:mx-0">
                  <div className="inline-block min-w-full px-2 sm:px-0">
                    <div className="flex gap-0.5 sm:gap-1 justify-center">
                      {getWeeks().slice(-52).map((week, weekIndex) => (
                        <div key={weekIndex} className="flex flex-col gap-0.5 sm:gap-1">
                          {week.map((day: any, dayIndex: number) => (
                            <div
                              key={dayIndex}
                              className={`w-2 h-2 sm:w-3 sm:h-3 rounded-sm ${getContributionColor(day.count)} hover:ring-1 sm:hover:ring-2 hover:ring-gray-600 transition-all cursor-pointer`}
                              title={`${day.date}: ${day.count} contributions`}
                            />
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="mt-3 sm:mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-0 text-xs text-gray-400">
                  <div className="flex items-center gap-2">
                    <span className="text-xs">Less</span>
                    <div className="flex gap-0.5 sm:gap-1">
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-gray-800 rounded-sm"></div>
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-900 rounded-sm"></div>
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-700 rounded-sm"></div>
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-sm"></div>
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-300 rounded-sm"></div>
                    </div>
                    <span className="text-xs">More</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Github className="w-3 h-3 sm:w-4 sm:h-4" />
                    <a 
                      href="https://github.com/Ajay-Achhane" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      View on GitHub
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
