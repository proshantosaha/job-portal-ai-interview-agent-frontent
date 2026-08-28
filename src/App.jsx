import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";


import Navbar from "./components/components_lite/Navbar";
import Footer from "./components/components_lite/Footer";


function App() {
  return (
    <>
    <Navbar/>
    <main>
      <Outlet/>
    </main>
    <Footer/>
    </>
  )
}

export default App;