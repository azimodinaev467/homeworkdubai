import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Box } from '@mui/material'
import Navbar from './component/Navbar.jsx'
import HomePage from './pages/HomePage.jsx'
import BuyPage from './pages/BuyPage.jsx'
import BlogPage from './pages/BlogPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import ServicesPage from './pages/ServicesPage.jsx'
import BlogPostPage from './pages/BlogPostPage.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Box sx={{ maxWidth: 1440, mx: 'auto', bgcolor: '#1a1a1a', minHeight: '100vh' }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/buy" element={<BuyPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/services" element={<ServicesPage />} />
        </Routes>
      </Box>
    </BrowserRouter>
  )
}
