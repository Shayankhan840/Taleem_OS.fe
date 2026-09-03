// import {
//     createBrowserRouter,
//     RouterProvider,
//     Outlet
// } from "react-router-dom";
// // components import 

import { Outlet } from 'react-router-dom';

import Navbar from '../components/navbar.jsx'
// import AuthNavbar from '../Auth/Components/Navbar.jsx'
import Text from '../components/text.jsx';
import MainPage from '../public-Page/main-page';
import ContactUsPg from '../pages/contactUS';
// import AuthenticaitonPg from '../Auth/authPages/authentication.js'
// import CodeVerificationPg from '../Auth/authPages/codeVerification.js'

const HomeLayout = () => {
    return (
        <>
            <Text />
            <Navbar />
            <Outlet />
        </>
    )
}

// const AuthentcationLayout = () => {
//     return (
//         <>
//             <AuthNavbar />
//             <Outlet />
//         </>
//     )
// }

const appRoutes = {
    element: <HomeLayout />,
    children: [
        {
            path: '/',
            element: <MainPage />
        },
        {
            path: "/contact",
            element: <ContactUsPg />
        },

    ],

}
//     {
//         element: <AuthentcationLayout />,
//         children: [
//             {
//                 path: '/auth',
//                 element: <AuthenticaitonPg />
//             },
//             {
//                 path: '/code',
//                 element: <CodeVerificationPg />
//             }
//         ]
//     }




export default appRoutes;