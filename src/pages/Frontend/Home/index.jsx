import React from 'react'
import Hero from './Hero'
import ClubIntroduction from './ClubIntro'
import FeaturedTeams from '@/components/home/FeaturedTeams'
import FeaturedPlayers from '@/components/home/FeaturedPlayers'
import UpcomingMatches from '@/components/home/UpcomingMatches'
import LatestResults from '@/components/home/LatestResults'
import LatestNews from '@/components/home/LatestNews'
import GalleryPreview from '@/components/home/GalleryPreview'
import HomeCTA from '@/components/home/HomeCTA'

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