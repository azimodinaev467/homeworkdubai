import { Box, Typography, Button } from '@mui/material'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import poolImg   from '../assets/5b32bfaccdda6359c215f5c609c8bfd48b609f7a.jpg'
import archImg   from '../assets/a7b93cdd5a954affc4b895a48e6cf9024c619c68.jpg'

export default function ArticlesSection() {
  return (
    <Box
      sx={{
        bgcolor: '#1a1a1a',
        px: { xs: 2, sm: 4, md: 6, lg: 10 },
        pt: { xs: 5, md: 7 },
        pb: { xs: 6, md: 8 },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          mb: { xs: 3, md: 4 },
          flexWrap: 'wrap',
          gap: 1,
        }}
      >
        <Typography
          variant="h4"
          sx={{
            color: '#fff',
            fontWeight: 700,
            fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem' },
          }}
        >
          Useful articles
        </Typography>

        <Button
          endIcon={<ChevronRightIcon />}
          sx={{
            color: '#aaa',
            fontSize: { xs: '0.8rem', md: '0.875rem' },
            p: 0,
            '&:hover': { color: '#F5C518' },
            textTransform: 'none',
          }}
        >
          View all articles
        </Button>
      </Box>

      {/* ── Cards grid ── */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: '1fr 1fr',
            md: '1fr 1fr 1fr',
          },
          gap: { xs: 2, sm: 2, md: 2 },
        }}
      >
        {/* Card 1: Image (pool) */}
        <Box
          sx={{
            position: 'relative',
            overflow: 'hidden',
            height: { xs: 220, sm: 260, md: 300 },
            cursor: 'pointer',
            '&:hover img': { transform: 'scale(1.05)' },
          }}
        >
          <Box
            component="img"
            src={poolImg}
            alt="Discover Architecture"
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
              transition: 'transform 0.4s ease',
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.05) 60%)',
            }}
          />
          <Typography
            sx={{
              position: 'absolute',
              bottom: 16,
              left: 16,
              color: '#fff',
              fontWeight: 700,
              fontSize: { xs: '0.95rem', md: '1.05rem' },
              zIndex: 2,
            }}
          >
            Discover Architecture
          </Typography>
        </Box>

        {/* Card 2: Text card */}
        <Box
          sx={{
            border: '1px solid #333',
            p: { xs: 2.5, md: 3 },
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            minHeight: { xs: 'auto', md: 300 },
            transition: 'border-color 0.3s',
            '&:hover': { borderColor: '#F5C518' },
          }}
        >
          <Box>
            <Typography sx={{ color: '#aaa', fontSize: { xs: '0.75rem', md: '0.8rem' }, mb: 1 }}>
              Jule 03, 2022
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: '#fff',
                fontWeight: 700,
                fontSize: { xs: '1.05rem', md: '1.2rem' },
                mb: 1.5,
              }}
            >
              Discover Architecture
            </Typography>
            <Typography
              sx={{
                color: '#aaa',
                fontSize: { xs: '0.82rem', md: '0.875rem' },
                lineHeight: 1.7,
              }}
            >
              Projects for many large domestic and foreign corporations,
              enterprises in many elds such
            </Typography>
          </Box>

          <Button
            endIcon={<ChevronRightIcon />}
            sx={{
              color: '#F5C518',
              p: 0,
              mt: 2,
              fontSize: { xs: '0.82rem', md: '0.875rem' },
              justifyContent: 'flex-start',
              textTransform: 'none',
              fontWeight: 600,
              '&:hover': { opacity: 0.75 },
            }}
          >
            Learn more
          </Button>
        </Box>

        {/* Card 3: Image (architecture) */}
        <Box
          sx={{
            position: 'relative',
            overflow: 'hidden',
            height: { xs: 220, sm: 260, md: 300 },
            cursor: 'pointer',
            gridColumn: { xs: '1', sm: '1 / -1', md: 'auto' },
            '&:hover img': { transform: 'scale(1.05)' },
          }}
        >
          <Box
            component="img"
            src={archImg}
            alt="Discover Architecture"
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
              transition: 'transform 0.4s ease',
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.05) 60%)',
            }}
          />
          <Typography
            sx={{
              position: 'absolute',
              bottom: 16,
              left: 16,
              color: '#fff',
              fontWeight: 700,
              fontSize: { xs: '0.95rem', md: '1.05rem' },
              zIndex: 2,
            }}
          >
            Discover Architecture
          </Typography>
        </Box>
      </Box>
    </Box>
  )
}
