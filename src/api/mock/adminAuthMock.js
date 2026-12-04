import { MOCK_ADMIN_ACCOUNT } from '../../data/adminMockData';
import { clearAdminSession, saveAdminSession } from '../adminSession';

// [임시 데이터] 관리자 인증 API의 Mock 구현
// 임시 관리자 계정(admin / admin1234)과 비교하고 localStorage에 로그인 상태를 저장합니다.
// adminAuthApi.js에서 연동 전이거나 VITE_USE_MOCK=true일 때 호출됩니다.

export const login = async ({ username, password }) => {
  if (username !== MOCK_ADMIN_ACCOUNT.username || password !== MOCK_ADMIN_ACCOUNT.password) {
    throw new Error('아이디 또는 비밀번호가 올바르지 않습니다.');
  }

  const session = { name: MOCK_ADMIN_ACCOUNT.name, role: 'ADMIN' };
  saveAdminSession(session);
  return session;
};

export const logout = async () => {
  clearAdminSession();
};
