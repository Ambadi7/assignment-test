import { Routes,Route } from "react-router-dom"
import Layout from "./components/Layout"
import Body from "./components/Body"
import SingleProduct from "./components/SingleProduct"

function App() {
  
  return (
    <>
    
      <Routes>
        <Route path="/" element={<Layout/>}>
          <Route path="/" element={<Body/>}/>
          <Route path="/products/:id" element={<SingleProduct/>}/>
        </Route>

      </Routes>
    </>
  )
}

export default App
