import * as mock from './mock/authMock';

// 학생 · 인증/사용자 API
// 사용 화면: Layout(상단 사용자 이름), Login(학생 로그인 화면 미구현)
// 연동 규칙: 프로젝트 루트 CLAUDE.md 참고

/** @typedef {{ id: string, name: string }} User 화면용 사용자 (mockData.js의 CURRENT_USER 기준) */

/**
 * [mock] 학생 로그인
 * @param {object} credentials
 * @returns {Promise<User>}
 */
export const login = async (credentials) => mock.login(credentials);

/**
 * [mock] 학생 로그아웃
 * @returns {Promise<void>}
 */
export const logout = async () => mock.logout();

/**
 * [mock] 로그인한 사용자 정보
 * @returns {Promise<User>}
 */
export const getMe = async () => mock.getMe();
