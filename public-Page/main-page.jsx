import React from 'react'
import Home from './sections/home';
import Finance from './sections/finance';
import Features from './sections/features'
import Pricing from './sections/pricing'
import WhyUs from './sections/whyUs.jsx';
import Feedback from './sections/feedback'
import ContactUs from './sections/contactUs'
import Footer from '../src/components/footer'
function mainPage() {
    return (
        <>
            <Home />
            <Finance />
            <Features />
            <WhyUs />
            <Pricing />
            <Feedback />
            <ContactUs />
            <Footer />
        </>


    )
}

export default mainPage