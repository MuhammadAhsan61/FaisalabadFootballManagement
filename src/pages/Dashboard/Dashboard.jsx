import { Route, Routes } from 'react-router-dom'
import PageNotFound from '@/components/PageNotFound'
import DashboardHome from './pages/DashboardHome'
import PlayerDashboard from './pages/PlayerDashboard'
import CoachDashboard from './pages/CoachDashboard'
import AdminDashboard from './pages/AdminDashboard'
import OwnerDashboard from './pages/OwnerDashboard'

const Dashboard = () => (
  <Routes>
    <Route index element={<DashboardHome />} />
    <Route path="player" element={<PlayerDashboard />} />
    <Route path="coach" element={<CoachDashboard />} />
    <Route path="admin" element={<AdminDashboard />} />
    <Route path="owner" element={<OwnerDashboard />} />
    <Route path="*" element={<PageNotFound />} />
  </Routes>
)

export default Dashboard
