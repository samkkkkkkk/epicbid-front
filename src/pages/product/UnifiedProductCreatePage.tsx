import { useState, useEffect } from 'react';
import useAuth from '@/hooks/useAuth';
import ProductCreatePage from '@/pages/admin/ProductCreatePage';
import UsedProductCreatePage from '@/pages/product/UsedProductCreatePage';
import './UnifiedProductCreatePage.css';

const UnifiedProductCreatePage = () => {
  const { user } = useAuth();
  
  // 관리자인지 여부에 따라 기본 탭 설정. (ADMIN은 NEW를 기본으로, OTHERS는 USED로 고정)
  // 백엔드에서 넘어오는 권한 명칭이 'ROLE_ADMIN', 'admin' 등일 수 있으므로 포괄적으로 체크합니다.
  const isAdmin = user?.role?.toUpperCase().includes('ADMIN') || false;
  const [selectedTab, setSelectedTab] = useState<'NEW' | 'USED'>(isAdmin ? 'NEW' : 'USED');

  // 만약 렌더링 후 유저 권한이 동적으로 바뀌어 ADMIN이 아니게 되었을 때 안전을 위해 USED로 강제 변경
  useEffect(() => {
    if (user && !isAdmin && selectedTab === 'NEW') {
      setSelectedTab('USED');
    }
  }, [user, isAdmin, selectedTab]);

  return (
    <div className="product-create-container">
      <div className="unified-header">
        <h1 className="auth-title" style={{ textAlign: 'left', margin: 0 }}>상품 등록하기</h1>
        {isAdmin && (
          <div className="view-toggle">
            <button 
              className={`toggle-btn ${selectedTab === 'NEW' ? 'active' : ''}`}
              onClick={() => setSelectedTab('NEW')}
            >
              새 상품 등록 (Admin)
            </button>
            <button 
              className={`toggle-btn ${selectedTab === 'USED' ? 'active' : ''}`}
              onClick={() => setSelectedTab('USED')}
            >
              중고 상품 등록
            </button>
          </div>
        )}
      </div>

      <div className="unified-content">
        {selectedTab === 'NEW' && isAdmin && <ProductCreatePage />}
        {selectedTab === 'USED' && <UsedProductCreatePage />}
      </div>
    </div>
  );
};

export default UnifiedProductCreatePage;
