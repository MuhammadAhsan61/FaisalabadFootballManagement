import { Award, CalendarCheck, ChartNoAxesColumnIncreasing, UserRound } from 'lucide-react'
import DashboardLayout from '../components/DashboardLayout'
import DashboardOverview from '../components/DashboardOverview'

const PlayerDashboard = () => (
  <DashboardLayout role="player">
    <DashboardOverview
      title="Welcome back, Hamza"
      description="Your player hub for profile details, club updates and the next matchday."
      stats={[
        { label: 'Appearances', value: '18', detail: 'This season', icon: CalendarCheck },
        { label: 'Goals', value: '7', detail: 'Across all competitions', icon: Award, accent: 'bg-amber-100 text-amber-700' },
        { label: 'Training sessions', value: '3', detail: 'Scheduled this week', icon: ChartNoAxesColumnIncreasing, accent: 'bg-blue-100 text-blue-700' },
        { label: 'Profile status', value: 'Active', detail: 'Faisalabad United', icon: UserRound },
      ]}
      schedule={[
        { month: 'JUN', date: '18', title: 'Training · Team session', time: '5:30 PM · City Sports Ground', type: 'Training' },
        { month: 'JUN', date: '21', title: 'Faisalabad United vs Lahore Athletic', time: '6:00 PM · Home', type: 'Fixture' },
        { month: 'JUN', date: '24', title: 'Recovery and video review', time: '4:00 PM · Clubhouse', type: 'Team' },
      ]}
      activity={[
        { title: 'Your player profile is up to date.', time: 'Today · 9:15 AM' },
        { title: 'New match details added for June 21.', time: 'Yesterday · 3:40 PM' },
        { title: 'Training attendance recorded.', time: 'June 14 · 6:10 PM' },
      ]}
    />
  </DashboardLayout>
)

export default PlayerDashboard
