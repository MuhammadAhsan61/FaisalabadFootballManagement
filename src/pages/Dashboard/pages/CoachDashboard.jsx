import { ClipboardCheck, Dumbbell, Trophy, Users } from 'lucide-react'
import DashboardLayout from '../components/DashboardLayout'
import DashboardOverview from '../components/DashboardOverview'

const CoachDashboard = () => (
  <DashboardLayout role="coach">
    <DashboardOverview
      title="Good morning, Coach"
      description="Your coaching workspace for squad readiness, training plans and upcoming fixtures."
      stats={[
        { label: 'Squad players', value: '24', detail: '3 goalkeepers · 21 outfield', icon: Users },
        { label: 'Training this week', value: '4', detail: 'Next session tomorrow', icon: Dumbbell, accent: 'bg-blue-100 text-blue-700' },
        { label: 'Upcoming fixtures', value: '2', detail: 'Next 14 days', icon: Trophy, accent: 'bg-amber-100 text-amber-700' },
        { label: 'Availability replies', value: '21/24', detail: '3 players have not replied', icon: ClipboardCheck, accent: 'bg-violet-100 text-violet-700' },
      ]}
      scheduleTitle="Training and match schedule"
      schedule={[
        { month: 'JUN', date: '18', title: 'First team training · Tactical shape', time: '5:30 PM · Main pitch', type: 'Training' },
        { month: 'JUN', date: '20', title: 'Pre-match session', time: '5:00 PM · Main pitch', type: 'Training' },
        { month: 'JUN', date: '21', title: 'Faisalabad United vs Lahore Athletic', time: '6:00 PM · Home', type: 'Match' },
      ]}
      activityTitle="Squad updates"
      activity={[
        { title: '21 players confirmed for the next fixture.', time: 'Today · 10:20 AM' },
        { title: 'Training plan updated for Wednesday.', time: 'Yesterday · 4:05 PM' },
        { title: 'Player availability needs review for 3 squad members.', time: 'June 15 · 11:30 AM' },
      ]}
    />
  </DashboardLayout>
)

export default CoachDashboard
