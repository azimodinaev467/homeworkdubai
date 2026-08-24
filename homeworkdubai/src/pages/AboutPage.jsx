import { Box, Typography } from '@mui/material'

export default function AboutPage() {
  return (
    <Box sx={{ bgcolor: '#1a1a1a', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Typography sx={{ color: '#555', fontSize: '1rem' }}>About Page</Typography>
    </Box>
  )
}
