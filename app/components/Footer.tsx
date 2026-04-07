import { Github, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900/50 border-t border-gray-800 px-4 sm:px-6 py-8 sm:py-12 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto text-center">
        <div className="flex justify-center gap-4 sm:gap-6 mb-6">
          <a 
            href="https://github.com/Ajay-Achhane" 
            className="text-gray-400 hover:text-white transition-colors transform hover:scale-110"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github className="w-5 h-5 sm:w-6 sm:h-6" />
          </a>
          <a 
            href="https://in.linkedin.com/in/ajay-achhane-35941925a" 
            className="text-gray-400 hover:text-white transition-colors transform hover:scale-110"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Linkedin className="w-5 h-5 sm:w-6 sm:h-6" />
          </a>
          <a 
            href="mailto:ajayachhane1122@gmail.com" 
            className="text-gray-400 hover:text-white transition-colors transform hover:scale-110"
          >
            <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
          </a>
        </div>
        <p className="text-gray-400 text-xs sm:text-sm">
          Customized & developed by Ajay © 2026. All rights reserved
        </p>
      </div>
    </footer>
  )
}
