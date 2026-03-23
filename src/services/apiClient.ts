import axios, { AxiosInstance, InternalAxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';

/**
 * 전역으로 사용될 Axios 인스턴스
 * (core-rules.md 에 따라 생성된 apiClient 입니다.)
 */
const apiClient: AxiosInstance = axios.create({
  // 환경변수 호환 (Vite 기준)
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // 크로스 도메인 쿠키 전송 허용 (필요에 따라 끄기)
});

// [요청 인터셉터] 서버에 요청을 보내기 전 실행
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // 토큰이 있다면 Authorization 헤더에 삽입 
    // const token = localStorage.getItem('accessToken');
    // if (token && config.headers) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// [응답 인터셉터] 서버의 응답을 받기 전 실행
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    // 성공적인 응답 반환 (향후 response.data만 바로 리턴하도록 수정 가능)
    return response;
  },
  async (error: AxiosError) => {
    // 에러 발생 시 공통 처리 
    if (error.response?.status === 401) {
      console.error('[API 401 에러] 인증 만료 혹은 로그인이 필요한 요청입니다.');
      // Refresh Token 로직 혹은 로그인 화면 강제 이동 (예: window.location.href = '/login') 구현부입니다.
    }
    
    return Promise.reject(error);
  }
);

export default apiClient;
