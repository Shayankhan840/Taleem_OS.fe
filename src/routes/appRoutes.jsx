import {
    createBrowserRouter,
    RouterProvider,
    Outlet
} from "react-router-dom";
// components import 
import Navbar from '../components/navbar.jsx'
import Text from '../components/text';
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
        path: '/',
        element: <HomeLayout />
    }
])

const AppRoutes = () => {
    return <RouterProvider router={router} />;
};
export default AppRoutes;