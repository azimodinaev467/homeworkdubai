import { Box, Typography } from '@mui/material'
import img1 from '../assets/9b3f1bcf4b1d53a45df0ba8927669d4f4eba34e7.png'
import img2 from '../assets/a7b93cdd5a954affc4b895a48e6cf9024c619c68.jpg'
import img3 from '../assets/ad7c0e3a36884bc035bd6453a12f67bf2fea1355.jpg'
import img4 from '../assets/ff2c8cdca5ebb94043f468b94619e37696773c36.jpg'

const stats = [
  { number: '20', label: 'YEARS\nWORKING' },
  { number: '7', label: 'TALENTED\nMANAGERS' },
  { number: '100', plus: true, label: 'COMPLETELY\nPROJECTS' },
]

const bullets = [
  'Everything along the way, to and from, fascinated her: every pebble, ant, leaf, blade of grass, and crack in the sidewalk was something to be picked up, looked at, tasted, smelled, and shaken.',
  'Everything was interesting to her. She knew nothing. I knew everything…been there, done that. She was in the moment. I was in the past. She was mindful. I was mindless.',
  'One touch of a red-hot stove is usually all we need to avoid that kind of discomfort in the future. The same is true as we experience the emotional sensation of stress from our first instances of social rejection or ridicule.',
  'We quickly learn to fear and thus automatically avoid potentially stressful situations of all kinds, including the most common of all: making mistakes.',
]

export default function ServicesSection3() {
  return (
    <Box sx={{ bgcolor: '#1a1a1a', pb: { xs: 6, md: 9 } }}>

      {/* Desktop wrapper: centers and narrows content to ~60% */}
      <Box
        sx={{
          mx: { md: 'auto' },
          maxWidth: { xs: '100%', md: '62%' },
          px: { xs: 0, md: 0 },
        }}
      >

        {/* ── 2×2 Image grid ── */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
            gridTemplateRows: { sm: 'auto auto' },
            gap: '4px',
            mb: { xs: 5, md: 7 },
          }}
        >
          {[img1, img2, img3, img4].map((src, i) => (
            <Box
              key={i}
              sx={{
                overflow: 'hidden',
                height: { xs: 200, sm: 240, md: 300 },
                '&:hover img': { transform: 'scale(1.05)' },
              }}
            >
              <Box
                component="img"
                src={src}
                alt={`Dubai ${i + 1}`}
                sx={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center',
                  display: 'block',
                  transition: 'transform 0.45s ease',
                }}
              />
            </Box>
          ))}
        </Box>

        {/* ── Stats ── */}
        <Box
          sx={{
            px: { xs: 2, sm: 4, md: 6, lg: 10 },
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: { xs: 3, sm: 6, md: 10 },
            mb: { xs: 5, md: 7 },
            alignItems: { xs: 'flex-start', sm: 'center' },
          }}
        >
          {stats.map((s, i) => (
            <Box key={i} sx={{ display: 'flex', alignItems: 'baseline', gap: 1.5 }}>
              <Typography
                sx={{
                  color: '#F5C518',
                  fontWeight: 900,
                  fontSize: { xs: '2.4rem', sm: '2.8rem', md: '3.2rem' },
                  lineHeight: 1,
                }}
              >
                {s.number}
                {s.plus && (
                  <Box component="span" sx={{ fontSize: '1.5rem', ml: 0.3 }}>+</Box>
                )}
              </Typography>
              <Typography
                sx={{
                  color: '#aaa',
                  fontSize: { xs: '0.65rem', md: '0.7rem' },
                  lineHeight: 1.4,
                  whiteSpace: 'pre-line',
                  fontWeight: 600,
                  letterSpacing: '0.05em',
                }}
              >
                {s.label}
              </Typography>
            </Box>
          ))}
        </Box>

        {/* ── Text content ── */}
        <Box sx={{ px: { xs: 2, sm: 4, md: 6, lg: 10 } }}>

          {/* Challenge */}
          <Typography
            variant="h5"
            sx={{
              color: '#fff',
              fontWeight: 700,
              fontSize: { xs: '1.15rem', md: '1.35rem' },
              mb: { xs: 1.5, md: 2 },
            }}
          >
            Challenge
          </Typography>
          <Typography
            sx={{
              color: '#aaa',
              fontSize: { xs: '0.82rem', md: '0.875rem' },
              lineHeight: 1.85,
              maxWidth: 680,
              mb: { xs: 3.5, md: 5 },
            }}
          >
            To and from, fascinated her: every pebble, ant, stick, leaf, blade of grass, and crack in
            the sidewalk was something to be picked up, looked at, tasted, smelled, and shaken.
            Everything was interesting to her. She knew nothing. I knew everything…been there, done
            that. She was in the moment. I was in the past. She was mindful. I was mindless.
          </Typography>

          {/* Everything along the way */}
          <Typography
            variant="h5"
            sx={{
              color: '#fff',
              fontWeight: 700,
              fontSize: { xs: '1.1rem', md: '1.25rem' },
              mb: { xs: 1.5, md: 2 },
            }}
          >
            Everything along the way
          </Typography>
          <Typography
            sx={{
              color: '#aaa',
              fontSize: { xs: '0.82rem', md: '0.875rem' },
              lineHeight: 1.85,
              maxWidth: 680,
              mb: { xs: 3, md: 4 },
            }}
          >
            One touch of a red-hot stove is usually all we need to avoid that kind of discomfort in
            the future. The same is true as we experience the emotional sensation of stress from our
            first instances of social rejection or ridicule. We quickly learn to fear and thus
            automatically avoid potentially stressful situations of all kinds, including the most
            common of all: making mistakes.
          </Typography>

          <Box sx={{ height: '1px', bgcolor: '#2a2a2a', maxWidth: 680, mb: { xs: 3, md: 4 } }} />

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 1.5, md: 2 }, maxWidth: 680 }}>
            {bullets.map((item, i) => (
              <Box key={i} sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
                <Box
                  sx={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    bgcolor: '#F5C518',
                    flexShrink: 0,
                    mt: '7px',
                  }}
                />
                <Typography
                  sx={{
                    color: '#aaa',
                    fontSize: { xs: '0.82rem', md: '0.875rem' },
                    lineHeight: 1.8,
                  }}
                >
                  {item}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

      </Box>
    </Box>
  )
}
