import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import { AppBar, Badge, Box, Button, Toolbar, Typography } from '@mui/material'
import { NavLink } from 'react-router-dom'

const navButtonSx = {
  color: 'inherit',
  '&.active': { backgroundColor: 'rgba(255, 255, 255, 0.18)' },
}

function Header() {
  return (
    <AppBar position="static">
      <Toolbar sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', py: 1 }}>
        <Box sx={{ flexGrow: 1, minWidth: 220 }}>
          <Typography variant="h6" component="h1">React Shop</Typography>
          <Typography variant="body2" sx={{ opacity: 0.85 }}>Учебный интернет-магазин на React</Typography>
        </Box>
        <Button component={NavLink} to="/" end sx={navButtonSx}>Главная</Button>
        <Button component={NavLink} to="/catalog" sx={navButtonSx}>Каталог</Button>
        <Button component={NavLink} to="/order" sx={navButtonSx}>Заявка</Button>
        <Button component={NavLink} to="/cart" sx={navButtonSx} startIcon={<Badge badgeContent={0} color="secondary"><ShoppingCartIcon /></Badge>}>Корзина</Button>
      </Toolbar>
    </AppBar>
  )
}

export default Header
