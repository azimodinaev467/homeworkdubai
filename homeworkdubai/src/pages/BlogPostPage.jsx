import { Box, Typography, Chip } from '@mui/material'
import { Link, useParams, useNavigate } from 'react-router-dom'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { blogPosts } from '../data/blogData.js'
import Footer from '../component/Footer.jsx'

export default function BlogPostPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) {
    return (
      <Box
        sx={{
          bgcolor: '#1a1a1a',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 3,
        }}
      >
        <Typography sx={{ color: '#555', fontSize: '1.2rem' }}>Article not found</Typography>
        <Box
          component={Link}
          to="/blog"
          sx={{
            color: '#F5C518',
            textDecoration: 'none',
            fontWeight: 700,
            '&:hover': { textDecoration: 'underline' },
          }}
        >
          ← Back to Blog
        </Box>
      </Box>
    )
  }

  // Related posts (other articles, max 3)
  const related = blogPosts.filter((p) => p.id !== post.id).slice(0, 3)

  return (
    <Box sx={{ bgcolor: '#1a1a1a', minHeight: '100vh' }}>
      <Box sx={{ pt: { xs: '64px', md: '72px' } }}>

        {/* ── Hero image ── */}
        <Box
          sx={{
            width: '100%',
            height: { xs: 260, sm: 380, md: 500 },
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          <Box
            component="img"
            src={post.image}
            alt={post.title}
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
              display: 'block',
            }}
          />
          {/* Dark gradient overlay */}
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, rgba(26,26,26,1) 0%, rgba(26,26,26,0.3) 50%, rgba(26,26,26,0) 100%)',
            }}
          />
        </Box>

        {/* ── Content wrapper ── */}
        <Box
          sx={{
            px: { xs: 2, sm: 4, md: 6, lg: 10 },
            maxWidth: { md: '820px' },
            mx: { md: 'auto' },
            pb: { xs: 6, md: 8 },
          }}
        >
          {/* Back + Breadcrumb */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: { xs: 3, md: 4 }, mb: 3, flexWrap: 'wrap' }}>
            <Box
              onClick={() => navigate('/blog')}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 0.5,
                color: '#F5C518',
                cursor: 'pointer',
                fontSize: '0.82rem',
                fontWeight: 600,
                '&:hover': { opacity: 0.75 },
                transition: 'opacity 0.2s',
              }}
            >
              <ArrowBackIcon sx={{ fontSize: '1rem' }} />
              Back to Blog
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              {[{ label: 'Main', to: '/' }, { label: 'Blog', to: '/blog' }, { label: post.title, to: null }].map(
                (item, i, arr) => (
                  <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    {item.to ? (
                      <Typography
                        component={Link}
                        to={item.to}
                        sx={{ color: '#aaa', fontSize: '0.72rem', textDecoration: 'none', '&:hover': { color: '#F5C518' } }}
                      >
                        {item.label}
                      </Typography>
                    ) : (
                      <Typography sx={{ color: '#fff', fontSize: '0.72rem' }}>{item.label}</Typography>
                    )}
                    {i < arr.length - 1 && (
                      <Typography sx={{ color: '#555', fontSize: '0.75rem' }}>›</Typography>
                    )}
                  </Box>
                )
              )}
            </Box>
          </Box>

          {/* Category + Date */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2, flexWrap: 'wrap' }}>
            <Chip
              label={post.category}
              size="small"
              sx={{
                bgcolor: '#F5C518',
                color: '#1a1a1a',
                fontWeight: 700,
                fontSize: '0.7rem',
                letterSpacing: '0.04em',
                height: 24,
                borderRadius: '4px',
              }}
            />
            <Typography sx={{ color: '#555', fontSize: '0.78rem' }}>{post.date}</Typography>
            <Typography sx={{ color: '#555', fontSize: '0.78rem' }}>By {post.author}</Typography>
          </Box>

          {/* Title */}
          <Typography
            component="h1"
            sx={{
              color: '#fff',
              fontWeight: 800,
              fontSize: { xs: '1.6rem', sm: '2.2rem', md: '2.8rem' },
              lineHeight: 1.2,
              mb: { xs: 3, md: 4 },
            }}
          >
            {post.title}
          </Typography>

          {/* Divider */}
          <Box sx={{ height: '2px', bgcolor: '#F5C518', width: 60, mb: { xs: 3, md: 4 } }} />

          {/* Body text */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {post.body.split('\n\n').map((para, i) => {
              // Check if it's a list
              if (para.startsWith('-') || para.match(/^\d\./)) {
                const lines = para.split('\n')
                return (
                  <Box key={i} sx={{ display: 'flex', flexDirection: 'column', gap: 0.8 }}>
                    {lines.map((line, j) => (
                      <Box key={j} sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
                        <Box
                          sx={{
                            width: 6,
                            height: 6,
                            borderRadius: '50%',
                            bgcolor: '#F5C518',
                            flexShrink: 0,
                            mt: '8px',
                          }}
                        />
                        <Typography
                          sx={{
                            color: '#aaa',
                            fontSize: { xs: '0.85rem', md: '0.9rem' },
                            lineHeight: 1.8,
                          }}
                        >
                          {line.replace(/^[-\d.]\s*/, '')}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                )
              }
              // Check if it's a section heading (short line without period)
              if (para.length < 60 && !para.endsWith('.') && !para.startsWith('-')) {
                return (
                  <Typography
                    key={i}
                    sx={{
                      color: '#fff',
                      fontWeight: 700,
                      fontSize: { xs: '1rem', md: '1.1rem' },
                      mt: 1,
                    }}
                  >
                    {para}
                  </Typography>
                )
              }
              return (
                <Typography
                  key={i}
                  sx={{
                    color: '#aaa',
                    fontSize: { xs: '0.85rem', md: '0.9rem' },
                    lineHeight: 1.9,
                  }}
                >
                  {para}
                </Typography>
              )
            })}
          </Box>

          {/* ── Share / Tags ── */}
          <Box
            sx={{
              mt: { xs: 5, md: 6 },
              pt: 3,
              borderTop: '1px solid #2a2a2a',
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              flexWrap: 'wrap',
            }}
          >
            <Typography sx={{ color: '#555', fontSize: '0.8rem', fontWeight: 600 }}>Tags:</Typography>
            {['Dubai', 'Real Estate', post.category, 'UAE', 'Investment'].map((tag) => (
              <Box
                key={tag}
                sx={{
                  border: '1px solid #333',
                  px: 1.5,
                  py: 0.4,
                  color: '#aaa',
                  fontSize: '0.72rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  '&:hover': { borderColor: '#F5C518', color: '#F5C518' },
                }}
              >
                {tag}
              </Box>
            ))}
          </Box>
        </Box>

        {/* ── Related articles ── */}
        <Box
          sx={{
            px: { xs: 2, sm: 4, md: 6, lg: 10 },
            pb: { xs: 6, md: 8 },
            borderTop: '1px solid #222',
            pt: { xs: 4, md: 6 },
          }}
        >
          <Typography
            sx={{
              color: '#fff',
              fontWeight: 800,
              fontSize: { xs: '1.2rem', md: '1.5rem' },
              mb: { xs: 3, md: 4 },
            }}
          >
            Related{' '}
            <Box component="span" sx={{ color: '#F5C518' }}>Articles</Box>
          </Typography>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' },
              gap: { xs: 2, sm: 2.5, md: 3 },
            }}
          >
            {related.map((rel) => (
              <Box
                key={rel.id}
                component={Link}
                to={`/blog/${rel.slug}`}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  textDecoration: 'none',
                  border: '1px solid #252525',
                  bgcolor: '#1e1e1e',
                  overflow: 'hidden',
                  transition: 'border-color 0.3s, transform 0.3s',
                  '&:hover': { borderColor: '#F5C518', transform: 'translateY(-4px)' },
                  '&:hover .rel-img': { transform: 'scale(1.06)' },
                }}
              >
                <Box sx={{ overflow: 'hidden', height: { xs: 180, md: 200 } }}>
                  <Box
                    className="rel-img"
                    component="img"
                    src={rel.image}
                    alt={rel.title}
                    sx={{
                      width: '100%', height: '100%', objectFit: 'cover',
                      display: 'block', transition: 'transform 0.5s ease',
                    }}
                  />
                </Box>
                <Box sx={{ p: 2 }}>
                  <Typography sx={{ color: '#F5C518', fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', mb: 0.5 }}>
                    {rel.category}
                  </Typography>
                  <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '0.9rem', lineHeight: 1.35, mb: 1 }}>
                    {rel.title}
                  </Typography>
                  <Typography sx={{ color: '#888', fontSize: '0.75rem' }}>{rel.date}</Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      <Footer />
    </Box>
  )
}
