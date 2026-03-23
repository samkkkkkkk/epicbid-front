import { useMyPage } from '@/hooks/auth/useMyPage';
import './MyPage.css';

const MyPage = () => {
  const { profile, loading, error, handleLogout } = useMyPage();

  if (loading) {
    return <div className="page-container"><p>로딩 중...</p></div>;
  }

  if (error || !profile) {
    return (
      <div className="page-container">
        <div style={{ width: '100%', maxWidth: '400px' }}>
          <div className="global-error">{error || '데이터가 없습니다.'}</div>
          <button onClick={handleLogout} className="btn btn-secondary" style={{ marginTop: '1rem' }}>다시 로그인</button>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1 className="auth-title">마이페이지</h1>
        <button onClick={handleLogout} className="btn btn-secondary">로그아웃</button>
      </div>
      
      <div className="dashboard-card">
        <div style={{ width: '100%' }}>
          <div className="form-label" style={{ color: 'var(--text-muted)' }}>이메일</div>
          <div style={{ fontSize: '1.25rem', marginBottom: '1.5rem', fontWeight: '500' }}>{profile.email}</div>
          
          <div className="form-label" style={{ color: 'var(--text-muted)' }}>보유 포인트</div>
          <div className="point-balance">
            {Number(profile.pointBalance || 0).toLocaleString()} <span style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: 'normal' }}>P</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyPage;
