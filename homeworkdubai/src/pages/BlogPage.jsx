import { useState } from 'react'
import { Box, Typography, InputBase } from '@mui/material'
import { Link } from 'react-router-dom'
import SearchIcon from '@mui/icons-material/Search'
import { blogPosts } from '../data/blogData.js'
import Footer from '../component/Footer.jsx'

export default function BlogPage() {
  const [search, setSearch] = useState('')

  const filtered = blogPosts.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <Box sx={{ bgcolor: '#1a1a1a', minHeight: '100vh' }}>
      <Box sx={{ pt: { xs: '64px', md: '72px' } }}>

        {/* ── Header ── */}
        <Box
          sx={{
            px: { xs: 2, sm: 4, md: 6, lg: 10 },
            pt: { xs: 4, md: 5 },
            pb: { xs: 3, md: 4 },
            display: 'flex',
            alignItems: { sm: 'center' },
            justifyContent: 'space-between',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 2,
          }}
        >
          <Typography
            component="h1"
            sx={{
              color: '#fff',
              fontWeight: 800,
              fontSize: { xs: '2rem', sm: '2.8rem', md: '3.2rem' },
              lineHeight: 1.1,
            }}
          >
            Blog
          </Typography>

          {/* Search */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              border: '1px solid #333',
              bgcolor: '#222',
              px: 1.5,
              py: 0.8,
              gap: 1,
              width: { xs: '100%', sm: 240, md: 280 },
              '&:focus-within': { borderColor: '#F5C518' },
              transition: 'border-color 0.2s',
            }}
          >
            <SearchIcon sx={{ color: '#555', fontSize: '1.1rem' }} />
            <InputBase
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              sx={{
                flex: 1,
                color: '#ccc',
                fontSize: { xs: '0.82rem', md: '0.875rem' },
                '& input::placeholder': { color: '#555' },
              }}
            />
          </Box>
        </Box>

        {/* ── Grid ── */}
        <Box
          sx={{
            px: { xs: 2, sm: 4, md: 6, lg: 10 },
            pb: { xs: 6, md: 8 },
          }}
        >
          {filtered.length === 0 ? (
            <Typography sx={{ color: '#555', py: 8, textAlign: 'center' }}>
              No articles found.
            </Typography>
          ) : (
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: {
                  xs: '1fr',
                  sm: '1fr 1fr',
                  md: '1fr 1fr 1fr',
                },
                gap: { xs: 2, sm: 2.5, md: 3 },
              }}
            >
              {filtered.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </Box>
          )}
        </Box>
      </Box>

      <Footer />
    </Box>
  )
}

function BlogCard({ post }) {
  return (
    <Box
      component={Link}
      to={`/blog/${post.slug}`}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        textDecoration: 'none',
        border: '1px solid #252525',
        bgcolor: '#1e1e1e',
        overflow: 'hidden',
        transition: 'border-color 0.3s ease, transform 0.3s ease',
        '&:hover': {
          borderColor: '#F5C518',
          transform: 'translateY(-4px)',
        },
        '&:hover .blog-img': { transform: 'scale(1.06)' },
        '&:hover .learn-more': { color: '#F5C518' },
      }}
    >
      {/* Image */}
      <Box sx={{ overflow: 'hidden', height: { xs: 200, sm: 190, md: 210 } }}>
        <Box
          className="blog-img"
          component="img"
          src={post.image}
          alt={post.title}
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            display: 'block',
            transition: 'transform 0.5s ease',
          }}
        />
      </Box>

      {/* Content */}
      <Box sx={{ p: { xs: 2, md: 2.5 }, display: 'flex', flexDirection: 'column', flex: 1 }}>
        {/* Category + date */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
          <Typography
            sx={{
              color: '#F5C518',
              fontSize: '0.68rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
            }}
          >
            {post.category}
          </Typography>
          <Box sx={{ width: 3, height: 3, borderRadius: '50%', bgcolor: '#444' }} />
          <Typography sx={{ color: '#555', fontSize: '0.68rem' }}>{post.date}</Typography>
        </Box>

        {/* Title */}
        <Typography
          sx={{
            color: '#fff',
            fontWeight: 700,
            fontSize: { xs: '0.95rem', md: '1rem' },
            lineHeight: 1.35,
            mb: 1,
          }}
        >
          {post.title}
        </Typography>

        {/* Excerpt */}
        <Typography
          sx={{
            color: '#888',
            fontSize: { xs: '0.78rem', md: '0.82rem' },
            lineHeight: 1.7,
            mb: 2,
            flex: 1,
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {post.excerpt}
        </Typography>

        {/* Learn more */}
        <Box
          className="learn-more"
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 0.5,
            color: '#ccc',
            fontSize: { xs: '0.78rem', md: '0.82rem' },
            fontWeight: 600,
            transition: 'color 0.2s',
          }}
        >
          Learn more
          <Box component="span" sx={{ fontSize: '1rem' }}>›</Box>
        </Box>
      </Box>
    </Box>
  )
}
