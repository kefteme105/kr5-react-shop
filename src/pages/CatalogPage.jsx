import { Alert, Box, Button, CircularProgress, Stack, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import { getProducts } from '../api/productsApi.js'
import CatalogControls from '../components/CatalogControls.jsx'
import ProductList from '../components/ProductList.jsx'
import { getPreparedProducts } from '../utils/productUtils.js'

const ADDED_COUNT_STORAGE_KEY = 'kr5-react-shop-added-count'

function CatalogPage() {
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortType, setSortType] = useState('default')
  const [addedCount, setAddedCount] = useState(() => Number(localStorage.getItem(ADDED_COUNT_STORAGE_KEY)) || 0)
  const visibleProducts = getPreparedProducts(products, searchQuery, selectedCategory, sortType)

  useEffect(() => {
    const controller = new AbortController()
    async function loadProducts() {
      try {
        setIsLoading(true)
        setError('')
        setProducts(await getProducts({ signal: controller.signal }))
      } catch (requestError) {
        if (requestError.name === 'AbortError') return
        setError(requestError.message || 'Не удалось загрузить товары.')
      } finally {
        if (!controller.signal.aborted) setIsLoading(false)
      }
    }
    loadProducts()
    return () => controller.abort()
  }, [reloadKey])

  useEffect(() => {
    localStorage.setItem(ADDED_COUNT_STORAGE_KEY, String(addedCount))
  }, [addedCount])

  function handleAddToCart(product) {
    console.log(`Товар добавлен: ${product.title}`)
    setAddedCount((previousCount) => previousCount + 1)
  }

  if (isLoading) {
    return <main className="app-main"><Box sx={{ display: 'grid', placeItems: 'center', minHeight: 240 }}><CircularProgress /><Typography sx={{ mt: 2 }}>Загрузка товаров...</Typography></Box></main>
  }

  if (error) {
    return <main className="app-main"><Stack spacing={2}><Alert severity="error">Не удалось загрузить каталог: {error}</Alert><Button variant="contained" type="button" onClick={() => setReloadKey((key) => key + 1)}>Попробовать снова</Button></Stack></main>
  }

  return (
    <main className="app-main">
      <Stack spacing={3}>
        <Box><Typography variant="h4" component="h2" gutterBottom>Каталог товаров</Typography><Typography>Найдено товаров: <strong>{visibleProducts.length}</strong></Typography><Typography>Добавлено товаров: <strong>{addedCount}</strong></Typography></Box>
        <CatalogControls searchQuery={searchQuery} selectedCategory={selectedCategory} sortType={sortType} onSearchChange={setSearchQuery} onCategoryChange={setSelectedCategory} onSortChange={setSortType} />
        <ProductList products={visibleProducts} onAddToCart={handleAddToCart} />
      </Stack>
    </main>
  )
}

export default CatalogPage
