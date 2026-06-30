import { Route, Routes } from "react-router-dom"
import { useEffect, useState } from "react"
import { AnimatePresence } from "framer-motion"

// Bileşen importları
import Home from "./components/pages/Home"
import Header from "./components/Header"
import Footer from "./components/Footer"
import About from "./components/pages/About"
import Product from "./components/pages/Product"
import ProductDetail from "./components/product/ProductDetail"
import Blog from "./components/pages/Blog"
import Contact from "./components/pages/Contact"
import LoadingScreen from "./components/LoadingScreen"
import ScrollToTop from "./components/ScrollToTop"
import ContactFixed from "./components/ContactFixed"

function App() {

  const [isLoading, setIsLoading] = useState(true);

  // Yükleme ekranı varken scroll yapılmasını engelle
  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden'; 
    } else {
      document.body.style.overflow = 'unset'; 
    }
  }, [isLoading]);

  return (
    <>
      <ScrollToTop/>
      
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen 
            key="loading-screen" 
            onLoadingComplete={() => setIsLoading(false)} 
          />
        )}
      </AnimatePresence>

      <div>
         <Header/>
         <ContactFixed/>
         
         <Routes>
           <Route path="/" element={<Home/>} />
           <Route path="/about" element={<About/>}/>
           <Route path="/product" element={<Product/>} />
           <Route path="/product/:id" element={<ProductDetail/>}/>
           <Route path="/blog"  element={<Blog/>}/>
           <Route path="/contact" element={<Contact/>} />
         </Routes>

         <Footer/>
      </div>

    </>
  )
}

export default App