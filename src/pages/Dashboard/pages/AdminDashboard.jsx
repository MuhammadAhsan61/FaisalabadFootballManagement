import { CalendarDays, ShieldCheck, Trophy, Users } from 'lucide-react'
import DashboardLayout from '../components/DashboardLayout'
import DashboardOverview from '../components/DashboardOverview'

const AdminDashboard = () => (
  <DashboardLayout role="admin">
    <DashboardOverview
      title="Association overview"
      description="Monitor club registrations, player records and competitions across the association."
      stats={[
        { label: 'Registered clubs', value: '48', detail: 'Across Punjab', icon: ShieldCheck, accent: 'bg-violet-100 text-violet-700' },
        { label: 'Active players', value: '1,286', detail: 'Profiles in the directory', icon: Users },
        { label: 'Competitions', value: '6', detail: '2 currently in progress', icon: Trophy, accent: 'bg-amber-100 text-amber-700' },
        { label: 'Pending reviews', value: '12', detail: 'Club and player submissions', icon: CalendarDays, accent: 'bg-blue-100 text-blue-700' },
      ]}
      scheduleTitle="Association calendar"
      schedule={[
        { month: 'JUN', date: '19', title: 'Club registration review', time: '10:00 AM · Admin office', type: 'Review' },
        { month: 'JUN', date: '22', title: 'Provincial Cup · Matchday 5', time: '4:00 PM · Multiple venues', type: 'Competition' },
        { month: 'JUN', date: '26', title: 'Monthly club representatives meeting', time: '11:00 AM · Association office', type: 'Meeting' },
      ]}
      activityTitle="Items to review"
      activity={[
        { title: '5 new club applications are awaiting review.', time: 'Updated 20 minutes ago' },
        { title: '4 player profiles need document verification.', time: 'Updated 1 hour ago' },
        { title: '3 match reports are ready for approval.', time: 'Updated today' },
      ]}
    />
  </DashboardLayout>
)

export default AdminDashboard
