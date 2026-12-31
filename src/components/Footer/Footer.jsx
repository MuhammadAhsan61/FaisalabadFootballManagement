import {   Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import logo from '@/assets/logo.png'

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Latest News', path: '/news' },
  { name: 'Contact', path: '/contact' },
]

const exploreLinks = [
  { name: 'Club Directory', path: '/clubs' },
  { name: 'Matches', path: '/matches' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Association News', path: '/news' },
]

const socialLinks = [
]

const Footer = () => (
  <footer className="mt-auto shrink-0 bg-[#0B1220] px-5 pb-6 pt-14 text-white sm:pt-16">
    <div className="mx-auto max-w-7xl">
      <div className="grid gap-10 border-b border-white/10 pb-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-3">
            <img src={logo} alt="" className="h-12 w-12 object-contain" />
            <div>
              <p className="text-base font-bold tracking-wide">
                PUNJAB <span className="text-green-400">FOOTBALL</span>
              </p>
              <p className="text-[10px] tracking-[0.25em] text-slate-400">CLUBS ASSOCIATION</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-6 text-slate-400">
            Connecting clubs, supporting players, and growing the game across Punjab.
          </p>
          <div className="mt-5 flex gap-2">
            {socialLinks.map(({ name, Icon }) => (
              <span
                key={name}
                role="img"
                aria-label={name}
                className="flex h-9 w-9 items-center justify-center border border-white/15 text-slate-300"
              >
                <Icon aria-hidden="true" size={17} />
              </span>
            ))}
          </div>
        </div>

        <nav aria-label="Quick links">
          <h2 className="text-sm font-bold uppercase tracking-wider">Quick Links</h2>
          <ul className="mt-5 space-y-3">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <Link to={link.path} className="text-sm text-slate-400 transition hover:text-green-400">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Explore">
          <h2 className="text-sm font-bold uppercase tracking-wider">Explore</h2>
          <ul className="mt-5 space-y-3">
            {exploreLinks.map((link) => (
              <li key={link.name}>
                <Link to={link.path} className="text-sm text-slate-400 transition hover:text-green-400">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider">Contact</h2>
          <ul className="mt-5 space-y-4 text-sm text-slate-400">
            <li className="flex items-start gap-3">
              <MapPin aria-hidden="true" className="mt-0.5 shrink-0 text-green-400" size={17} />
              <span>Faisalabad, Punjab, Pakistan</span>
            </li>
            <li className="flex items-start gap-3">
              <Phone aria-hidden="true" className="mt-0.5 shrink-0 text-green-400" size={17} />
              <span>Phone number coming soon</span>
            </li>
            <li className="flex items-start gap-3">
              <Mail aria-hidden="true" className="mt-0.5 shrink-0 text-green-400" size={17} />
              <span>Email address coming soon</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col gap-2 pt-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Punjab Football Clubs Association. All rights reserved.</p>
        <p>United by football. Driven by passion.</p>
      </div>
    </div>
  </footer>
)

export default Footer
