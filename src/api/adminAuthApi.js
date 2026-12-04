import * as mock from './mock/adminAuthMock';

// 관리자 · 인증 API
// 사용 화면: AdminLogin, AdminLayout(로그아웃)
// 연동 규칙: 프로젝트 루트 CLAUDE.md 참고

// 로그인 여부 확인은 API가 아니라 저장소 조회이므로 adminSession.js에서 가져옵니다.
export { getAdminSession, isAdminLoggedIn } from './adminSession';

/** @typedef {import('./adminSession').AdminSession} AdminSession */

/**
 * [mock] 관리자 로그인 (mock 계정: admin / admin1234)
 * 연동 시: 토큰 → setAccessToken, { name, role: 'ADMIN' } → saveAdminSession
 * @param {{ username: string, password: string }} credentials
 * @returns {Promise<AdminSession>}
 */
export const login = async (credentials) => mock.login(credentials);

/**
 * [mock] 관리자 로그아웃
 * 연동 시: 서버 호출 결과와 관계없이 clearAccessToken, clearAdminSession
 * @returns {Promise<void>}
 */
export const logout = async () => mock.logout();
