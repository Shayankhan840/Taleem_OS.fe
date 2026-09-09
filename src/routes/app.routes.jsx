import {
    createBrowserRouter,
    RouterProvider,
} from "react-router-dom";

import appRoutes from '../public/routes/public.routes.jsx';
import authRoutes from '../auth/routes/auth.routes.jsx';

const routes =[
    authRoutes,
    appRoutes
]

const router = createBrowserRouter(routes);

const AppRoutes = () => {
    return <RouterProvider router={router} />;
};

export default AppRoutes; 