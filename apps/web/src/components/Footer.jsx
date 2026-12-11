import { Link } from 'react-router-dom'
import { Bus } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const footerLinks = [
  { name: 'Book a demo ride', path: '/book' },
  { name: 'Routes', path: '/routes' },
  { name: 'Sample trip', path: '/tracking' },
  { name: 'Safety', path: '/safety' },
  { name: 'About', path: '/about' },
]

export default function Footer() {
  const { isDark } = useTheme()
  const muted = isDark ? 'text-muted-dark' : 'text-muted'

  return (
    <footer className={`transition-colors duration-300 ${
      isDark ? 'bg-surface-dark border-t border-white/10' : 'bg-gray-50 border-t border-gray-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-8 mb-10">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <span className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <Bus className="w-6 h-6 text-white" />
              </span>
              <span className="font-bold text-xl leading-tight">
                <span className="text-primary">Ma</span>
                <span className="text-accent">3</span>
              </span>
            </Link>
            <p className={`max-w-sm ${muted}`}>
              A matatu app in development: routes, seat booking and trip tracking in one place.
              This site is a demo with sample data.
            </p>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-3 md:justify-end md:items-start">
            {footerLinks.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className={`${muted} hover:text-primary transition-colors`}>
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <p className={`text-sm pt-6 border-t ${muted} ${isDark ? 'border-white/10' : 'border-gray-200'}`}>
          © {new Date().getFullYear()} Ma3
        </p>
      </div>
    </footer>
  )
}
