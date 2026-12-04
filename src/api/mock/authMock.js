import { CURRENT_USER } from '../../data/mockData';

// [임시 데이터] 학생 인증 API의 Mock 구현
// 학생 로그인 화면이 아직 없어 항상 임시 사용자(CURRENT_USER)로 로그인된 것으로 처리합니다.
// authApi.js에서 연동 전이거나 VITE_USE_MOCK=true일 때 호출됩니다.

export const login = async () => CURRENT_USER;

export const logout = async () => {};

export const getMe = async () => CURRENT_USER;
