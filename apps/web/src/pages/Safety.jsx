import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  Shield, 
  Phone, 
  
  Users, 
  AlertTriangle,
  Eye,
  Share2,
  CheckCircle
} from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const safetyFeatures = [
  {
    icon: AlertTriangle,
    title: 'SOS Button',
    description: 'Planned: alert your chosen contacts with your location. It does not work yet.',
    color: 'text-red-500',
    bgColor: 'bg-red-500/10',
  },
  {
    icon: Share2,
    title: 'Trip Sharing',
    description: 'Planned: send family or friends a link to follow your trip.',
    color: 'text-primary',
    bgColor: 'bg-primary/10',
  },
  {
    icon: Eye,
    title: 'Live Tracking',
    description: 'Planned: see your vehicle move on the map. Today the tracking page shows a sample trip.',
    color: 'text-accent',
    bgColor: 'bg-accent/10',
  },
  {
    icon: Users,
    title: 'Driver and Vehicle Details',
    description: 'Planned: see who is driving and the vehicle registration before you board.',
    color: 'text-green-500',
    bgColor: 'bg-green-500/10',
  },
]

const emergencyContacts = [
  { name: 'Emergency', number: '999', description: 'Police, fire and ambulance' },
  { name: 'Emergency', number: '112', description: 'Also reaches emergency services' },
]

const safetyTips = [
  'Note the vehicle registration before you board',
  'Tell someone you trust where you are going before boarding',
  'Sit near the door when possible for easy exit',
  'Keep your valuables secure and out of sight',
  'Trust your instincts - if something feels wrong, don\'t board',
  'Report serious concerns to the police and the SACCO',
]

export default function Safety() {
  const { isDark } = useTheme()

  return (
    <div className={`min-h-screen ${isDark ? 'bg-surface-dark' : 'bg-gray-50'}`}>
      {/* Hero */}
      <section className="hero-gradient py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6">
            <Shield className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Staying safe on the road
          </h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Ma3 is still in development, so it cannot protect a trip yet. Here is what we plan, 
            who to call today, and habits that help.
          </p>
        </div>
      </section>

      {/* Safety Features */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-center mb-12">Safety Features</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {safetyFeatures.map((feature, index) => (
              <div
                key={index}
                className={`p-6 rounded-2xl transition-all hover:shadow-lg ${
                  isDark ? 'bg-white/5 border border-white/10' : 'bg-white border border-gray-200'
                }`}
              >
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl ${feature.bgColor} mb-4`}>
                  <feature.icon className={`w-7 h-7 ${feature.color}`} />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className={isDark ? 'text-muted-dark' : 'text-muted'}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Contacts */}
      <section className={`py-16 ${isDark ? 'bg-white/5' : 'bg-gray-100'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold mb-4">Emergency Contacts</h2>
            <p className={isDark ? 'text-muted-dark' : 'text-muted'}>
              Save these numbers for quick access in case of emergency
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {emergencyContacts.map((contact, index) => (
              <div
                key={index}
                className={`p-6 rounded-xl text-center ${
                  isDark ? 'bg-surface-dark border border-white/10' : 'bg-white border border-gray-200'
                }`}
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-red-500/10 rounded-full mb-4">
                  <Phone className="w-6 h-6 text-red-500" />
                </div>
                <h3 className="font-semibold mb-1">{contact.name}</h3>
                <p className="text-xl font-bold text-primary mb-2">{contact.number}</p>
                <p className={`text-sm ${isDark ? 'text-muted-dark' : 'text-muted'}`}>
                  {contact.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Tips */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-center mb-12">Safety Tips for Passengers</h2>
          
          <div className="space-y-4">
            {safetyTips.map((tip, index) => (
              <div
                key={index}
                className={`flex items-start gap-4 p-4 rounded-xl ${
                  isDark ? 'bg-white/5' : 'bg-white border border-gray-200'
                }`}
              >
                <div className="flex-shrink-0 w-8 h-8 bg-green-500/10 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                </div>
                <p className={isDark ? 'text-text-dark' : 'text-text'}>{tip}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}
