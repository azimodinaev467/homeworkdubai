import { useState, useRef } from 'react'
import { Box, Typography, useMediaQuery, useTheme } from '@mui/material'
import avatar1 from '../assets/Mask Group.png'
import avatar2 from '../assets/Mask Group (1).png'

const testimonials = [
  {
    id: 0,
    name: 'Paul',
    role: 'Owner in',
    company: 'Paul.com',
    avatar: avatar1,
    text: 'Projects for many large domestic and foreign corporations, enterprises in many elds such as nance, banking, F&B, education, communication.',
  },
  {
    id: 1,
    name: 'Robert',
    role: 'Founder in',
    company: 'Apple inc.',
    avatar: avatar2,
    text: 'Founded in 2007, Spareh is specializing in providing innovative services such as website design, brand identity and marketing.',
  },
  {
    id: 2,
    name: 'Paul',
    role: 'Owner in',
    company: 'Paul.com',
    avatar: avatar1,
    text: 'Projects for many large domestic and foreign corporations, enterprises in many elds such as nance, banking, F&B, education, communication.',
  },
  {
    id: 0,
    name: 'Paul',
    role: 'Owner in',
    company: 'Paul.com',
    avatar: avatar1,
    text: 'Projects for many large domestic and foreign corporations, enterprises in many elds such as nance, banking, F&B, education, communication.',
  },
  {
    id: 1,
    name: 'Robert',
    role: 'Founder in',
    company: 'Apple inc.',
    avatar: avatar2,
    text: 'Founded in 2007, Spareh is specializing in providing innovative services such as website design, brand identity and marketing.',
  },
  {
    id: 2,
    name: 'Paul',
    role: 'Owner in',
    company: 'Paul.com',
    avatar: avatar1,
    text: 'Projects for many large domestic and foreign corporations, enterprises in many elds such as nance, banking, F&B, education, communication.',
  },
]

export default function Section4() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'))

  const [activeDot, setActiveDot] = useState(0)
  const scrollRef = useRef(null)

  const totalDots = testimonials.length

  const handleDot = (i) => {
    setActiveDot(i)
    if (scrollRef.current) {
      const cardWidth = scrollRef.current.scrollWidth / totalDots
      scrollRef.current.scrollTo({ left: i * cardWidth, behavior: 'smooth' })
    }
  }

  // update dot on native scroll
  const handleScroll = () => {
    if (scrollRef.current) {
      const cardWidth = scrollRef.current.scrollWidth / totalDots
      const idx = Math.round(scrollRef.current.scrollLeft / cardWidth)
      setActiveDot(idx)
    }
  }

  return (
    <Box sx={{ bgcolor: '#1a1a1a', pb: { xs: 6, md: 8 }, pt: { xs: 4, md: 6 } }}>

      {/* ── Testimonials Scrollable Strip ── */}
      <Box
        ref={scrollRef}
        onScroll={handleScroll}
        sx={{
          display: 'flex',
          gap: { xs: '12px', sm: '16px', md: '20px' },
          px: { xs: 2, sm: 4, md: 6, lg: 10 },
          /* KEY: overflow-x: auto для мобилки и планшета */
          overflowX: { xs: 'auto', sm: 'auto', md: 'visible' },
          overflowY: 'hidden',
          scrollSnapType: { xs: 'x mandatory', sm: 'x mandatory', md: 'none' },
          WebkitOverflowScrolling: 'touch',
          /* скрыть полосу прокрутки */
          '&::-webkit-scrollbar': { display: 'none' },
          msOverflowStyle: 'none',
          scrollbarWidth: 'none',
          pb: { xs: 1, md: 0 },
        }}
      >
        {testimonials.map((t) => (
          <Box
            key={t.id}
            sx={{
              flexShrink: 0,
              scrollSnapAlign: 'start',
              width: {
                xs: 'calc(100vw - 32px)',   // mobile: почти весь экран
                sm: 'calc(50vw - 32px)',     // tablet: 2 карточки
                md: 'calc(33.33% - 14px)',   // desktop: 3 карточки
              },
              border: '1px solid #333',
              p: { xs: 2.5, md: 3 },
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
              position: 'relative',
              transition: 'border-color 0.3s ease',
              '&:hover': { borderColor: '#F5C518' },
            }}
          >
            {/* Header: avatar + name + quote icon */}
            <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                {/* Avatar */}
                <Box
                  component="img"
                  src={t.avatar}
                  alt={t.name}
                  sx={{
                    width: { xs: 48, md: 56 },
                    height: { xs: 48, md: 56 },
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '2px solid #F5C518',
                  }}
                />
                {/* Name + role */}
                <Box>
                  <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: { xs: '0.95rem', md: '1rem' } }}>
                    {t.name}
                  </Typography>
                  <Typography sx={{ color: '#aaa', fontSize: { xs: '0.75rem', md: '0.8rem' } }}>
                    {t.role}{' '}
                    <Box component="span" sx={{ color: '#F5C518' }}>{t.company}</Box>
                  </Typography>
                </Box>
              </Box>

              {/* Quote icon */}
              <Typography
                sx={{
                  color: '#F5C518',
                  fontSize: { xs: '2.2rem', md: '2.8rem' },
                  lineHeight: 1,
                  fontFamily: 'Georgia, serif',
                  userSelect: 'none',
                }}
              >
                "
              </Typography>
            </Box>

            {/* Text */}
            <Typography
              sx={{
                color: '#aaa',
                fontSize: { xs: '0.82rem', md: '0.88rem' },
                lineHeight: 1.75,
                flexGrow: 1,
              }}
            >
              {t.text}
            </Typography>


          </Box>
        ))}
      </Box>

      {/* ── Dots ── */}
      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mt: 3 }}>
        {Array.from({ length: totalDots }).map((_, i) => (
          <Box
            key={i}
            onClick={() => handleDot(i)}
            sx={{
              width: activeDot === i ? 24 : 10,
              height: 10,
              borderRadius: 5,
              bgcolor: activeDot === i ? '#F5C518' : '#444',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
          />
        ))}
      </Box>
    </Box>
  )
}
