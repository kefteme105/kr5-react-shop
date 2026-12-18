import { Alert, Button, Paper, Stack, Typography } from '@mui/material'
import { Link } from 'react-router-dom'

function CartPage() {
  return (
    <main className="app-main"><Paper elevation={2} sx={{ p: { xs: 3, sm: 4 } }}><Stack spacing={2}>
      <Typography variant="h4" component="h2">Корзина</Typography>
      <Alert severity="info">На данном этапе корзина является заготовкой. Полноценная логика может быть реализована как самостоятельная доработка КР №5.</Alert>
      <Button component={Link} to="/catalog" variant="contained" sx={{ alignSelf: 'flex-start' }}>Вернуться в каталог</Button>
    </Stack></Paper></main>
  )
}

export default CartPage
