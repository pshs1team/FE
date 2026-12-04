import axios from 'axios';

// 모든 API 요청이 공통으로 사용하는 axios 인스턴스
// 서버 주소는 .env의 VITE_API_URL로 관리합니다. (.env.example 참고)
const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
  // TODO(공통): 쿠키(세션) 방식 인증이라면 주석 해제
  // withCredentials: true,
});

// 요청 인터셉터: 인증 토큰 등 공통 헤더 추가
axiosInstance.interceptors.request.use((config) => {
  // TODO(공통): 백엔드 인증 방식 확인 후 토큰을 헤더에 추가
  // 예) const token = getAdminSession()?.token;   // '../api/adminSession'
  //     if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// TODO(공통): 백엔드 에러 응답에서 사용자에게 보여줄 메시지가 어디에 있는지 확인 후 수정
// 예) const getServerMessage = (data) => data?.message;
// 비워 두면 아래의 기본 메시지를 보여줍니다.
const getServerMessage = () => undefined;

// 응답 인터셉터: 에러를 화면에서 바로 보여줄 수 있는 Error(message)로 통일
// (각 페이지는 catch에서 error.message를 그대로 표시합니다)
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;

    // TODO(공통): 401(로그인 만료) / 403(권한 없음) 처리 정책 정하기 (예: 로그인 페이지로 이동)

    const message =
      getServerMessage(error.response?.data) ??
      (error.response
        ? `요청을 처리하지 못했습니다. (${status})`
        : '서버에 연결할 수 없습니다. 네트워크 상태를 확인해 주세요.');

    const apiError = new Error(message, { cause: error });
    apiError.status = status;
    return Promise.reject(apiError);
  },
);

export default axiosInstance;
