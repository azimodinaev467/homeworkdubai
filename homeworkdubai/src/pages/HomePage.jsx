import Hero from '../component/Hero.jsx'
import Section2 from '../component/Section2.jsx'
import Section3 from '../component/Section3.jsx'
import ContactSection from '../component/ContactSection.jsx'
import ArticlesSection from '../component/ArticlesSection.jsx'
import Section4 from '../component/Section4.jsx'
import FAQSection from '../component/FAQSection.jsx'
import Footer from '../component/Footer.jsx'
import { Box } from '@mui/material'

export default function HomePage() {
  return (
    <Box>
      <Hero />
      <Section2 />
      <Section3 />
      <ContactSection />
      <ArticlesSection />
      <Section4 />
      <FAQSection />
      <Footer />
    </Box>
  )
}
