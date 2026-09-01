import {
    createBrowserRouter,
    RouterProvider,
    Outlet
} from "react-router-dom";
// components import 
import Navbar from '../components/navbar.jsx'
import AuthNavbar from '../authComponents/authNavbar'
import Text from '../components/text.jsx';
import MainPage from '../public-Page/main-page';
import ContactUsPg from '../pages/contactUS';
import AuthenticaitonPg from '../authPages/authentication'
import CodeVerificationPg from '../authPages/codeVerification'

const HomeLayout = () => {
    return (
        <>
            <Text />
            <Navbar />
            <Outlet />
        </>
    )
}
const AuthentcationLayout = () => {
    return (
        <>
            <AuthNavbar />
            <Outlet />
        </>
    )
}
const router = createBrowserRouter([
    {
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
    },
    {
        element: <AuthentcationLayout />,
        children: [
            {
                path: '/auth',
                element: <AuthenticaitonPg />
            },
            {
                path: '/code',
                element: <CodeVerificationPg />
            }
        ]
    }
])


const AppRoutes = () => {
    return <RouterProvider router={router} />;
};
export default AppRoutes;