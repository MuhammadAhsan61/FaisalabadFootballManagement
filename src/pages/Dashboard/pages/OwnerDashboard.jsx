import { Activity, Globe2, Server, ShieldCheck } from 'lucide-react'
import DashboardLayout from '../components/DashboardLayout'
import DashboardOverview from '../components/DashboardOverview'

const OwnerDashboard = () => (
  <DashboardLayout role="owner">
    <DashboardOverview
      title="Platform overview"
      description="A high-level view of the football association platform and its administration."
      stats={[
        { label: 'Platform users', value: '1,542', detail: 'Across all account roles', icon: Globe2 },
        { label: 'Administrators', value: '8', detail: 'Association staff accounts', icon: ShieldCheck, accent: 'bg-violet-100 text-violet-700' },
        { label: 'Platform status', value: 'Healthy', detail: 'All core services operational', icon: Activity, accent: 'bg-blue-100 text-blue-700' },
        { label: 'Latest backup', value: 'Today', detail: 'Completed at 02:00 AM', icon: Server, accent: 'bg-amber-100 text-amber-700' },
      ]}
      scheduleTitle="Platform operations"
      schedule={[
        { month: 'JUN', date: '18', title: 'Review administrator access', time: 'Security checklist', type: 'Security' },
        { month: 'JUN', date: '20', title: 'Monthly platform health review', time: 'Operations dashboard', type: 'Review' },
        { month: 'JUN', date: '30', title: 'Association data archive', time: 'Scheduled maintenance', type: 'System' },
      ]}
      activityTitle="System activity"
      activity={[
        { title: 'Automated data backup completed successfully.', time: 'Today · 2:00 AM' },
        { title: 'Association administrator signed in.', time: 'Today · 9:32 AM' },
        { title: 'Platform health check passed.', time: 'Today · 9:00 AM' },
      ]}
    />
  </DashboardLayout>
)

export default OwnerDashboard
