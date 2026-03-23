import { Link } from 'react-router-dom';
import { useSignup } from '@/hooks/auth/useSignup';
import './SignupPage.css';

const SignupPage = () => {
  const {
    email, setEmail, password, setPassword, error, isLoading, emailRegex, handleSubmit
  } = useSignup();

  return (
    <div className="page-container">
      <div className="auth-card">
        <h1 className="auth-title">회원가입</h1>
        <p className="auth-subtitle">새로운 계정을 생성하세요.</p>

        {error && <div className="global-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="email">이메일</label>
            <input
              id="email"
              type="email"
              className={`form-input ${error && !emailRegex.test(email) && email ? 'is-invalid' : ''}`}
              placeholder="user@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">비밀번호</label>
            <input
              id="password"
              type="password"
              className="form-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={isLoading}>
            {isLoading ? '처리 중...' : '가입하기'}
          </button>
        </form>

        <div className="auth-footer">
          이미 계정이 있으신가요? <Link to="/login">로그인</Link>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
