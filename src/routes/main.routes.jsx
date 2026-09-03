import {
    createBrowserRouter,
    RouterProvider,
} from "react-router-dom";

import appRoutes from './app.routes.jsx';
import authRoutes from '../Auth/routes/authenticaiton.routes.jsx';

const router = createBrowserRouter([
    authRoutes,
    appRoutes
]);

const AppRoutes = () => {
    return <RouterProvider router={router} />;
};

export default AppRoutes;