import './UsedProductCreatePage.css';
import { useCreateUsedProduct } from '@/hooks/product/useCreateUsedProduct';

const UsedProductCreatePage = () => {
  const { formData, isLoading, error, handleChange, handleSubmit } = useCreateUsedProduct();

  return (
    <div className="product-create-card">
      <h2 className="auth-title" style={{ fontSize: '1.25rem', marginBottom: '0.5rem', textAlign: 'left' }}>중고 상품 정보 입력</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', textAlign: 'left', fontSize: '0.875rem' }}>
        판매하실 중고 책의 정보를 정확히 입력해주세요. 
        <br/>중고 상품은 새 상품(NEW)으로 등록할 수 없습니다.
      </p>
      
      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit} className="auth-form">
        <div className="form-group">
          <label htmlFor="isbn" className="form-label">ISBN</label>
          <input
            type="text"
            id="isbn"
            name="isbn"
            className="form-input"
            value={formData.isbn}
            onChange={handleChange}
            placeholder="ISBN 번호를 입력하세요"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="title" className="form-label">도서명</label>
          <input
            type="text"
            id="title"
            name="title"
            className="form-input"
            value={formData.title}
            onChange={handleChange}
            placeholder="도서명을 입력하세요"
            required
          />
        </div>

        <div className="form-group-row">
          <div className="form-group" style={{ flex: 1 }}>
            <label htmlFor="author" className="form-label">저자</label>
            <input
              type="text"
              id="author"
              name="author"
              className="form-input"
              value={formData.author}
              onChange={handleChange}
              placeholder="저자명"
              required
            />
          </div>
          <div className="form-group" style={{ flex: 1 }}>
            <label htmlFor="publisher" className="form-label">출판사</label>
            <input
              type="text"
              id="publisher"
              name="publisher"
              className="form-input"
              value={formData.publisher}
              onChange={handleChange}
              placeholder="출판사명"
              required
            />
          </div>
        </div>

        <div className="form-group-row">
          <div className="form-group" style={{ flex: 1 }}>
            <label htmlFor="price" className="form-label">희망 가격 (원)</label>
            <input
              type="number"
              id="price"
              name="price"
              className="form-input"
              value={formData.price}
              onChange={handleChange}
              min="0"
              required
            />
          </div>
          <div className="form-group" style={{ flex: 1 }}>
            <label htmlFor="stock" className="form-label">재고 수량</label>
            <input
              type="number"
              id="stock"
              name="stock"
              className="form-input"
              value={formData.stock}
              onChange={handleChange}
              min="1"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="conditionGrade" className="form-label">상품 상태 (중고)</label>
          <select
            id="conditionGrade"
            name="conditionGrade"
            className="form-input"
            value={formData.conditionGrade}
            onChange={handleChange}
            required
          >
            <option value="S">최상 (S)</option>
            <option value="A">상 (A)</option>
            <option value="B">중 (B)</option>
            <option value="C">하 (C)</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary" disabled={isLoading} style={{ marginTop: '1rem' }}>
          {isLoading ? '등록 로직 처리중...' : '중고 상품 등록 완료'}
        </button>
      </form>
    </div>
  );
};

export default UsedProductCreatePage;
