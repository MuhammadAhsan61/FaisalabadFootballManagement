import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Home'
import News from './News'
import Clubs from './Clubs'
import Matches from './Matches'
import Gallery from './Gallery'
import About from './About'
import Contact from './Contact'
import PageNotFound from '@/components/PageNotFound'
import Header from '@/components/Header/Header'
import Footer from '@/components/Footer/Footer'
import ClubPlayers from '@/components/ClubPlayers'
import Players from './Players/Players'
import PlayerDetails from '@/components/PlayerDetails'

const Frontend = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route index element={<Home />} />
          <Route path="news" element={<News />} />
          <Route path="clubs" element={<Clubs />} />
          <Route path="clubs/:id" element={<ClubPlayers />} />
          <Route path="matches" element={<Matches />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="players" element={<Players />} />
          <Route path="players/:uid" element={<PlayerDetails />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default Frontend