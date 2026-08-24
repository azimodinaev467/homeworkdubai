import { Box, Typography } from '@mui/material'
import sectionImg from '../assets/f45193ec35cb39d4f94bdf44362ca572cfb0ac75.png'

export default function ServicesSection2() {
  return (
    <Box
      sx={{
        bgcolor: '#1a1a1a',
        px: { xs: 2, sm: 4, md: 6, lg: 10 },
        pt: { xs: 5, md: 7 },
        pb: { xs: 6, md: 9 },
      }}
    >
      {/* ── Label ── */}
      <Typography
        sx={{
          color: '#aaa',
          fontSize: { xs: '0.78rem', md: '0.85rem' },
          mb: { xs: 1.5, md: 2 },
        }}
      >
        Service:{' '}
        <Box component="span" sx={{ color: '#F5C518' }}>
          Buying property in Dubai
        </Box>
      </Typography>

      {/* ── Main heading ── */}
      <Typography
        variant="h3"
        sx={{
          color: '#fff',
          fontWeight: 800,
          fontSize: { xs: '1.5rem', sm: '2rem', md: '2.6rem' },
          lineHeight: 1.15,
          mb: { xs: 3, md: 4 },
          maxWidth: 800,
        }}
      >
        Real estate investment in Dubai, UAE
      </Typography>

      {/* ── Text block 1 ── */}
      <Typography
        sx={{
          color: '#aaa',
          fontSize: { xs: '0.82rem', md: '0.875rem' },
          lineHeight: 1.85,
          maxWidth: 680,
          mb: 2,
        }}
      >
        This response is important for our ability to learn from mistakes, but it also
        gives rise to self-criticism, because it is part of the threat-protection system.
        In other words, what keeps us safe can go too far, and keep us too safe. In fact
        it can trigger self-censoring.
      </Typography>

      <Typography
        sx={{
          color: '#aaa',
          fontSize: { xs: '0.82rem', md: '0.875rem' },
          lineHeight: 1.85,
          maxWidth: 680,
          mb: { xs: 4, md: 5 },
        }}
      >
        One touch of a red-hot stove is usually all we need to avoid that kind of discomfort
        in the future. The same is true as we experience the emotional sensation of stress
        from our first instances of social rejection or ridicule. We quickly learn to fear
        and thus automatically avoid potentially stressful situations of all kinds,
        including the most common of all:
      </Typography>

      {/* ── Text block 2 ── */}
      <Typography
        sx={{
          color: '#aaa',
          fontSize: { xs: '0.82rem', md: '0.875rem' },
          lineHeight: 1.85,
          maxWidth: 680,
          mb: 2,
        }}
      >
        This response is important for our ability to learn from mistakes, but it also
        gives rise to self-criticism, because it is part of the threat-protection system.
        In other words, what keeps us safe can go too far, and keep us too safe. In fact
        it can trigger self-censoring.
      </Typography>

      <Typography
        sx={{
          color: '#aaa',
          fontSize: { xs: '0.82rem', md: '0.875rem' },
          lineHeight: 1.85,
          maxWidth: 680,
          mb: { xs: 4, md: 6 },
        }}
      >
        One touch of a red-hot stove is usually all we need to avoid that kind of discomfort
        in the future. The same is true as we experience the emotional sensation of stress
        from our first instances of social rejection or ridicule. We quickly learn to fear
        and thus automatically avoid potentially stressful situations of all kinds,
        including the most common of all:
      </Typography>

      {/* ── Full image: Burj Al Arab ── */}
      <Box
        sx={{
          width: '100%',
          overflow: 'hidden',
          mb: { xs: 4, md: 6 },
          '&:hover img': { transform: 'scale(1.03)' },
        }}
      >
        <Box
          component="img"
          src={sectionImg}
          alt="Burj Al Arab Dubai aerial view"
          sx={{
            width: '100%',
            height: { xs: 220, sm: 340, md: 480, lg: 560 },
            objectFit: 'cover',
            objectPosition: 'center',
            display: 'block',
            transition: 'transform 0.5s ease',
          }}
        />
      </Box>

      {/* ── Methods for Everyone ── */}
      <Typography
        variant="h4"
        sx={{
          color: '#fff',
          fontWeight: 700,
          fontSize: { xs: '1.2rem', sm: '1.5rem', md: '1.8rem' },
          mb: { xs: 2, md: 3 },
          maxWidth: 800,
        }}
      >
        Methods for Everyone
      </Typography>

      <Typography
        sx={{
          color: '#aaa',
          fontSize: { xs: '0.82rem', md: '0.875rem' },
          lineHeight: 1.85,
          maxWidth: 680,
          mb: 2,
        }}
      >
        Everything along the way, to and from, fascinated her: every pebble, ant, stick, leaf,
        blade of grass, and crack in the sidewalk was something to be picked up, looked at,
        tasted, smelled, and shaken. Everything was interesting to her. She knew nothing. I
        knew everything…been there, done that. She was in the moment. I was in the past.
        She was mindful. I was mindless.
      </Typography>

      <Typography
        sx={{
          color: '#aaa',
          fontSize: { xs: '0.82rem', md: '0.875rem' },
          lineHeight: 1.85,
          maxWidth: 680,
          mb: { xs: 4, md: 6 },
        }}
      >
        One touch of a red-hot stove is usually all we need to avoid that kind of discomfort
        in the future. The same is true as we experience the emotional sensation of stress
        from our first instances of social rejection or ridicule. We quickly learn to fear
        and thus automatically avoid potentially stressful situations of all kinds, including
        the most common of all: making mistakes.
      </Typography>

      {/* ── Quote box ── */}
      <Box
        sx={{
          border: '1px solid #333',
          borderLeft: '4px solid #F5C518',
          p: { xs: 3, md: 4 },
          maxWidth: { xs: '100%', sm: 560 },
          display: 'flex',
          gap: { xs: 2, md: 3 },
          alignItems: 'flex-start',
        }}
      >
        {/* Quote icon */}
        <Typography
          sx={{
            color: '#F5C518',
            fontSize: { xs: '2.8rem', md: '3.5rem' },
            lineHeight: 0.75,
            fontFamily: 'Georgia, serif',
            flexShrink: 0,
            mt: '4px',
          }}
        >
          "
        </Typography>

        <Box>
          <Typography
            sx={{
              color: '#ccc',
              fontSize: { xs: '0.85rem', md: '0.95rem' },
              lineHeight: 1.8,
              fontStyle: 'italic',
              mb: 2,
            }}
          >
            Our greatest weakness lies in giving up. The most certain way to succeed is always
            to try just one more time. emotional sensation of stress from our firs
          </Typography>
          <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: { xs: '0.88rem', md: '0.95rem' }, mb: 0.3 }}>
            Paul
          </Typography>
          <Typography sx={{ color: '#F5C518', fontSize: { xs: '0.75rem', md: '0.8rem' } }}>
            Elite Author
          </Typography>
        </Box>
      </Box>
    </Box>
  )
}
