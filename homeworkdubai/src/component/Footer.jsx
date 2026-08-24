import { useState } from 'react'
import { Box, Typography, Button } from '@mui/material'
import FacebookIcon from '@mui/icons-material/Facebook'
import TwitterIcon from '@mui/icons-material/Twitter'
import YouTubeIcon from '@mui/icons-material/YouTube'
import InstagramIcon from '@mui/icons-material/Instagram'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import ExpandLessIcon from '@mui/icons-material/ExpandLess'

const footerColumns = [
  {
    title: 'Buy',
    links: [
      'Apartment in Dubai',
      'House in Dubai',
      'Apartments in Dubai',
      'Loft in Dubai',
      'Penthouse in Dubai',
      'Villa in Dubai',
    ],
  },
  {
    title: 'Services',
    links: [
      'Property management in Dubai, UAE',
      'Sell property in Dubai, UAE',
      'Rent property in Dubai, UAE',
      'Investments in Dubai, UAE',
      'Real estate for cryptocurrency in Dubai',
      'Moving to Dubai, UAE',
    ],
  },
  {
    title: 'Information',
    links: ['Video', 'Podcasts', 'Laws', 'Questions and answers', 'Books', 'Articles'],
  },
  {
    title: 'About company',
    links: ['Jobs', 'Story', 'Licenses', 'Why are we', 'Real estate agency'],
  },
]

export default function Footer() {
  const [openCol, setOpenCol] = useState(null)

  const toggle = (title) => setOpenCol(openCol === title ? null : title)

  return (
    <Box sx={{ bgcolor: '#111', pt: { xs: 5, md: 7 }, pb: { xs: 3, md: 4 } }}>

      {/* ── Logo ── */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          mb: { xs: 4, md: 6 },
        }}
      >
        <Box sx={{ textAlign: 'center' }}>
          <Box
            sx={{
              border: '2px solid #F5C518',
              display: 'inline-block',
              px: 2,
              py: 0.5,
              mb: 0.5,
            }}
          >
            <Typography
              sx={{
                color: '#fff',
                fontWeight: 800,
                fontSize: { xs: '1.4rem', md: '1.6rem' },
                letterSpacing: '0.02em',
                lineHeight: 1.2,
              }}
            >
              DubaiRealty
            </Typography>
          </Box>
          <Typography
            sx={{
              color: '#aaa',
              fontSize: { xs: '0.7rem', md: '0.75rem' },
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            Real Estate
          </Typography>
        </Box>
      </Box>

      {/* ── Columns: desktop 5-col / tablet 2-col / mobile accordion ── */}
      <Box
        sx={{
          px: { xs: 2, sm: 4, md: 6, lg: 10 },
          display: { xs: 'block', sm: 'grid', md: 'grid' },
          gridTemplateColumns: { sm: 'repeat(2, 1fr)', md: 'repeat(5, 1fr)' },
          gap: { sm: 3, md: 4 },
          mb: { xs: 2, md: 5 },
        }}
      >
        {/* 4 link columns */}
        {footerColumns.map((col) => (
          <Box key={col.title}>

            {/* Mobile: accordion header | sm+: always shown */}
            <Box
              onClick={() => toggle(col.title)}
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: { xs: '1px solid #2a2a2a', sm: 'none' },
                py: { xs: 1.5, sm: 0 },
                cursor: { xs: 'pointer', sm: 'default' },
                mb: { sm: 1.5 },
              }}
            >
              <Typography
                sx={{
                  color: '#fff',
                  fontWeight: 600,
                  fontSize: { xs: '0.95rem', md: '0.9rem' },
                }}
              >
                {col.title}
              </Typography>
              <Box sx={{ display: { xs: 'flex', sm: 'none' }, color: '#aaa' }}>
                {openCol === col.title ? <ExpandLessIcon /> : <ExpandMoreIcon />}
              </Box>
            </Box>

            {/* Links: always visible on sm+, toggle on xs */}
            <Box
              sx={{
                display: {
                  xs: openCol === col.title ? 'flex' : 'none',
                  sm: 'flex',
                  md: 'flex',
                  lg: 'flex',
                },
                flexDirection: 'column',
                gap: { xs: 1.2, md: 1 },
                pb: { xs: 1.5, sm: 0 },
                pt: { xs: 1, sm: 0 },
              }}
            >
              {col.links.map((link) => (
                <Typography
                  key={link}
                  sx={{
                    color: '#aaa',
                    fontSize: { xs: '0.82rem', md: '0.825rem' },
                    cursor: 'pointer',
                    transition: 'color 0.2s',
                    '&:hover': { color: '#F5C518' },
                  }}
                >
                  {link}
                </Typography>
              ))}
            </Box>
          </Box>
        ))}

        {/* Contact column */}
        <Box>
          {/* Title */}
          <Typography
            sx={{
              color: '#fff',
              fontWeight: 600,
              fontSize: { xs: '0.95rem', md: '0.9rem' },
              mb: 1.5,
              borderBottom: { xs: '1px solid #2a2a2a', sm: 'none' },
              py: { xs: 1.5, sm: 0 },
            }}
          >
            Contact
          </Typography>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, mb: 1 }}>
            <Typography sx={{ color: '#aaa', fontSize: { xs: '0.82rem', md: '0.825rem' } }}>
              964 Worthington Drive
            </Typography>
            <Typography sx={{ color: '#aaa', fontSize: { xs: '0.82rem', md: '0.825rem' }, mb: 0.5 }}>
              Dubai, UAE
            </Typography>
            <Typography
              sx={{
                color: '#aaa',
                fontSize: { xs: '0.82rem', md: '0.825rem' },
                cursor: 'pointer',
                '&:hover': { color: '#F5C518' },
                transition: 'color 0.2s',
              }}
            >
              dubairealty@mail.com
            </Typography>
          </Box>

          {/* Book a consultation button */}
          <Button
            variant="contained"
            disableElevation
            sx={{
              bgcolor: '#F5C518',
              color: '#1a1a1a',
              fontWeight: 700,
              borderRadius: 0,
              mt: { xs: 2, md: 3 },
              px: 3,
              py: 1.2,
              fontSize: { xs: '0.82rem', md: '0.875rem' },
              textTransform: 'none',
              width: { xs: '100%', sm: 'auto' },
              whiteSpace: 'nowrap',
              '&:hover': { bgcolor: '#e0b400' },
            }}
          >
            Book a consultation
          </Button>
        </Box>
      </Box>

      {/* ── Bottom: copyright + social icons ── */}
      <Box
        sx={{
          px: { xs: 2, sm: 4, md: 6, lg: 10 },
          pt: { xs: 3, md: 4 },
          mt: { xs: 2, sm: 0 },
          borderTop: '1px solid #222',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: { xs: 2, sm: 1 },
        }}
      >
        <Typography sx={{ color: '#555', fontSize: { xs: '0.75rem', md: '0.8rem' } }}>
          Copyright © 2022 Dubai Realty
        </Typography>

        <Box sx={{ display: 'flex', gap: { xs: 2, md: 2.5 }, alignItems: 'center' }}>
          {[FacebookIcon, TwitterIcon, YouTubeIcon, InstagramIcon, LinkedInIcon].map(
            (Icon, i) => (
              <Icon
                key={i}
                sx={{
                  color: '#555',
                  fontSize: { xs: '1.15rem', md: '1.3rem' },
                  cursor: 'pointer',
                  transition: 'color 0.2s',
                  '&:hover': { color: '#F5C518' },
                }}
              />
            )
          )}
        </Box>
      </Box>
    </Box>
  )
}
