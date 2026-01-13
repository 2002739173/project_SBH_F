import React from 'react'
import Layout from '../../components/layout/ui'
import HeroSection from '../../components/home/hero-section/ui'
import ServiceSection from '../../components/home/service-section/ui'

function Home() {
    return (
        <Layout authorized={false} >
            <HeroSection />
            <ServiceSection />
        </Layout>
    )
}

export default Home