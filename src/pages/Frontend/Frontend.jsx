import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Home'
import About from './About'
import PageNotFound from '@/components/PageNotFound'
import Header from '@/components/Header/Header'
import Footer from '@/components/Footer/Footer'

const Frontend = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
      <Footer />
    </>
  )
}

export default Frontend