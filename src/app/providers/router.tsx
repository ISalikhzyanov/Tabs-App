import {
    createBrowserRouter,
} from "react-router-dom";
import {AppLayout} from "../../enteties/widgets/layout/ui/app-layout.tsx";
import HomePage from "../../pages/home/home-page.tsx";
import UserPage from "../../pages/user/user-page.tsx";
import OrdersPage from "../../pages/orders-page/orders-page.tsx";
import ReportsPage from "../../pages/reports/reports-page.tsx";


export const router =
    createBrowserRouter([
        {
            element: <AppLayout />,

            children: [
                {
                    path: "/",
                    element: <HomePage />,
                },

                {
                    path: "/users",
                    element: <UserPage />,
                },

                {
                    path: "/orders",
                    element: <OrdersPage />,
                },

                {
                    path: "/reports",
                    element: <ReportsPage />,
                },
            ],
        },
    ]);