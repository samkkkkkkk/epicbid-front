import { useEffect } from 'react';
import { Link, useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import useAuth from '@/hooks/useAuth';
import { getMe } from '@/service/api/auth-api';
import './Header.css';

const Header = () => {
  const { isAuthenticated, removeToken, user, setUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const saleType = searchParams.get('saleType');

  useEffect(() => {
    if (isAuthenticated && !user) {
      getMe()
        .then((data) => setUser(data))
        .catch(() => {
          removeToken();
        });
    }
  }, [isAuthenticated, user, setUser, removeToken]);

  const handleLogout = () => {
    removeToken();
    navigate('/login');
  };

  const isRouteActive = (targetSaleType: string | null) => {
    if (!location.pathname.startsWith('/products')) return false;
    return saleType === targetSaleType;
  };

  return (
    <header className="header-container">
      <div className="header-content">
        <Link to="/" className="header-logo">
          EpicBid
        </Link>
        <div className="header-categories">
          <Link to="/products" className={`nav-link ${isRouteActive(null) ? 'active' : ''}`}>전체도서</Link>
          <Link to="/products?saleType=NORMAL" className={`nav-link ${isRouteActive('NORMAL') ? 'active' : ''}`}>일반도서</Link>
          <Link to="/products?saleType=USED" className={`nav-link ${isRouteActive('USED') ? 'active' : ''}`}>중고도서</Link>
          <Link to="/products?saleType=AUCTION" className={`nav-link ${isRouteActive('AUCTION') ? 'active' : ''}`}>경매도서</Link>
        </div>
        <nav className="header-nav">
          {isAuthenticated ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Link to="/products/new" className="nav-link" style={{ fontSize: '0.875rem', backgroundColor: '#e0f2fe', color: '#0369a1', padding: '0.4rem 0.8rem', borderRadius: '4px', fontWeight: 'bold' }}>상품 등록하기</Link>
              {user && <span className="nav-user-info">{user.email}님</span>}
              <Link to="/me" className="nav-link">마이페이지</Link>
              <button onClick={handleLogout} className="nav-button">로그아웃</button>
            </div>
          ) : (
            <>
              <Link to="/login" className="nav-link">로그인</Link>
              <Link to="/signup" className="nav-button nav-button-primary">회원가입</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
