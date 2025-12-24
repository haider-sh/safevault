import App from "./App.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import ItemPage from "./pages/ItemPage.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import PrivateRoutes from "./PrivateRoutes.jsx";

const routes = [
    {
        element: <PrivateRoutes />,
        children: [
            {
                path: "/",
                element: <App />, 
                children: [
                    {
                        index: true,
                        element: <Dashboard />
                    }
                ]               
            },
        ]
    },
    {
        path: "/items/:id",
        element: <ItemPage />
    },
    {
        path: "/login",
        element: <Login />
    },
    {
        path: "/signup",
        element: <Signup />
    }
];

export default routes;