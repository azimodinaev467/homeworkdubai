import { useState } from 'react'
import { Box, Typography, InputBase, Button } from '@mui/material'
import cityBg from '../assets/9b3f1bcf4b1d53a45df0ba8927669d4f4eba34e7.png'

export default function ContactSection() {
  const [email, setEmail] = useState('')

  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        height: { xs: 220, sm: 280, md: 340 },
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Background city image */}
      <Box
        component="img"
        src={cityBg}
        alt="Dubai city"
        sx={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
        }}
      />

      {/* Yellow overlay */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          bgcolor: 'rgba(245, 197, 24, 0.88)',
        }}
      />

      {/* Content */}
      <Box
        sx={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          px: { xs: 2, sm: 4 },
          width: '100%',
          maxWidth: { xs: '100%', sm: 560, md: 640 },
          mx: 'auto',
        }}
      >
        <Typography
          sx={{
            color: '#1a1a1a',
            fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.9rem' },
            mb: 0.5,
            fontWeight: 400,
          }}
        >
          Do you have any questions?
        </Typography>

        <Typography
          variant="h2"
          sx={{
            color: '#1a1a1a',
            fontWeight: 900,
            fontSize: { xs: '2.4rem', sm: '3.5rem', md: '4.5rem' },
            lineHeight: 1.1,
            mb: { xs: 2.5, md: 3 },
            letterSpacing: '-0.02em',
          }}
        >
          Contact us
        </Typography>

        {/* Email row */}
        <Box
          sx={{
            display: 'flex',
            maxWidth: { xs: '100%', sm: 440 },
            mx: 'auto',
            height: { xs: 44, md: 50 },
            boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
          }}
        >
          <InputBase
            placeholder="Enter your mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            sx={{
              flex: 1,
              bgcolor: '#fff',
              px: { xs: 1.5, md: 2 },
              fontSize: { xs: '0.82rem', md: '0.9rem' },
              color: '#333',
            }}
          />
          <Button
            variant="contained"
            disableElevation
            sx={{
              bgcolor: '#1a1a1a',
              color: '#fff',
              borderRadius: 0,
              px: { xs: 2.5, md: 3.5 },
              fontSize: { xs: '0.82rem', md: '0.9rem' },
              fontWeight: 600,
              textTransform: 'none',
              flexShrink: 0,
              '&:hover': { bgcolor: '#333' },
            }}
          >
            Send
          </Button>
        </Box>
      </Box>
    </Box>
  )
}
