import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Layout } from 'antd';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import Header from './components/Header/Header';
import Footer from './components/Footer';
import Welcome from './pages/Welcome';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import Account from './pages/Account';
import Help from './pages/Help';
import CategoryList from './pages/Category';
import ItemDetail from './pages/ItemDetail';
import SearchResults from './pages/Search';
import Order from './pages/Order';
import './App.less';

const { Content } = Layout;

const App: React.FC = () => {
  const location = useLocation();
  const isWelcomePage = location.pathname === '/';

  return (
    <AuthProvider>
      <CartProvider>
        <Layout style={{ minHeight: '100vh' }}>
          {!isWelcomePage && <Header />}
          <Content style={{ paddingTop: isWelcomePage ? 0 : '60px' }}>
            <Routes>
              <Route path="/" element={<Welcome />} />
              <Route path="/home" element={<Home />} />
              <Route path="/category" element={<CategoryList />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/:categoryId" element={<Products />} />
              <Route path="/products/:productId/items" element={<ProductDetail />} />
              <Route path="/items/:itemId" element={<ItemDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/order" element={<Order />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/account" element={<Account />} />
              <Route path="/help" element={<Help />} />
              <Route path="/search/:keyword" element={<SearchResults />} />
            </Routes>
          </Content>
        </Layout>
      </CartProvider>
    </AuthProvider>
  );
};

export default App; 