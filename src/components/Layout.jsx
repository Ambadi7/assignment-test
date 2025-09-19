import { Outlet } from "react-router-dom"
import Navbar from "./Navbar"
import Footer from "./Footer"

const Layout = () => {
  return (
    <>
        <Navbar/>
            <div className='min-h-[65vh]'>
                <Outlet/>
            </div>
        <Footer/>
    </>
  )
}

export default Layout