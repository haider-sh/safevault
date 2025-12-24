import routes from './routes.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { AppContext } from "./AppContext.jsx";
import { useState } from 'react';

function AppProvider() {
    const router = createBrowserRouter(routes);

    let [loggedIn, setLoggedIn] = useState(Boolean(getToken()));
    let [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));


    function saveJwtToken(token) {
        localStorage.setItem("token", token);
    }

    function saveUser(user) {
        localStorage.setItem("user", JSON.stringify(user));
    }

    function getToken() {
        return localStorage.getItem("token");
    }

    function logUserOut() {
        setLoggedIn(false);
        setUser(null);
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        localStorage.removeItem("sessionID");
        socket.disconnect();
    }

    return (
        <AppContext.Provider value={{ saveUser, user, setUser, saveJwtToken, loggedIn, setLoggedIn, logUserOut }}>
            <RouterProvider router={router} />
        </AppContext.Provider>
    );
}

export default AppProvider;