import Navbar from '../components/navbar.jsx';
import { Outlet } from 'react-router-dom';
import ProfilePg from '../../profile/pages/profile';
import Notes from '../../notes/pages/notes.jsx';

const HomeLayout = () => {
    return (
        <>
            <Navbar />
            <Outlet />
        </>
    )
}

const homeRoutes = {
    path: '/home',
    element: <HomeLayout />,
    children: [
        {
            path: '/home/profile',
            element: <ProfilePg />
        },
        {
            path: '/home/notes',
            element: <Notes />
        },
    ]

}
export default homeRoutes;