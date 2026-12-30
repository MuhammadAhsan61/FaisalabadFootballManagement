import { Shield } from 'lucide-react'

const crestColors = {
  green: 'text-green-600',
  navy: 'text-[#0B1220]',
  blue: 'text-blue-700',
  red: 'text-rose-700',
  amber: 'text-amber-600',
  violet: 'text-violet-700',
}

const ClubMark = ({ abbreviation, name, color = 'green', className = 'h-12 w-12' }) => (
  <span
    role="img"
    aria-label={`${name} crest`}
    className={`relative inline-flex shrink-0 items-center justify-center ${className}`}
  >
    <Shield
      aria-hidden="true"
      className={`absolute inset-0 h-full w-full fill-current ${crestColors[color] || crestColors.green}`}
      strokeWidth={1.5}
    />
    <span className="relative z-10 text-[0.6rem] font-black tracking-tight text-white">
      {abbreviation}
    </span>
  </span>
)

export default ClubMark
