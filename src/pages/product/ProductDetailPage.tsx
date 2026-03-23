import { useParams } from 'react-router-dom';
import { useProductDetail } from '@/hooks/product/useProductDetail';
import { useBid } from '@/hooks/product/useBid';
import './ProductDetailPage.css';

const ProductDetailPage = () => {
  const { id } = useParams();
  const { product, isLoading: isDetailLoading, error: detailError } = useProductDetail(id);
  const { bidAmount, setBidAmount, isLoading: isBidLoading, error: bidError, successMsg, handleBidSubmit } = useBid(id || '');

  if (isDetailLoading) {
    return <div className="page-container">상세 정보 불러오는 중...</div>;
  }

  if (detailError || !product) {
    return <div className="page-container"><div className="global-error">{detailError || '상품을 찾을 수 없습니다.'}</div></div>;
  }

  return (
    <div className="product-detail-container">
      <div className="detail-card">
        <div className="detail-header">
          <div className="detail-title">{product.title}</div>
          <div className="detail-meta">저자: {product.author} | 출판사: {product.publisher} | 상태: {product.conditionGrade}</div>
        </div>

        <div style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>
          현재 입찰가 / 판매가: <strong style={{color: 'var(--primary)', fontSize: '2.5rem'}}>{Number(product.price).toLocaleString()}</strong> 원
        </div>
        
        <div style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>
          잔여 재고: {product.stock} 개
        </div>

        <div className="bid-section">
          <h3 className="bid-title">입찰하기</h3>
          {successMsg && <div className="success-text">{successMsg}</div>}
          {bidError && <div className="global-error">{bidError}</div>}
          
          <form className="bid-form" onSubmit={handleBidSubmit}>
            <div className="bid-input-group">
              <input
                type="number"
                className="form-input"
                placeholder="입찰 희망 금액 입력 (현재가 이상)"
                value={bidAmount}
                onChange={(e) => setBidAmount(e.target.value)}
                style={{ flex: 1 }}
              />
              <button 
                type="submit" 
                className="btn btn-primary" 
                disabled={isBidLoading} 
                style={{ width: '120px' }}
              >
                {isBidLoading ? '처리 중...' : '입찰'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
