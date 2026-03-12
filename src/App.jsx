import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import CartSlideIn from './components/CartSlideIn';
import WishlistSlideIn from './components/WishlistSlideIn';
import ScrollProgressBar from './components/ScrollProgressBar';
import BackToTop from './components/BackToTop';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { ToastProvider } from './context/ToastContext';
import './index.css';

import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import License from './pages/License';

function App() {
  return (
    <ToastProvider>
      <CartProvider>
        <WishlistProvider>
          <Router>
            <ScrollProgressBar />
            <Navigation />
            <CartSlideIn />
            <WishlistSlideIn />
            <BackToTop />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/license" element={<License />} />
              </Routes>
            </main>
            <Footer />
          </Router>
        </WishlistProvider>
      </CartProvider>
    </ToastProvider>
  );
}

export default App;
