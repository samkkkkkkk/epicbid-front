import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useProductList } from '@/hooks/product/useProductList';
import './ProductListPage.css';

const ProductListPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const saleType = searchParams.get('saleType');
  const [viewMode, setViewMode] = useState<'GRID' | 'LIST'>('GRID');
  
  const { products, isLoading, error } = useProductList(saleType);

  const getPageTitle = () => {
    switch (saleType) {
      case 'NORMAL': return '일반 도서';
      case 'USED': return '중고 도서';
      case 'AUCTION': return '경매 도서';
      default: return '전체 도서';
    }
  };

  if (isLoading) {
    return <div className="page-container">상품을 불러오는 중...</div>;
  }

  if (error) {
    return <div className="page-container"><div className="global-error">{error}</div></div>;
  }

  return (
    <div className="product-list-container">
      <div className="list-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 className="auth-title" style={{ margin: 0, textAlign: 'left' }}>{getPageTitle()}</h1>
        <div className="view-toggle">
          <button 
            className={`toggle-btn ${viewMode === 'GRID' ? 'active' : ''}`}
            onClick={() => setViewMode('GRID')}
          >
            격자형
          </button>
          <button 
            className={`toggle-btn ${viewMode === 'LIST' ? 'active' : ''}`}
            onClick={() => setViewMode('LIST')}
          >
            리스트형
          </button>
        </div>
      </div>
      
      <div className={viewMode === 'GRID' ? 'product-grid' : 'product-list-view'}>
        {products.map((item: any) => (
          <div key={item.id || item.productId} className="product-card" onClick={() => navigate(`/products/${item.id || item.productId}`)}>
            <div className="product-info-wrapper">
              <div className="product-title">{item.title}</div>
              <div className="product-author" style={{ marginBottom: '1rem' }}>{item.author}</div>
              <div className="product-price">{Number(item.price).toLocaleString()} 원</div>
              <span className="product-badge" style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem', backgroundColor: 'var(--bg-color)', borderRadius: '4px' }}>
                상태: {item.conditionGrade}
              </span>
            </div>
          </div>
        ))}
        {products.length === 0 && <p style={{ color: 'var(--text-muted)' }}>등록된 상품이 없습니다.</p>}
      </div>
    </div>
  );
};

export default ProductListPage;
