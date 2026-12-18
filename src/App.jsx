import './App.css'
import Header from './components/Header.jsx'
import CatalogPage from './pages/CatalogPage.jsx'
import OrderPage from './pages/OrderPage.jsx'

function App() {
  return (
    <div className="app">
      <Header />
      <CatalogPage />
      <OrderPage />
    </div>
  )
}

export default App
