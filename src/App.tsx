import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import SignupPage from '@/pages/auth/SignupPage';
import LoginPage from '@/pages/auth/LoginPage';
import MyPage from '@/pages/auth/MyPage';
import ProtectedRoute from '@/components/ProtectedRoute';
import ProductListPage from '@/pages/product/ProductListPage';
import ProductDetailPage from '@/pages/product/ProductDetailPage';
import UnifiedProductCreatePage from '@/pages/product/UnifiedProductCreatePage';
import Header from '@/components/Header';

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Navigate to="/products" replace />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/products" element={<ProductListPage />} />
        <Route path="/products/new" element={
          <ProtectedRoute>
            <UnifiedProductCreatePage />
          </ProtectedRoute>
        } />
        <Route path="/products/:id" element={<ProductDetailPage />} />
        <Route 
          path="/me" 
          element={
            <ProtectedRoute>
              <MyPage />
            </ProtectedRoute>
          } 
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
