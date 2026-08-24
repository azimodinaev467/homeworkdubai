import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Box, Typography, Button, useMediaQuery, useTheme } from '@mui/material'
import heroBg from '../assets/24d6a7de20a912034a113548c5b7e6893f2bf7f5.png'
import arrowIcon from '../assets/Rectangle 14.png'

export default function Hero() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const [slide, setSlide] = useState(0)

  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        height: { xs: 420, sm: 500, md: 580, lg: 640 },
        overflow: 'hidden',
        bgcolor: '#111',
      }}
    >

      <Box
        component="img"
        src={heroBg}
        alt="Dubai skyline"
        sx={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
          opacity: 0.75,
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to right, rgba(10,10,10,0.65) 0%, rgba(10,10,10,0.1) 100%)',
        }}
      />

      <Box
        sx={{
          position: 'relative',
          zIndex: 5,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: { xs: 'center', md: 'flex-start' },
          textAlign: { xs: 'center', md: 'left' },
          px: { xs: 3, sm: 5, md: 8, lg: 12 },
        }}
      >
        <Box

        />

        <Typography
          variant="overline"
          sx={{ color: '#ccc', letterSpacing: '0.2em', fontSize: { xs: '0.6rem', md: '0.7rem' }, mb: 1 }}
        >
          LOREM IPSUM
        </Typography>

        <Typography
          variant="h1"
          sx={{
            color: '#fff',
            fontSize: { xs: '2.8rem', sm: '3.5rem', md: '4.5rem', lg: '5.5rem' },
            fontWeight: 700,
            lineHeight: 1.1,
            mb: 0.5,
          }}
        >
          Welcome Home
        </Typography>

        <Typography
          variant="h1"
          sx={{
            fontSize: { xs: '2.8rem', sm: '3.5rem', md: '4.5rem', lg: '5.5rem' },
            fontWeight: 700,
            lineHeight: 1.1,
            mb: 3,
          }}
        >
          <Box component="span" sx={{ color: '#F5C518' }}>To </Box>
          <Box component="span" sx={{ color: '#fff' }}>Luxury</Box>
        </Typography>

        <Box
          component={Link}
          to="/contact"
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            color: '#fff',
            fontWeight: 600,
            fontSize: { xs: '0.85rem', md: '1rem' },
            textDecoration: 'none',
            '&:hover': { color: '#F5C518' },
          }}
        >
          Book a consultation
          <Box sx={{ width: 18, height: 'auto', ml: 1 }} />
        </Box>
        <Box

        />
      </Box>

      <Box
        sx={{
          position: 'absolute',
          bottom: { xs: 80, md: 20 },
          left: { xs: 24, md: 80 },
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          zIndex: 10,
        }}
      >
        <Button
          onClick={() => setSlide((s) => Math.max(0, s - 1))}
          sx={{ color: '#fff', fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.1em', p: 0, minWidth: 0 }}
        >
          PREV
        </Button>
        <Button
          onClick={() => setSlide((s) => s + 1)}
          sx={{ color: '#fff', fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.1em', p: 0, minWidth: 0 }}
        >
          NEXT
        </Button>
      </Box>
      <Box
        sx={{
          position: 'absolute',
          bottom: 0,
          right: 0,
          left: { xs: 0, md: '35%' },
          bgcolor: 'rgba(26,26,26,0.92)',
          display: 'flex',
          flexDirection: { xs: 'row', md: 'row' },
          justifyContent: 'space-around',
          px: { xs: 2, md: 4 },
          py: { xs: 2, md: 3 },
          gap: { xs: 1, md: 3 },
          zIndex: 10,
        }}
      >
        {[
          { num: '01', title: 'Lorem Ipsum', sub: 'Dolorem apset' },
          { num: '02', title: 'Lorem Ipsum', sub: 'Dolorem apset' },
          { num: '03', title: 'Lorem Ipsum', sub: 'Dolorem apset' },
        ].map((stat) => (
          <Box key={stat.num} sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, md: 2 } }}>
            <Typography
              sx={{
                color: '#F5C518',
                fontSize: { xs: '1.6rem', sm: '2rem', md: '2.5rem' },
                fontWeight: 700,
                lineHeight: 1,
              }}
            >
              {stat.num}
            </Typography>
            <Box>
              <Typography sx={{ color: '#fff', fontSize: { xs: '0.65rem', md: '0.8rem' }, fontWeight: 600 }}>
                {stat.title}
              </Typography>
              <Typography sx={{ color: '#aaa', fontSize: { xs: '0.6rem', md: '0.75rem' } }}>
                {stat.sub}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  )
}
