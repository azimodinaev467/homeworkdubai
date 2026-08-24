import { Box, Typography } from '@mui/material'
import { Link } from 'react-router-dom'
import { YMaps, Map, Placemark, ZoomControl, FullscreenControl } from '@pbe/react-yandex-maps'
import Navbar from '../component/Navbar.jsx'
import Footer from '../component/Footer.jsx'

// Dubai: Jumeirah / Downtown area
const COORDS = [25.197, 55.274]

const InfoRow = ({ label, value, isLink }) => (
  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 0.8, mb: 0.5 }}>
    <Typography
      sx={{ color: '#fff', fontWeight: 700, fontSize: { xs: '0.82rem', sm: '0.85rem' }, whiteSpace: 'nowrap' }}
    >
      {label}
    </Typography>
    <Typography
      sx={{
        color: isLink ? '#F5C518' : '#bbb',
        fontSize: { xs: '0.82rem', sm: '0.85rem' },
        cursor: isLink ? 'pointer' : 'default',
        '&:hover': isLink ? { textDecoration: 'underline' } : {},
      }}
    >
      {value}
    </Typography>
  </Box>
)

export default function ContactPage() {
  return (
    <Box sx={{ bgcolor: '#1a1a1a', minHeight: '100vh' }}>

      {/* ── Page padding top for Navbar ── */}
      <Box sx={{ pt: { xs: '64px', md: '72px' } }}>

        {/* ── Heading + breadcrumb ── */}
        <Box
          sx={{
            px: { xs: 2, sm: 4, md: 6, lg: 10 },
            pt: { xs: 4, md: 5 },
            pb: { xs: 3, md: 4 },
          }}
        >
          {/* Breadcrumb */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flexWrap: 'wrap', mb: 2 }}>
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
                      fontSize: { xs: '0.72rem', md: '0.78rem' },
                      textDecoration: 'none',
                      '&:hover': { color: '#F5C518' },
                    }}
                  >
                    {item.label}
                  </Typography>
                ) : (
                  <Typography sx={{ color: '#fff', fontSize: { xs: '0.72rem', md: '0.78rem' } }}>
                    {item.label}
                  </Typography>
                )}
                {i < arr.length - 1 && (
                  <Typography sx={{ color: '#555', fontSize: '0.75rem' }}>›</Typography>
                )}
              </Box>
            ))}
          </Box>

          {/* Title */}
          <Typography
            component="h1"
            sx={{
              color: '#fff',
              fontWeight: 800,
              fontSize: { xs: '2rem', sm: '2.8rem', md: '3.6rem' },
              lineHeight: 1.1,
            }}
          >
            Contact
          </Typography>
        </Box>

        {/* ── Map section ── */}
        <Box
          sx={{
            position: 'relative',
            width: '100%',
            height: { xs: 520, sm: 560, md: 620 },
            overflow: 'hidden',
          }}
        >
          {/* Yandex Map — full bleed */}
          <Box sx={{ position: 'absolute', inset: 0, zIndex: 0 }}>
            <YMaps>
              <Map
                defaultState={{
                  center: COORDS,
                  zoom: 13,
                  controls: [],
                }}
                style={{ width: '100%', height: '100%' }}
              >
                <ZoomControl options={{ float: 'right' }} />
                <FullscreenControl />
                <Placemark
                  geometry={COORDS}
                  properties={{
                    balloonContentHeader: '<b>DubaiRealty Office</b>',
                    balloonContentBody: '269 King Str, 05th Floor, Utral Hosue Building, Dubai, UAE',
                    hintContent: 'DubaiRealty',
                  }}
                  options={{
                    preset: 'islands#darkOrangeStretchyIcon',
                    iconColor: '#F5C518',
                  }}
                />
              </Map>
            </YMaps>
          </Box>

          {/* ── Dark info card overlay ── */}
          <Box
            sx={{
              position: 'absolute',
              top: { xs: 'auto', sm: '50%' },
              bottom: { xs: 0, sm: 'auto' },
              left: { xs: 0, sm: '5%', md: '6%', lg: '10%' },
              right: { xs: 0, sm: 'auto' },
              transform: { xs: 'none', sm: 'translateY(-50%)' },
              zIndex: 2,
              bgcolor: 'rgba(20,20,20,0.93)',
              backdropFilter: 'blur(4px)',
              p: { xs: 3, sm: 3.5, md: 4 },
              width: { xs: '100%', sm: 300, md: 340 },
              boxShadow: '0 8px 40px rgba(0,0,0,0.5)',
            }}
          >
            {/* City */}
            <Typography
              sx={{
                color: '#fff',
                fontWeight: 800,
                fontSize: { xs: '1.4rem', sm: '1.5rem', md: '1.7rem' },
                mb: 1,
              }}
            >
              Dubai,{' '}
              <Box component="span" sx={{ color: '#F5C518' }}>
                UAE
              </Box>
            </Typography>

            {/* Address */}
            <Typography
              sx={{
                color: '#bbb',
                fontSize: { xs: '0.8rem', md: '0.85rem' },
                lineHeight: 1.6,
                mb: 2.5,
              }}
            >
              269 King Str, 05th Floor, Utral Hosue Building,
              <br />
              Dubai, VIC 3000, UAE.
            </Typography>

            {/* Phone */}
            <Typography
              sx={{
                color: '#fff',
                fontWeight: 700,
                fontSize: { xs: '1.25rem', sm: '1.35rem', md: '1.5rem' },
                mb: 2.5,
                letterSpacing: '0.01em',
              }}
            >
              +99 (0) 344 956 4050
            </Typography>

            <Box sx={{ height: '1px', bgcolor: '#2e2e2e', mb: 2 }} />

            {/* Info rows */}
            <InfoRow label="Email:" value="info@sparch.co" isLink />
            <Box sx={{ mb: 1 }} />
            <InfoRow label="Follow us:" value="" />
            <Box sx={{ mb: 1 }} />
            <InfoRow label="Work Hours:" value="Monday – Friday : 08h00 – 17h30" />
          </Box>
        </Box>
      </Box>

      {/* ── Footer ── */}
      <Footer />
    </Box>
  )
}
