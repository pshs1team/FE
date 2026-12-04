// API 공통 환경 설정 (.env 참고: .env.example)

// 백엔드 서버 주소. 모든 요청 경로 앞에 붙습니다.
export const API_BASE_URL = import.meta.env.VITE_API_URL ?? '';

// true면 이미 연동한 API도 모두 mock 데이터로 동작합니다. (백엔드 서버가 꺼져 있을 때 사용)
export const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';
