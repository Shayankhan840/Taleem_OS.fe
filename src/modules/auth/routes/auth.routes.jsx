
// components import
import { Outlet } from 'react-router-dom';

import AuthNavbar from '../components/navbar'
import Authentication from '../pages/signing'
import CodeVerificationPg from '../pages/codeVerification'


const AuthentcationLayout = () => {
    return (
        <>
            <AuthNavbar />
            <Outlet />
        </>
    )
}

const authRoutes =
{
    element: <AuthentcationLayout />,
    children: [

        {
            
            path: '/sign-up',
            element: <Authentication />
        },
        {
            
            path: '/sign-in',
            element: <Authentication />
        },
        {
            path: '/code',
            element: <CodeVerificationPg />
        }
    ]
}




export default authRoutes;