import {Routes,Route} from "react-router-dom";
import Layout from "./component/Layout.jsx"
import Home from "./pages/Home.jsx"
import About from "./pages/About.jsx"
import Product from "./pages/Product.jsx"
import Service from "./pages/Service.jsx"

function App() {
  return (
    <>
    <Routes>
      <Route path="/" element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/products" element={<Product />} />
      <Route path="/services" element={<Service />} />
      </Route>
    </Routes>
    </>
  )
}

export default App;