import { Routes, Route, Navigate, Outlet } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import Shop from './pages/Shop'
import About from './pages/About'
import Payment from './pages/Payment'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import { ProductProvider } from './context/ProductContext'
import { OrderProvider } from './context/OrderContext'
import { FavoriteProvider } from './context/FavoriteContext'
import { CartProvider } from './context/CartContext'
function Store() {
  return (
    <ProductProvider>
      <FavoriteProvider>
        <CartProvider>
          <OrderProvider>
            <MainLayout>
              <Outlet />
            </MainLayout>
          </OrderProvider>
        </CartProvider>
      </FavoriteProvider>
    </ProductProvider>
  )
}
export default function App() {
  return (
    <Routes>
      {['login', 'register', 'forgot-password'].map((path) => (
        <Route
          key={path}
          path={'/' + path}
          element={<Navigate replace to="/" />}
        />
      ))}
      <Route element={<Store />}>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/about" element={<About />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
