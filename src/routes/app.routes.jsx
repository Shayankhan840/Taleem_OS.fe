import {
    createBrowserRouter,
    RouterProvider,
} from "react-router-dom";

import publicRoutes from '../modules/public/routes/public.routes.jsx';
import authRoutes from '../modules/auth/routes/auth.routes.jsx';
import homeRoutes from '../modules/home/routes/home.routes.jsx';

const routes = [
    authRoutes,
    publicRoutes,
    homeRoutes,

]

const router = createBrowserRouter(routes);

const AppRoutes = () => {
    return <RouterProvider router={router} />;
};

export default AppRoutes; 