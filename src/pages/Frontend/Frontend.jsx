import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Home'
import News from './News'
import Teams from './Teams'
import Matches from './Matches'
import Gallery from './Gallery'
import About from './About'
import Contact from './Contact'
import PageNotFound from '@/components/PageNotFound'
import Header from '@/components/Header/Header'
import Footer from '@/components/Footer/Footer'

const Frontend = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route index element={<Home />} />
        <Route path="news" element={<News />} />
        <Route path="teams" element={<Teams />} />
        <Route path="matches" element={<Matches />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
      <Footer />
    </>
  )
}

export default Frontend