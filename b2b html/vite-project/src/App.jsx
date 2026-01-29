import { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Products from './pages/Products'
import Product from './pages/Product'
import About from './pages/About'
import Blog from './pages/Blog'
import BlogArticle from './pages/BlogArticle'
import Contact from './pages/Contact'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Quotation from './pages/Quotation'
import BulkPlans from './pages/BulkPlans'
import Orders from './pages/Orders'
import OrderTracking from './pages/OrderTracking'
import OrderConfirmation from './pages/OrderConfirmation'
import VendorDashboard from './pages/VendorDashboard'
import AdminDashboard from './pages/AdminDashboard'
import { useTheme } from './hooks/useTheme'
import DefaultLayout from './components/DefaultLayout'
import GuestLayout from './components/GuestLayout'
import PublicLayout from './components/PublicLayout'

function App() {
  useTheme()

  const location = useLocation();

  useEffect(() => {
    // Smooth scroll for in-page anchors
    const handleClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const id = a.getAttribute('href')
      const target = id && id.length > 1 ? document.querySelector(id) : null
      if (target) {
        e.preventDefault()
        target.scrollIntoView({ behavior: 'smooth' })
      }
    }

    document.addEventListener('click', handleClick)

    // Reveal on scroll - Re-run on location change or mutation
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    // Delay slightly to allow DOM to update
    setTimeout(() => {
        document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    }, 100)

    return () => {
      document.removeEventListener('click', handleClick)
      observer.disconnect()
    }
  }, [location.pathname]) // Re-run when route changes

  return (
    <>
      <Routes>
        
        {/* Public Layout (Has Navbar, No Auth) */}
        <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/product" element={<Product />} />
            <Route path="/about" element={<About />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog-article" element={<BlogArticle />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/bulk-plans" element={<BulkPlans />} />
            {/* Checkout could be public or protected. Usually public for guest checkout. */}
            <Route path="/checkout" element={<Checkout />} /> 
        </Route>

        {/* Protected / App Layout Routes */}
        <Route element={<DefaultLayout />}>
            <Route path="/quotation" element={<Quotation />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/order-tracking" element={<OrderTracking />} />
            <Route path="/order-confirmation" element={<OrderConfirmation />} />
            <Route path="/vendor-dashboard" element={<VendorDashboard />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
        </Route>

        {/* Guest Routes (Login/Signup) */}
        <Route element={<GuestLayout />}>
             <Route path="/signin" element={<Navigate to="/login" />} />
             <Route path="/login" element={<Login />} />
             <Route path="/signup" element={<Signup />} />
        </Route>

      </Routes>
    </>
  )
}

export default App
