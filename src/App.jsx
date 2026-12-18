import './App.css'
import Header from './components/Header.jsx'
import ProductList from './components/ProductList.jsx'
import { products } from './data/products.js'

function App() {
  return (
    <>
      <Header />
      <main className="container">
        <section className="catalog" aria-labelledby="catalog-title">
          <h2 id="catalog-title">Каталог товаров</h2>
          <ProductList products={products} />
        </section>
      </main>
    </>
  )
}

export default App
