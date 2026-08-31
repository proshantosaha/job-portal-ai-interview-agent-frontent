import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";


import Navbar from "./components/components_lite/Navbar";
import Footer from "./components/components_lite/Footer";
import useGetAllJobs from "./components/hooks/useGetAllJobs";


function App() {
  useGetAllJobs()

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