import {
    createBrowserRouter,
    RouterProvider,
    Outlet
} from "react-router-dom";
// components import 
import Navbar from '../components/navbar.jsx'
import Text from '../components/text.jsx';
import MainPage from '../public-Page/main-page';
import ContactUsPg from '../pages/contactUS'; 
const HomeLayout = () => {
    return (
        <>
            <Text />
            <Navbar />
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
             path:"/contact",
             element:<ContactUsPg />
            }
        ]
    }
])

const AppRoutes = () => {
    return <RouterProvider router={router} />;
};
export default AppRoutes;