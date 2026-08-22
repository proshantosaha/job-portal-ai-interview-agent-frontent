import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Navbar from "./components/components_lite/Navbar";
import Login from "./components/authebtucation/Login";
import Home from "./components/components_lite/Home";
import Registration from "./components/authebtucation/Registration";

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Registration />,
  },
]);

function App() {
  return <RouterProvider router={appRouter} />;
}

export default App;