import { useState } from 'react'
import { Box, Typography } from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'

const faqs = [
  {
    id: 0,
    question: 'The largest and oldest Quotations Page on the Web with about 30 categories',
    answer:
      'Sed in sem pellentesque, eleifend erat vitae, tincidunt turpis. Pellentesque augue elit, rutrum sit amet commodo vel, porta quis purus. Nullam faucibus, odio eu bibendum auctor, eros dolor aliquet purus, sit amet pellentesque neque est id tortor. In egestas, erat a dapibus dapibus, mi augue ornare lorem, nec pretium ligula purus nec tellus. Aenean a scelerisque nisl. Nullam pretium fermentum nunc, feugiat placerat urna rutrum eget. Nullam mattis justo consequat risus. Donec imperdiet enim id efficitur pharetra. Nam sollicitudin at est eget auctor. Ut sed ante quis nulla tincidunt auctor. Quisque accumsan pretium tincidunt. Etiam viverra ultrices est vitae suscipit. Pellentesque elementum purus non nisl pharetra consequat.',
  },
  {
    id: 1,
    question: 'A huge collection of inspirational quotes, thoughts of greatest minds in history',
    answer: null,
  },
  {
    id: 2,
    question: 'Quotations from the great works of literature',
    answer: null,
  },
  {
    id: 3,
    question: 'Read quotes and sayings from famous people in history',
    answer: null,
  },
  {
    id: 4,
    question: 'Collected quotes from Albert Einstein',
    answer: null,
  },
]

export default function FAQSection() {
  const [openId, setOpenId] = useState(0)

  const toggle = (id) => setOpenId(openId === id ? null : id)

  return (
    <Box
      sx={{
        bgcolor: '#1a1a1a',
        px: { xs: 2, sm: 4, md: 6, lg: 10 },
        pt: { xs: 5, md: 7 },
        pb: { xs: 6, md: 8 },
      }}
    >
      <Typography
        variant="h4"
        sx={{
          color: '#fff',
          fontWeight: 700,
          fontSize: { xs: '1.8rem', sm: '2.2rem', md: '2.5rem' },
          mb: { xs: 3, md: 4 },
        }}
      >
        FAQ
      </Typography>

      {faqs.map((faq) => {
        const isOpen = openId === faq.id

        return (
          <Box key={faq.id}>
            {/* Divider */}
            <Box sx={{ height: '1px', bgcolor: '#333' }} />

            {/* Question row */}
            <Box
              onClick={() => toggle(faq.id)}
              sx={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: 2,
                py: { xs: 2, md: 2.5 },
                cursor: 'pointer',
                '&:hover .faq-q': { color: '#F5C518' },
              }}
            >
              <Typography
                className="faq-q"
                sx={{
                  color: isOpen ? '#fff' : '#aaa',
                  fontSize: { xs: '0.88rem', sm: '0.95rem', md: '1rem' },
                  lineHeight: 1.5,
                  transition: 'color 0.2s',
                  flex: 1,
                }}
              >
                {faq.question}
              </Typography>

              <Box
                sx={{
                  flexShrink: 0,
                  width: { xs: 24, md: 28 },
                  height: { xs: 24, md: 28 },
                  border: '1px solid #444',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mt: '2px',
                  transition: 'border-color 0.2s',
                  ...(isOpen && { borderColor: '#F5C518' }),
                }}
              >
                {isOpen
                  ? <RemoveIcon sx={{ color: '#F5C518', fontSize: '1rem' }} />
                  : <AddIcon sx={{ color: '#aaa', fontSize: '1rem' }} />}
              </Box>
            </Box>

            {/* Answer */}
            {isOpen && faq.answer && (
              <Box sx={{ pb: { xs: 2, md: 3 }, pl: { xs: 0, md: 0 } }}>
                <Typography
                  sx={{
                    color: '#aaa',
                    fontSize: { xs: '0.82rem', md: '0.875rem' },
                    lineHeight: 1.85,
                    maxWidth: { md: '80%' },
                  }}
                >
                  {faq.answer}
                </Typography>
              </Box>
            )}
          </Box>
        )
      })}

      {/* Bottom divider */}
      <Box sx={{ height: '1px', bgcolor: '#333', mt: 0 }} />
    </Box>
  )
}
