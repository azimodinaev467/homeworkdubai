import { Box, Typography } from '@mui/material'
import { Link } from 'react-router-dom'
import heroImg from '../assets/24d6a7de20a912034a113548c5b7e6893f2bf7f5.png'
import ServicesSection2 from '../component/ServicesSection2.jsx'
import ServicesSection3 from '../component/ServicesSection3.jsx'
import ServicesSection4 from '../component/ServicesSection4.jsx'
import ServicesSection5 from '../component/ServicesSection5.jsx'
import Footer from '../component/Footer.jsx'

export default function ServicesPage() {
  return (
    <Box sx={{ bgcolor: '#1a1a1a', minHeight: '100vh' }}>

      {/* ── Hero Section ── */}
      <Box
        sx={{
          position: 'relative',
          width: '100%',
          height: { xs: 'calc(100vh - 64px)', md: 'calc(100vh - 72px)' },
          minHeight: { xs: 340, sm: 420, md: 520 },
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          pb: { xs: 3, sm: 4, md: 5 },
          px: { xs: 2, sm: 4, md: 6, lg: 10 },
          pt: { xs: 3, sm: 4, md: 5 },
        }}
      >
        {/* Background image */}
        <Box
          component="img"
          src={heroImg}
          alt="Furnished Apartments in Dubai"
          sx={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center top',
          }}
        />

        {/* Dark overlay */}
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            background: {
              xs: 'linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0.3) 100%)',
              sm: 'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.5) 55%, rgba(0,0,0,0.2) 100%)',
              md: 'linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.4) 60%, rgba(0,0,0,0.1) 100%)',
            },
          }}
        />

        {/* Spacer top */}
        <Box sx={{ flex: 1 }} />

        {/* Text content — bottom left */}
        <Box sx={{ position: 'relative', zIndex: 2 }}>
          <Typography
            sx={{
              color: '#bbb',
              fontSize: { xs: '0.78rem', sm: '0.88rem', md: '0.95rem' },
              mb: { xs: 0.8, md: 1.2 },
              letterSpacing: '0.05em',
            }}
          >
            Rent
          </Typography>

          <Typography
            component="h1"
            sx={{
              color: '#fff',
              fontWeight: 800,
              fontSize: { xs: '1.75rem', sm: '2.6rem', md: '3.4rem', lg: '4.2rem' },
              lineHeight: 1.1,
              mb: 0,
            }}
          >
            Furnished Apartments
          </Typography>

          <Typography
            component="h1"
            sx={{
              color: '#F5C518',
              fontWeight: 800,
              fontSize: { xs: '1.75rem', sm: '2.6rem', md: '3.4rem', lg: '4.2rem' },
              lineHeight: 1.15,
              mb: { xs: 2.5, md: 3.5 },
            }}
          >
            in Dubai
          </Typography>

          {/* Breadcrumb */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 0.5,
              flexWrap: 'wrap',
            }}
          >
            {[
              { label: 'Main', to: '/' },
              { label: 'Services', to: '/services' },
              { label: 'Rent', to: '/services' },
              { label: 'Furnished Apartments in Dubai', to: null },
            ].map((item, i, arr) => (
              <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                {item.to ? (
                  <Typography
                    component={Link}
                    to={item.to}
                    sx={{
                      color: '#aaa',
                      fontSize: { xs: '0.72rem', md: '0.8rem' },
                      textDecoration: 'none',
                      '&:hover': { color: '#F5C518' },
                    }}
                  >
                    {item.label}
                  </Typography>
                ) : (
                  <Typography
                    sx={{
                      color: '#fff',
                      fontSize: { xs: '0.72rem', md: '0.8rem' },
                    }}
                  >
                    {item.label}
                  </Typography>
                )}
                {i < arr.length - 1 && (
                  <Typography sx={{ color: '#555', fontSize: '0.75rem' }}>›</Typography>
                )}
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {/* ── Section 2 ── */}
      <ServicesSection2 />

      {/* ── Section 3 ── */}
      <ServicesSection3 />

      {/* ── Section 4 ── */}
      <ServicesSection4 />

      {/* ── Section 5 — We will also propose ── */}
      <ServicesSection5 />

      {/* ── Footer ── */}
      <Footer />

    </Box>
  )
}
