import {
    createBrowserRouter,
    RouterProvider,
} from "react-router-dom";

import publicRoutes from '../modules/public/routes/public.routes.js';
import authRoutes from '../modules/auth/routes/auth.routes.js';

const routes =[
    authRoutes,
    publicRoutes
]

const router = createBrowserRouter(routes);

const AppRoutes = () => {
    return <RouterProvider router={router} />;
};

export default AppRoutes; 