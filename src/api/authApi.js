import * as mock from './mock/authMock';
import { isReady, notImplemented } from './request';

// ─────────────────────────────────────────────────────────────
// 학생 · 인증/사용자 API
// 사용 화면: Login(학생 로그인 — 화면 미구현), Layout(상단 사용자 이름)
//
// 연동 방법: reportApi.js 상단 설명과 getMyReports 예시를 참고하세요.
//   ENDPOINTS가 비어 있으면 임시 사용자(mockData.js의 CURRENT_USER)로 동작합니다.
//   (구현할 때 './request'에서 request도 import 하세요)
// ─────────────────────────────────────────────────────────────

/** @typedef {import('./request').Endpoint} Endpoint */
/** @typedef {{ id: string, name: string }} User 화면에서 사용하는 사용자 형태 (CURRENT_USER 기준) */

/** @type {Record<string, Endpoint>} */
const ENDPOINTS = {
  // TODO(학생 인증 담당): 학생 로그인 (로그인 방식 확정 후)
  login: { method: '', url: '' },
  // TODO(학생 인증 담당): 학생 로그아웃
  logout: { method: '', url: '' },
  // TODO(학생 인증 담당): 로그인한 사용자 정보 조회
  getMe: { method: '', url: '' },
};

/**
 * 학생 로그인 — Login에서 사용 (로그인 화면 구현 시 연결)
 * @param {object} credentials TODO(학생 인증 담당): 로그인 요청 값 확정 후 타입 작성
 * @returns {Promise<User>}
 */
export const login = async (credentials) => {
  if (!isReady(ENDPOINTS.login)) return mock.login(credentials);

  // TODO(학생 인증 담당): 로그인 구현 후 아래 throw 삭제
  //   - 요청: request(ENDPOINTS.login, { data: { ____ } })
  //   - 토큰을 받는다면 저장 위치를 정하고 axiosInstance.js 요청 인터셉터 TODO와 함께 작업
  throw notImplemented('authApi.login');
};

/**
 * 학생 로그아웃
 * @returns {Promise<void>}
 */
export const logout = async () => {
  if (!isReady(ENDPOINTS.logout)) return mock.logout();

  // TODO(학생 인증 담당): 로그아웃 구현 후 아래 throw 삭제
  throw notImplemented('authApi.logout');
};

/**
 * 로그인한 사용자 정보 — Layout 상단에 이름 표시
 * @returns {Promise<User>}
 */
export const getMe = async () => {
  if (!isReady(ENDPOINTS.getMe)) return mock.getMe();

  // TODO(학생 인증 담당): 사용자 정보 조회 구현 후 아래 throw 삭제
  //   - 요청: request(ENDPOINTS.getMe)
  //   - 응답을 { id, name } 형태로 변환해서 반환
  throw notImplemented('authApi.getMe');
};
