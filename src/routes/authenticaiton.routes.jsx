// import {
//     createBrowserRouter,
//     RouterProvider,
//     Outlet
// } from "react-router-dom";

// // components imporst

// import AuthNavbar from '../authComponents/authNavbar'
// import Authentication from '../authPages/authentication'
// import CodeVerificationPg from '../authPages/codeVerification'


// const AuthentcationLayout = () => {
//     return (
//         <>
//             <AuthNavbar />
//             <Outlet />
//         </>
//     )
// }

// const router = createBrowserRouter([
//     {   
//         path:'/auth',
//         element: <AuthentcationLayout />,
//         children: [
//             {
//                 path: 'signin',
//                 element: <Authentication />
//             },
//             {
//                 path: 'code',
//                 element: <CodeVerificationPg />
//             }
//         ]
//     }
// ])


// const AuthRoutes = () => {
//     return <RouterProvider router={router} />;
// };
// export default AuthRoutes;