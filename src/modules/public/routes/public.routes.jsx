
import { Outlet } from 'react-router-dom';

import Navbar from '../components/navbar.jsx'
import SubHeading from '../components/subHeading.jsx';
import LandingPage from '../pages/landing.jsx';
import ContactPage from '../pages/contactUS.jsx';


const PublicLayout = () => {
    return (
        <>
            <SubHeading />
            <Navbar />
            <Outlet />
        </>
    )
}



const publicRoutes = {
    element: <PublicLayout />,
    children: [
        {
            path: '/',
            element: <LandingPage />
        },
        {
            path: "/contact",
            element: <ContactPage />
        },

    ],

}

export default publicRoutes;