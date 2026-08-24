import { Box, Typography, useMediaQuery, useTheme } from '@mui/material'

const tableRows = [
  { label: 'Real estate advertising',             complete: true,  rental: true  },
  { label: 'Search for tenants',                  complete: true,  rental: true  },
  { label: 'Conclusion of a lease agreement',     complete: true,  rental: true  },
  { label: 'Getting paid',                        complete: true,  rental: false },
  { label: 'Key handover',                        complete: true,  rental: true  },
  { label: 'Payment processing',                  complete: true,  rental: false },
  { label: 'Dealing with repair requests',        complete: true,  rental: false },
  { label: 'DEWA connection (electricity/water)', complete: true,  rental: false },
  { label: 'Registration of the rental agreement Ejari', complete: true, rental: false },
  { label: 'Separate administrator',              complete: true,  rental: false },
  { label: 'Detailed inspection of the object',  complete: true,  rental: false },
  { label: 'Property preparation before arrival', complete: true,  rental: false },
  { label: 'Reporting',                           complete: true,  rental: false },
  { label: 'Repair Deposit Management',           complete: false, rental: true  },
  { label: 'Repair management',                   complete: false, rental: true  },
]

const CheckIcon = () => (
  <Box
    component="span"
    sx={{
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#F5C518',
      fontSize: { xs: '1rem', md: '1.1rem' },
      fontWeight: 700,
    }}
  >
    ✓
  </Box>
)

export default function ServicesSection4() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))

  return (
    <Box
      sx={{
        bgcolor: '#1a1a1a',
        pb: { xs: 6, sm: 8, md: 10 },
        pt: { xs: 4, sm: 6, md: 8 },
        px: { xs: 2, sm: 4, md: 6, lg: 10 },
      }}
    >
      {/* ── Section Heading ── */}
      <Box sx={{ mb: { xs: 3, sm: 4, md: 5 } }}>
        <Typography
          component="h2"
          sx={{
            color: '#fff',
            fontWeight: 800,
            fontSize: { xs: '1.5rem', sm: '2rem', md: '2.5rem' },
            lineHeight: 1.15,
            mb: 1,
          }}
        >
          Package{' '}
          <Box component="span" sx={{ color: '#F5C518' }}>
            Comparison
          </Box>
        </Typography>
        <Typography
          sx={{
            color: '#aaa',
            fontSize: { xs: '0.82rem', sm: '0.9rem', md: '0.95rem' },
            maxWidth: 560,
            lineHeight: 1.75,
          }}
        >
          Choose the management plan that best fits your property needs. Compare our
          Complete&nbsp;Management and Rental&nbsp;Control packages side by side.
        </Typography>
      </Box>

      {/* ── Table wrapper ── */}
      <Box
        sx={{
          overflowX: 'auto',
          /* hide scrollbar but keep functionality on mobile */
          '&::-webkit-scrollbar': { height: 4 },
          '&::-webkit-scrollbar-thumb': { bgcolor: '#333', borderRadius: 2 },
        }}
      >
        <Box
          sx={{
            minWidth: { xs: 380, sm: 480 },
            maxWidth: { md: '72%' },
            mx: { md: 'auto' },
          }}
        >
          {/* ── Header row ── */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '2fr 1fr 1fr', sm: '3fr 1fr 1fr' },
              bgcolor: '#222',
              borderRadius: '4px 4px 0 0',
              overflow: 'hidden',
            }}
          >
            <Box sx={{ p: { xs: '10px 12px', sm: '12px 16px' } }}>
              <Typography
                sx={{
                  color: '#F5C518',
                  fontSize: { xs: '0.7rem', sm: '0.78rem', md: '0.82rem' },
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                }}
              >
                Included in the package
              </Typography>
            </Box>

            {['Complete management', 'Rental control'].map((col) => (
              <Box
                key={col}
                sx={{
                  p: { xs: '10px 6px', sm: '12px 10px' },
                  textAlign: 'center',
                  borderLeft: '1px solid #2e2e2e',
                }}
              >
                <Typography
                  sx={{
                    color: '#fff',
                    fontSize: { xs: '0.65rem', sm: '0.72rem', md: '0.78rem' },
                    fontWeight: 700,
                    letterSpacing: '0.02em',
                    lineHeight: 1.3,
                  }}
                >
                  {isMobile ? col.split(' ').join('\n') : col}
                </Typography>
              </Box>
            ))}
          </Box>

          {/* ── Data rows ── */}
          {tableRows.map((row, i) => (
            <Box
              key={i}
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '2fr 1fr 1fr', sm: '3fr 1fr 1fr' },
                bgcolor: i % 2 === 0 ? '#1e1e1e' : '#1a1a1a',
                borderBottom: '1px solid #252525',
                transition: 'background-color 0.2s ease',
                '&:hover': { bgcolor: '#242424' },
              }}
            >
              {/* Label */}
              <Box
                sx={{
                  p: { xs: '9px 12px', sm: '11px 16px' },
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <Typography
                  sx={{
                    color: '#ccc',
                    fontSize: { xs: '0.72rem', sm: '0.78rem', md: '0.83rem' },
                    lineHeight: 1.4,
                  }}
                >
                  {row.label}
                </Typography>
              </Box>

              {/* Complete management */}
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderLeft: '1px solid #2a2a2a',
                }}
              >
                {row.complete && <CheckIcon />}
              </Box>

              {/* Rental control */}
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderLeft: '1px solid #2a2a2a',
                }}
              >
                {row.rental && <CheckIcon />}
              </Box>
            </Box>
          ))}

          {/* ── Bottom border accent ── */}
          <Box sx={{ height: '3px', bgcolor: '#F5C518', borderRadius: '0 0 2px 2px' }} />
        </Box>
      </Box>
    </Box>
  )
}
