import { Box, Typography } from '@mui/material'
import { Link } from 'react-router-dom'
import img1 from '../assets/9b3f1bcf4b1d53a45df0ba8927669d4f4eba34e7.png'
import img2 from '../assets/a4cb871b0b8688d524d59c546d6b16d87dd71e11.png'
import img3 from '../assets/a7b93cdd5a954affc4b895a48e6cf9024c619c68.jpg'

const services = [
  {
    img: img1,
    title: 'Mortgage Registration',
    desc: 'A person applying for a mortgage in the United Arab Emirates must meet the following requirements.',
  },
  {
    img: img2,
    title: 'Mortgage Registration',
    desc: 'A person applying for a mortgage in the United Arab Emirates must meet the following requirements.',
    highlight: true, // жёлтая карточка — средняя (как на дизайне)
  },
  {
    img: img3,
    title: 'Mortgage Registration',
    desc: 'A person applying for a mortgage in the United Arab Emirates must meet the following requirements.',
  },
]

const ArrowIcon = ({ dark }) => (
  <Box
    component="span"
    sx={{
      display: 'inline-flex',
      alignItems: 'center',
      ml: 0.5,
      color: dark ? '#1a1a1a' : '#F5C518',
      fontSize: '0.85rem',
    }}
  >
    ›
  </Box>
)

export default function ServicesSection5() {
  return (
    <Box
      sx={{
        bgcolor: '#1a1a1a',
        px: { xs: 2, sm: 4, md: 6, lg: 10 },
        pt: { xs: 5, sm: 6, md: 8 },
        pb: { xs: 6, sm: 8, md: 10 },
      }}
    >
      {/* ── Header row ── */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          mb: { xs: 3, sm: 3.5, md: 4 },
          flexWrap: 'wrap',
          gap: 1,
        }}
      >
        <Typography
          component="h2"
          sx={{
            color: '#fff',
            fontWeight: 800,
            fontSize: { xs: '1.3rem', sm: '1.6rem', md: '2rem' },
            lineHeight: 1.15,
          }}
        >
          We will also propose
        </Typography>

        <Box
          component={Link}
          to="/services"
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 0.5,
            color: '#F5C518',
            textDecoration: 'none',
            fontSize: { xs: '0.78rem', sm: '0.82rem', md: '0.88rem' },
            fontWeight: 600,
            letterSpacing: '0.02em',
            transition: 'opacity 0.2s',
            '&:hover': { opacity: 0.75 },
          }}
        >
          View all services
          <Box
            component="span"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              fontSize: '1rem',
              mt: '1px',
            }}
          >
            ›
          </Box>
        </Box>
      </Box>

      {/* ── Cards grid ── */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',          // mobile: 1 колонка
            sm: '1fr 1fr',      // планшет: 2 колонки
            md: '1fr 1fr 1fr',  // десктоп: 3 колонки
          },
          gap: { xs: 2, sm: 2.5, md: 3 },
        }}
      >
        {services.map((card, i) => (
          <Box
            key={i}
            sx={{
              position: 'relative',
              overflow: 'hidden',
              cursor: 'pointer',
              '&:hover .card-img': { transform: 'scale(1.06)' },
              '&:hover .card-overlay': { opacity: 0.7 },
            }}
          >
            {/* ── Image ── */}
            <Box
              sx={{
                overflow: 'hidden',
                height: { xs: 220, sm: 240, md: 280 },
              }}
            >
              <Box
                className="card-img"
                component="img"
                src={card.img}
                alt={card.title}
                sx={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center',
                  display: 'block',
                  transition: 'transform 0.5s ease',
                }}
              />
            </Box>

            {/* ── Dark overlay on image ── */}
            <Box
              className="card-overlay"
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: { xs: 220, sm: 240, md: 280 },
                background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.1) 60%)',
                opacity: 0.55,
                transition: 'opacity 0.4s ease',
                pointerEvents: 'none',
              }}
            />

            {/* ── Title on image (bottom-left) ── */}
            <Box
              sx={{
                position: 'absolute',
                bottom: { xs: card.highlight ? 'auto' : 16, md: card.highlight ? 'auto' : 20 },
                top: { xs: card.highlight ? 'auto' : 'auto', md: 'auto' },
                left: { xs: 14, md: 18 },
                right: { xs: 14, md: 18 },
                display: card.highlight ? 'none' : 'block',
                zIndex: 2,
              }}
            >
              <Typography
                sx={{
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: { xs: '0.9rem', sm: '0.95rem', md: '1rem' },
                  textShadow: '0 2px 8px rgba(0,0,0,0.7)',
                }}
              >
                {card.title}
              </Typography>
            </Box>

            {/* ── Yellow info box (highlighted card) ── */}
            {card.highlight && (
              <Box
                sx={{
                  bgcolor: '#F5C518',
                  p: { xs: 2, sm: 2.5, md: 3 },
                }}
              >
                <Typography
                  sx={{
                    color: '#1a1a1a',
                    fontWeight: 800,
                    fontSize: { xs: '0.95rem', sm: '1rem', md: '1.05rem' },
                    mb: 1,
                    lineHeight: 1.3,
                  }}
                >
                  {card.title}
                </Typography>
                <Typography
                  sx={{
                    color: '#333',
                    fontSize: { xs: '0.75rem', sm: '0.78rem', md: '0.82rem' },
                    lineHeight: 1.7,
                    mb: 2,
                  }}
                >
                  {card.desc}
                </Typography>
                <Box
                  component={Link}
                  to="/services"
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 0.5,
                    color: '#1a1a1a',
                    fontWeight: 700,
                    fontSize: { xs: '0.78rem', md: '0.82rem' },
                    textDecoration: 'none',
                    letterSpacing: '0.02em',
                    '&:hover': { opacity: 0.7 },
                    transition: 'opacity 0.2s',
                  }}
                >
                  Learn more
                  <Box component="span" sx={{ fontSize: '1rem', mt: '1px' }}>›</Box>
                </Box>
              </Box>
            )}
          </Box>
        ))}
      </Box>
    </Box>
  )
}
