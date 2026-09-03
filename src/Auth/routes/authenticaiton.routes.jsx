
// components imporst
import { Outlet } from 'react-router-dom';

import AuthNavbar from '../Components/Navbar'
import Authentication from '../Pages/authentication'
import CodeVerificationPg from '../Pages/codeVerification'


const AuthentcationLayout = () => {
    return (
        <>
            <AuthNavbar />
            <Outlet />
        </>
    )
}

const AuthRoutes =
{
    // path: '/auth'
    element: <AuthentcationLayout />,
    children: [
        // {
        //     index: true, 
        //     element: <Authentication /> 
        // },
        {
            // path: 'signin',
            path: '/auth',
            element: <Authentication />
        },
        {
            path: '/code',
            element: <CodeVerificationPg />
        }
    ]
}




export default AuthRoutes;