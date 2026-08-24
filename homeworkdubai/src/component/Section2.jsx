import { useState, useRef } from 'react'
import { Box, Typography, Button, useMediaQuery, useTheme } from '@mui/material'
import heroBg from '../assets/24d6a7de20a912034a113548c5b7e6893f2bf7f5.png'

const filters = ['All', 'Building', 'Interior']

const allProjects = [
  { id: 0, type: 'Building', label: 'Villas', location: 'Dubai', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Consequat molestie integer aliquam consectetur. Faucibus vitae dui massa tellus magna sit.' },
  { id: 1, type: 'All', label: 'Dubai', location: 'Dubai', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Consequat molestie integer aliquam consectetur. Faucibus vitae dui massa tellus magna sit.', highlighted: true },
  { id: 2, type: 'Building', label: 'Houses', location: 'Dubai', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Consequat molestie integer aliquam consectetur. Faucibus vitae dui massa tellus magna sit.' },
  { id: 3, type: 'Interior', label: 'Villas', location: 'Dubai', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Consequat molestie integer aliquam consectetur. Faucibus vitae dui massa tellus magna sit.' },
  { id: 4, type: 'Building', label: 'Apartment', location: 'Dubai', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Consequat molestie integer aliquam consectetur.' },
  { id: 5, type: 'Interior', label: 'Penthouse', location: 'Dubai', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Consequat molestie integer aliquam consectetur.' },
]

export default function Section2() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'))

  const [activeFilter, setActiveFilter] = useState('All')
  const [currentDot, setCurrentDot] = useState(0)

  const filtered = activeFilter === 'All'
    ? allProjects
    : allProjects.filter(p => p.type === activeFilter || p.highlighted)

  // cards visible at once
  const perPage = isMobile ? 1 : isTablet ? 2 : 4
  const totalDots = Math.ceil(filtered.length / perPage)

  const handleDot = (i) => setCurrentDot(i)
  const handleFilter = (f) => { setActiveFilter(f); setCurrentDot(0) }

  const offset = currentDot * perPage

  return (
    <Box sx={{ bgcolor: '#1a1a1a', pb: { xs: 6, md: 8 } }}>

      {/* ─── Latest Projects ─── */}
      <Box sx={{ px: { xs: 2, sm: 4, md: 6, lg: 10 }, pt: { xs: 5, md: 7 } }}>

        {/* Header */}
        <Box
          sx={{
            display: 'flex',
            alignItems: { xs: 'flex-start', md: 'center' },
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            mb: { xs: 3, md: 4 },
            gap: 2,
          }}
        >
          <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, fontSize: { xs: '1.5rem', md: '2rem' } }}>
            Latest projects
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 2, md: 3 }, flexWrap: 'wrap' }}>
            {filters.map((f) => (
              <Button
                key={f}
                onClick={() => handleFilter(f)}
                sx={{
                  color: activeFilter === f ? '#F5C518' : '#aaa',
                  fontWeight: activeFilter === f ? 700 : 400,
                  fontSize: { xs: '0.8rem', md: '0.9rem' },
                  minWidth: 0, p: 0,
                  '&:hover': { color: '#F5C518' },
                }}
              >
                {f}
              </Button>
            ))}
            <Button sx={{ color: '#aaa', fontSize: { xs: '0.8rem', md: '0.9rem' }, minWidth: 0, p: 0, '&:hover': { color: '#fff' } }}>
              View all projects
            </Button>
          </Box>
        </Box>

        {/* ── Carousel wrapper ── */}
        <Box sx={{ overflow: 'hidden', width: '100%' }}>

          <Box
            sx={{
              display: 'flex',
              gap: '6px',
              transition: 'transform 0.45s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
              transform: `translateX(calc(-${currentDot * 100}% - ${currentDot * 6}px))`,
              willChange: 'transform',
            }}
          >
            {filtered.map((card) => {
              const isYellow = !!card.highlighted

              return (
                <Box
                  key={card.id}
                  sx={{
                    flexShrink: 0,
                    width: {
                      xs: '100%',
                      sm: 'calc(50% - 3px)',
                      md: 'calc(25% - 4.5px)',
                    },
                    height: { xs: 220, sm: 260, md: 320 },
                    position: 'relative',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    bgcolor: isYellow ? '#F5C518' : '#111',
                    '&:hover .slide-img': {
                      transform: isYellow ? 'none' : 'scale(1.06)',
                    },
                  }}
                >
                  {/* image */}
                  {!isYellow && (
                    <Box
                      className="slide-img"
                      component="img"
                      src={heroBg}
                      alt={card.label}
                      sx={{
                        position: 'absolute',
                        inset: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.4s ease',
                      }}
                    />
                  )}

                  {/* dark gradient on image cards */}
                  {!isYellow && (
                    <Box
                      sx={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.05) 60%)',
                      }}
                    />
                  )}

                  {/* Yellow card content */}
                  {isYellow && (
                    <Box sx={{ p: { xs: 2.5, md: 3 }, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                      <Box>
                        <Typography sx={{ color: '#1a1a1a', fontWeight: 700, fontSize: { xs: '1.1rem', md: '1.3rem' }, mb: 1.5 }}>
                          {card.location}
                        </Typography>
                        <Typography sx={{ color: '#1a1a1a', fontSize: { xs: '0.78rem', md: '0.85rem' }, lineHeight: 1.6 }}>
                          {card.desc}
                        </Typography>
                      </Box>
                      <Button sx={{ color: '#1a1a1a', fontWeight: 700, p: 0, fontSize: '0.85rem', justifyContent: 'flex-start', '&:hover': { opacity: 0.7 } }}>
                        See project &gt;
                      </Button>
                    </Box>
                  )}

                  {/* Label on image cards */}
                  {!isYellow && (
                    <Typography
                      sx={{
                        position: 'absolute',
                        bottom: 14,
                        left: 14,
                        color: '#fff',
                        fontWeight: 700,
                        fontSize: { xs: '0.95rem', md: '1.1rem' },
                        zIndex: 2,
                      }}
                    >
                      {card.label}
                    </Typography>
                  )}
                </Box>
              )
            })}
          </Box>






        </Box>

        {/* ── Dots (ALL screens) ── */}
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mt: 3 }}>
          {Array.from({ length: totalDots }).map((_, i) => (
            <Box
              key={i}
              onClick={() => handleDot(i)}
              sx={{
                width: currentDot === i ? 24 : 10,
                height: 10,
                borderRadius: 5,
                bgcolor: currentDot === i ? '#F5C518' : '#444',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
            />
          ))}
        </Box>
      </Box>

      {/* ─── Our Expertise ─── */}
      <Box
        sx={{
          px: { xs: 2, sm: 4, md: 6, lg: 10 },
          pt: { xs: 6, md: 8 },
          display: 'flex',
          flexDirection: { xs: 'column', lg: 'row' },
          gap: { xs: 3, md: 4, lg: 8 },
          alignItems: { lg: 'flex-start' },
        }}
      >
      

        <Box sx={{ flex: 1 }}>
             <Typography
            variant="h4"
            sx={{ color: '#fff', fontWeight: 700, fontSize: { xs: '1.6rem', sm: '1.8rem', lg: '1.9rem' }}}>
            "The best apartment in Dubai" we will find your dream
          </Typography>
          <Typography sx={{ color: '#aaa', fontSize: { xs: '0.875rem', lg: '0.85rem' }, lineHeight: 1.9 }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse nibh massa,
            euismod ut libero id, blandit posuere augue. Morbi porta volutpat diam egestas
            ultrices. Phasellus tempus fringilla neque, nec viverra orci tristique vel. In
            efficitur vehicula magna, varius pellentesque nisl vehicula vel. Aenean vel sem
            ac elit commodo finibus in nec massa. Nulla facilisi. Nulla vestibulum venenatis
            sollicitudin. Etiam auctor mollis justo au tincidunt. Aliquam varius varius tortor.
            Gras id venenatis sem. Quisque ut risus ex. Sed et tempor massa. Praesent ac
            eros hendrerit, congue justo ac, molestie urna. Fusce nec neque vitae dolor
            dapibus elementum. Maecenas nec orci quis sem condimentum dapibus varius a
            lorem. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </Typography>
        </Box>
      </Box>

    </Box>
  )
}
