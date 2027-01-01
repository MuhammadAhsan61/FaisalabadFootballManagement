import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Frontend from './Frontend/Frontend'
import Auth from './Auth/Auth'
import Dashboard from './Dashboard/Dashboard'
import PageNotFound from '@/components/PageNotFound'

const Index = () => {
  return (
    <Routes>
      <Route path="/*" element={<Frontend />} />
      <Route path="/auth/*" element={<Auth />} />
      <Route path="/dashboard/*" element={<Dashboard />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  )
}

export default Index