import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  AppBar, Toolbar, Box, Typography, Button, IconButton,
  Drawer, List, ListItem, ListItemText, Menu, MenuItem,
  useMediaQuery, useTheme, Divider,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import CloseIcon from '@mui/icons-material/Close'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Blog', path: '/blog' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
]

const buyItems = [
  { label: 'Category number one', path: '/buy' },
  { label: 'Apartments in Dubai', path: '/buy' },
  { label: 'Category number twenty five', path: '/buy' },
]

export default function Navbar() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'))
  const location = useLocation()

  const [drawerOpen, setDrawerOpen] = useState(false)
  const [buyAnchor, setBuyAnchor] = useState(null)
  const [lang, setLang] = useState('EN')

  const handleBuyOpen = (e) => setBuyAnchor(e.currentTarget)
  const handleBuyClose = () => setBuyAnchor(null)

  return (
    <>
      <AppBar position="static" sx={{ bgcolor: '#1a1a1a', boxShadow: 'none' }}>
        <Toolbar sx={{ px: { xs: 2, md: 4 }, minHeight: { xs: 64, md: 72 } }}>

          {/* LOGO */}
          <Box
            component={Link}
            to="/"
            sx={{
              display: 'flex',
              flexDirection: 'column',
              textDecoration: 'none',
              mr: { xs: 'auto', md: 4 },
              border: '2px solid #F5C518',
              borderRight: 'none',
              borderBottom: 'none',
              pl: 1,
              pb: 0.5,
            }}
          >
            <Typography
              variant="h6"
              sx={{ color: '#fff', fontWeight: 700, lineHeight: 1.1, fontSize: { xs: '1rem', md: '1.25rem' } }}
            >
              DubaiRealty
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: '#aaa', letterSpacing: '0.1em', fontSize: '0.6rem' }}
            >
              Real Estate
            </Typography>
          </Box>

          {/* DESKTOP NAV */}
          {!isMobile && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flex: 1 }}>
              {/* BUY dropdown */}
              <Button
                onClick={handleBuyOpen}
                endIcon={<KeyboardArrowDownIcon />}
                sx={{
                  color: location.pathname === '/buy' ? '#F5C518' : '#fff',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  letterSpacing: '0.08em',
                  '&:hover': { color: '#F5C518' },
                }}
              >
                BUY
              </Button>
              <Menu
                anchorEl={buyAnchor}
                open={Boolean(buyAnchor)}
                onClose={handleBuyClose}
                PaperProps={{
                  sx: {
                    bgcolor: '#fff',
                    borderRadius: 0,
                    mt: 1,
                    minWidth: 220,
                  },
                }}
              >
                {buyItems.map((item) => (
                  <MenuItem
                    key={item.label}
                    component={Link}
                    to={item.path}
                    onClick={handleBuyClose}
                    sx={{
                      color: '#1a1a1a',
                      fontSize: '0.85rem',
                      '&:hover': { bgcolor: '#F5C518' },
                      '&.Mui-selected': { bgcolor: '#F5C518' },
                    }}
                  >
                    {item.label}
                  </MenuItem>
                ))}
              </Menu>

              {navLinks.map((link) => (
                <Button
                  key={link.path}
                  component={Link}
                  to={link.path}
                  sx={{
                    color: location.pathname === link.path ? '#F5C518' : '#fff',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    letterSpacing: '0.08em',
                    '&:hover': { color: '#F5C518' },
                  }}
                >
                  {link.label}
                </Button>
              ))}

              <Box sx={{ flex: 1 }} />

              {/* Book a consultation */}
              <Button
                variant="contained"
                component={Link}
                to="/contact"
                sx={{
                  bgcolor: '#F5C518',
                  color: '#1a1a1a',
                  px: 3,
                  py: 1,
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  '&:hover': { bgcolor: '#d4a800' },
                  display: isTablet ? 'flex' : 'flex',
                }}
              >
                Book a consultation
              </Button>

              {/* Lang switcher — hidden on tablet */}
              {!isTablet && (
                <Box sx={{ display: 'flex', gap: 0.5, mx: 2 }}>
                  {['EN', 'RU'].map((l) => (
                    <Button
                      key={l}
                      onClick={() => setLang(l)}
                      sx={{
                        color: lang === l ? '#F5C518' : '#aaa',
                        minWidth: 0,
                        p: 0.5,
                        fontWeight: 600,
                        fontSize: '0.8rem',
                      }}
                    >
                      {l}
                    </Button>
                  ))}
                </Box>
              )}

              {/* Phone — hidden on tablet */}
              {!isTablet && (
                <Typography sx={{ color: '#fff', fontSize: '0.9rem', whiteSpace: 'nowrap' }}>
                  +7 (212) 674-25-10
                </Typography>
              )}
            </Box>
          )}

          {/* TABLET — show Book + burger */}
          {isTablet && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Button
                variant="contained"
                component={Link}
                to="/contact"
                sx={{
                  bgcolor: '#F5C518',
                  color: '#1a1a1a',
                  px: 2.5,
                  fontWeight: 700,
                  fontSize: '0.75rem',
                  '&:hover': { bgcolor: '#d4a800' },
                }}
              >
                Book a consultation
              </Button>
              <Box sx={{ display: 'flex', gap: 0.5 }}>
                {['EN', 'RU'].map((l) => (
                  <Button
                    key={l}
                    onClick={() => setLang(l)}
                    sx={{ color: lang === l ? '#F5C518' : '#aaa', minWidth: 0, p: 0.5, fontWeight: 600, fontSize: '0.8rem' }}
                  >
                    {l}
                  </Button>
                ))}
              </Box>
              <Typography sx={{ color: '#fff', fontSize: '0.85rem', whiteSpace: 'nowrap' }}>
                +7 (212) 674-25-10
              </Typography>
              <IconButton onClick={() => setDrawerOpen(true)} sx={{ color: '#fff' }}>
                <MenuIcon />
              </IconButton>
            </Box>
          )}

          {/* MOBILE — burger only */}
          {isMobile && !isTablet && (
            <IconButton onClick={() => setDrawerOpen(true)} sx={{ color: '#fff' }}>
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      {/* MOBILE / TABLET DRAWER */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{ sx: { bgcolor: '#1a1a1a', width: 280 } }}
      >
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'flex-end' }}>
          <IconButton onClick={() => setDrawerOpen(false)} sx={{ color: '#fff' }}>
            <CloseIcon />
          </IconButton>
        </Box>
        <Divider sx={{ borderColor: '#333' }} />
        <List>
          <ListItem
            component={Link}
            to="/buy"
            onClick={() => setDrawerOpen(false)}
            sx={{ color: '#fff', textDecoration: 'none', '&:hover': { color: '#F5C518' } }}
          >
            <ListItemText primary="BUY" primaryTypographyProps={{ fontWeight: 700, letterSpacing: '0.1em' }} />
          </ListItem>
          {navLinks.map((link) => (
            <ListItem
              key={link.path}
              component={Link}
              to={link.path}
              onClick={() => setDrawerOpen(false)}
              sx={{ color: '#fff', textDecoration: 'none', '&:hover': { color: '#F5C518' } }}
            >
              <ListItemText
                primary={link.label.toUpperCase()}
                primaryTypographyProps={{ fontWeight: 700, letterSpacing: '0.1em' }}
              />
            </ListItem>
          ))}
          <Divider sx={{ borderColor: '#333', my: 1 }} />
          <ListItem>
            <Button
              variant="contained"
              component={Link}
              to="/contact"
              fullWidth
              onClick={() => setDrawerOpen(false)}
              sx={{ bgcolor: '#F5C518', color: '#1a1a1a', fontWeight: 700, '&:hover': { bgcolor: '#d4a800' } }}
            >
              Book a consultation
            </Button>
          </ListItem>
          <ListItem>
            <Box sx={{ display: 'flex', gap: 1 }}>
              {['EN', 'RU'].map((l) => (
                <Button
                  key={l}
                  onClick={() => setLang(l)}
                  sx={{ color: lang === l ? '#F5C518' : '#aaa', fontWeight: 600 }}
                >
                  {l}
                </Button>
              ))}
            </Box>
          </ListItem>
          <ListItem>
            <Typography sx={{ color: '#aaa', fontSize: '0.9rem' }}>+7 (212) 674-25-10</Typography>
          </ListItem>
        </List>
      </Drawer>
    </>
  )
}
