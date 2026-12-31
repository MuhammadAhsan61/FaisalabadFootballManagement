import React from 'react'
import Hero from './Hero'
import ClubIntroduction from './ClubIntro'
import FeaturedTeams from './FeaturedTeams'
import FeaturedPlayers from './FeaturedPlayers'
import UpcomingMatches from './UpcomingMatches'
import LatestResults from './LatestResults'
import LatestNews from './LatestNews'
import GalleryPreview from './GalleryPreview'
import HomeCTA from './HomeCTA'

const Home = () => {
    return (
        <div className='flex-1'>
            <Hero />
            <ClubIntroduction/>
            <FeaturedTeams />
            <FeaturedPlayers />
            <UpcomingMatches />
            <LatestResults />
            <LatestNews />
            <GalleryPreview />
            <HomeCTA />
        </div>
    )
}

export default Home