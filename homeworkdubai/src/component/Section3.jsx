import { Box, Typography, useMediaQuery, useTheme } from '@mui/material'
import PlayArrowIcon from '@mui/icons-material/PlayArrow'
import bannerImg   from '../assets/1f00868824090e23d6d453d1eac2912c35acf99b.png'
import interiorImg from '../assets/4540f72f1ec6d47de4c5e3c08501f44c1e4c0958.jpg'
import diningImg   from '../assets/512ba03689f659ab6b4aa1c4ecd95fec35f59822.jpg'

export default function Section3() {
  const theme    = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))

  return (
    <Box sx={{ bgcolor: '#1a1a1a', pb: { xs: 6, md: 8 } }}>

      {/* ── 1. Full-width banner with play button ── */}
      <Box
        sx={{
          position: 'relative',
          width: '100%',
          height: { xs: 220, sm: 320, md: 420, lg: 500 },
          overflow: 'hidden',
          cursor: 'pointer',
          '&:hover .play-btn': { transform: 'translate(-50%, -50%) scale(1.1)' },
        }}
      >
        <Box
          component="img"
          src={bannerImg}
          alt="Dubai Marina balcony"
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            transition: 'transform 0.4s ease',
            '&:hover': { transform: 'scale(1.03)' },
          }}
        />
        {/* dark overlay */}
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            bgcolor: 'rgba(0,0,0,0.25)',
          }}
        />
        {/* Play button */}
        <Box
          className="play-btn"
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: { xs: 54, md: 70 },
            height: { xs: 54, md: 70 },
            borderRadius: '50%',
            bgcolor: '#F5C518',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'transform 0.3s ease',
            boxShadow: '0 0 0 12px rgba(245,197,24,0.2)',
          }}
        >
          <PlayArrowIcon sx={{ color: '#1a1a1a', fontSize: { xs: '1.8rem', md: '2.2rem' }, ml: 0.5 }} />
        </Box>
      </Box>

      {/* ── 2. Quote block ── */}
      <Box sx={{ px: { xs: 2, sm: 4, md: 6, lg: 10 }, py: { xs: 4, md: 6 } }}>
        <Box
          sx={{
            border: '1px solid #c6d91bff',
            p: { xs: 3, md: 5 },
            maxWidth: { xs: '100%', md: '80%', lg: '70%' },
            mx: 'auto',
          }}
        >
          <Typography
            sx={{
              color: '#fff',
              fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' },
              fontStyle: 'italic',
              lineHeight: 1.8,
            }}
          >
            "Don't limit yourself. Many people limit themselves to what they think
            they can do. You can go as far as your mind lets you. What you believe,
            remember, you can achieve."
            {' '}
            <Box component="span" sx={{ color: '#F5C518', fontStyle: 'normal', fontWeight: 600 }}>
              — Mary Kay Ash
            </Box>
          </Typography>
        </Box>
      </Box>
      <Box sx={{ px: { xs: 2, sm: 4, md: 6, lg: 10 }, maxWidth: { lg: '60%' },
mx: { lg: 'auto' }, }}>

        {/* Images row */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
            gap: { xs: 2, md: 3 },
            mb: { xs: 3, md: 4 },
          }}
        >
          <Box
            sx={{
              overflow: 'hidden',
              height: { xs: 200, sm: 240, md: 300 },
              '&:hover img': { transform: 'scale(1.05)' },
            }}
          >
            <Box
              component="img"
              src={interiorImg}
              alt="Luxury interior"
              sx={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'transform 0.4s ease',
              }}
            />
          </Box>
          <Box
            sx={{
              overflow: 'hidden',
              height: { xs: 200, sm: 240, md: 300 },
              '&:hover img': { transform: 'scale(1.05)' },
            }}
          >
            <Box
              component="img"
              src={diningImg}
              alt="Luxury dining room"
              sx={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'transform 0.4s ease',
              }}
            />
          </Box>
        </Box>

        {/* Text columns */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr', md: '1fr 1fr' },
            gap: { xs: 3, md: 6 },
          }}
        >
          <Typography
            sx={{
              color: '#aaa',
              fontSize: { xs: '0.85rem', md: '0.9rem' },
              lineHeight: 1.9,
            }}
          >
            Sed in sem pellentesque, eleifend erat vitae, tincidunt turpis. Pellentesque augue elit,
            rutrum sit amet commodo vel, porta quis purus. Nullam faucibus, odio eu bibendum auctor,
            eros dolor aliquet purus, sit amet pellentesque neque est id tortor. In egestas, erat a
            dapibus dapibus, mi augue ornare lorem, nec pretium ligula purus nec tellus. Aenean a
            scelerisque nisl. Nullam pretium fermentum nunc, feugiat placerat urna rutrum eget.
            Nullam mattis justo consequat risus. Donec imperdiet enim id efficitur pharetra. Nam
            sollicitudin at est eget auctor. Ut sed ante quis nulla tincidunt auctor. Quisque accumsan
            pretium tincidunt. Etiam viverra ultrices est vitae suscipit. Pellentesque elementum purus
            non nisl pharetra consequat. Nunc in venenatis orci.
          </Typography>

          <Typography
            sx={{
              color: '#aaa',
              fontSize: { xs: '0.85rem', md: '0.9rem' },
              lineHeight: 1.9,
            }}
          >
            Vivamus non diam vel lorem efficitur mattis in gravida ante. Ut ullamcorper dapibus ante,
            eu tincidunt orci feugiat vel. Curabitur eget lectus lectus. Pellentesque malesuada, felis
            at accumsan interdum, nisl mi fermentum est, eu suscipit dui lorem a dui. Aliquam rhoncus
            risus in lao vestibulum efficitur. Suspendisse tortor quam, faucibus a lacinia a, bibendum
            vitae quam. Suspen disse et metus et orci rutrum dictum eu eu nibi. Suspendisse blandit in
            diam in rhoncus. Nam volutpat hendrerit enim, sed aliquet quam gravida at. Nullam dictum
            sagittis nisi, eu porta sem mollis eu. Nulla faucibus sed ipsum sed sodales. Curabitur
            varius iaculis felis, in aliquet sem suscipit quis. Ut vulputate, magna ac bibendum
            elementum, nulla magna tincidunt urna, a venenatis dolor arcu sed leo.
          </Typography>
        </Box>
      </Box>

    </Box>
  )
}
