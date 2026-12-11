import { Link } from 'react-router-dom'
import { 
  Target, 
  Eye, 
  Heart, 
  Users, 
  Shield, 
  Zap,
  ArrowRight
} from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const values = [
  {
    icon: Shield,
    title: 'Safety First',
    description: 'Passenger and driver safety comes first when we decide what to build.',
  },
  {
    icon: Users,
    title: 'Built With Riders',
    description: 'We want riders, drivers and SACCOs to shape it.',
  },
  {
    icon: Zap,
    title: 'Innovation',
    description: 'Use technology only where it fixes a real problem on the road.',
  },
  {
    icon: Heart,
    title: 'Accessibility',
    description: 'It has to work on an ordinary phone and stay affordable.',
  },
]

const roadmap = [
  { stage: 'Now', title: 'Web demo', description: 'Browse sample routes, walk through a booking and see a sample trip' },
  { stage: 'Next', title: 'Real routes and bookings', description: 'Checked route and fare data, accounts and real seat booking' },
  { stage: 'Later', title: 'Payments and live tracking', description: 'Mobile payments and vehicle positions, once operators are on board' },
]

export default function About() {
  const { isDark } = useTheme()

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 hero-gradient overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-72 h-72 bg-accent rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              The matatu trip,
              <br />
              <span className="text-accent">in one place</span>
            </h1>
            <p className="text-xl text-white/80 mb-8">
              Ma3 is a product in development for finding a route, booking a seat and 
              following your matatu. This site is an early demo.
            </p>
            <div className="flex items-center gap-4">
              <Link
                to="/book"
                className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-primary-dark font-semibold px-6 py-3 rounded-full transition-all"
              >
                Try It Now
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className={`py-20 ${isDark ? 'bg-surface-dark' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className={`p-8 rounded-2xl ${isDark ? 'bg-white/5 border border-white/10' : 'bg-gray-50'}`}>
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-primary" />
              </div>
              <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
              <p className={isDark ? 'text-muted-dark' : 'text-muted'}>
                Make a matatu ride easier to plan and safer to take, while keeping what makes 
                matatus matatus and working with the SACCO system, not around it.
              </p>
            </div>
            
            <div className={`p-8 rounded-2xl ${isDark ? 'bg-white/5 border border-white/10' : 'bg-gray-50'}`}>
              <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-accent" />
              </div>
              <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
              <p className={isDark ? 'text-muted-dark' : 'text-muted'}>
                You know when your matatu is coming, what it costs and that you have a seat, 
                before you leave the house.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Problem We're Solving */}
      <section className={`py-20 ${isDark ? 'bg-white/5' : 'bg-gray-50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">The Problem We're Solving</h2>
            <p className={`text-lg max-w-2xl mx-auto ${isDark ? 'text-muted-dark' : 'text-muted'}`}>
              Familiar frustrations for anyone who travels by matatu.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Unpredictable Wait Times', desc: 'No visibility into when the next matatu will arrive' },
              { title: 'Safety Concerns', desc: 'Little way to know who is driving or to raise a concern' },
              { title: 'Cash Handling Issues', desc: 'Disputes over change, risk of theft, payment friction' },
              { title: 'Route Uncertainty', desc: 'First-time users struggle to identify correct routes' },
              { title: 'No Accountability', desc: 'Limited recourse for passenger complaints' },
              { title: 'Revenue Leakage', desc: 'Cash collection is hard for operators to reconcile' },
            ].map((problem, index) => (
              <div
                key={index}
                className={`p-6 rounded-xl ${isDark ? 'bg-surface-dark border border-white/10' : 'bg-white border border-gray-200'}`}
              >
                <h3 className="font-semibold mb-2">{problem.title}</h3>
                <p className={`text-sm ${isDark ? 'text-muted-dark' : 'text-muted'}`}>{problem.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className={`py-20 ${isDark ? 'bg-surface-dark' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Values</h2>
            <p className={`text-lg max-w-2xl mx-auto ${isDark ? 'text-muted-dark' : 'text-muted'}`}>
              The principles that guide everything we do at Ma3.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                <p className={isDark ? 'text-muted-dark' : 'text-muted'}>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className={`py-20 ${isDark ? 'bg-white/5' : 'bg-gray-50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Where it stands</h2>
            <p className={`text-lg max-w-2xl mx-auto ${isDark ? 'text-muted-dark' : 'text-muted'}`}>
              What exists today and what comes after.
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary" />
            
            <div className="space-y-12">
              {roadmap.map((milestone, index) => (
                <div
                  key={milestone.stage}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <div className={`p-6 rounded-xl inline-block ${
                      isDark ? 'bg-surface-dark border border-white/10' : 'bg-white shadow-lg'
                    }`}>
                      <div className="text-accent font-bold text-lg mb-1">{milestone.stage}</div>
                      <h3 className="font-semibold text-xl mb-2">{milestone.title}</h3>
                      <p className={isDark ? 'text-muted-dark' : 'text-muted'}>{milestone.description}</p>
                    </div>
                  </div>
                  
                  {/* Center Dot */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-accent rounded-full border-4 border-white dark:border-surface-dark" />
                  
                  <div className="flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 hero-gradient">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ride matatus? Run one?
          </h2>
          <p className="text-lg text-white/80 mb-8">
            Try the demo and see what the finished trip should feel like.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/book"
              className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-primary-dark font-semibold px-8 py-4 rounded-full transition-all"
            >
              Try the demo
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
