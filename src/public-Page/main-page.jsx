import React from "react";
import Home from "./sections/home";
import Finance from "./sections/finance";
import Features from "./sections/features";
import Pricing from "./sections/pricing";
import WhyUs from "./sections/whyUs";
import Feedback from "./sections/feedback";
import ContactUs from "./sections/contactUs";
import Footer from "../components/footer";

const MainPage = () => {
    return (
        <main className="w-full overflow-x-hidden ">
            <Home />
            <Finance />
            <Features />
            <WhyUs />
            <Pricing />
            <Feedback />
            <ContactUs />
            <Footer />
        </main>
    );
};

export default MainPage;