import axios from 'axios';

import { clearAdminSession } from './adminSession';
import { API_BASE_URL } from './config';
import { clearAccessToken, getAccessToken } from './tokenStorage';

// 모든 API 요청이 사용하는 공통 axios 인스턴스
// - 서버 주소: .env의 VITE_API_URL
// - 인증: 저장된 토큰을 Authorization 헤더에 자동 첨부
// - 에러: 화면에서 바로 보여줄 수 있는 Error(message)로 통일 → 페이지는 catch에서 error.message 표시
const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// 요청: 인증 토큰 첨부
// (Swagger의 securitySchemes가 Bearer가 아니면 이 부분만 맞춰 수정)
axiosInstance.interceptors.request.use((config) => {
  if (!API_BASE_URL && import.meta.env.DEV) {
    console.warn('[API] VITE_API_URL이 비어 있습니다. .env를 확인해 주세요.');
  }

  const token = getAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// 서버 에러 응답에서 사용자에게 보여줄 메시지 추출
// (Swagger의 에러 응답 스키마가 다르면 이 함수만 맞춰 수정)
const getServerMessage = (data) =>
  data && typeof data === 'object' && typeof data.message === 'string' ? data.message : undefined;

const DEFAULT_MESSAGES = {
  400: '요청 내용이 올바르지 않습니다.',
  401: '로그인이 필요합니다.',
  403: '접근 권한이 없습니다.',
  404: '요청한 정보를 찾을 수 없습니다.',
  500: '서버에 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.',
};

// 401: 저장된 로그인 정보를 지우고, 관리자 화면이면 관리자 로그인으로 이동
const handleUnauthorized = () => {
  clearAccessToken();
  clearAdminSession();
  const { pathname } = window.location;
  if (pathname.startsWith('/admin') && pathname !== '/admin/login') {
    window.location.assign('/admin/login');
  }
};

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    if (status === 401) handleUnauthorized();

    const message =
      getServerMessage(error.response?.data) ??
      (error.response
        ? (DEFAULT_MESSAGES[status] ?? `요청을 처리하지 못했습니다. (${status})`)
        : '서버에 연결할 수 없습니다. 네트워크 상태를 확인해 주세요.');

    const apiError = new Error(message, { cause: error });
    apiError.status = status;
    return Promise.reject(apiError);
  },
);

export default axiosInstance;
