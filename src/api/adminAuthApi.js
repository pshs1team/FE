import * as mock from './mock/adminAuthMock';
import { isReady, notImplemented } from './request';

// ─────────────────────────────────────────────────────────────
// 관리자 · 인증 API
// 사용 화면: AdminLogin(로그인), AdminLayout(로그아웃), AdminRoute(로그인 확인)
//
// 연동 방법: reportApi.js 상단 설명과 getMyReports 예시를 참고하세요.
//   ENDPOINTS가 비어 있으면 임시 계정(admin / admin1234)으로 동작합니다. (mock/adminAuthMock.js)
//   (구현할 때 './request'에서 request, './adminSession'에서 saveAdminSession, clearAdminSession도 import 하세요)
// ─────────────────────────────────────────────────────────────

// 로그인 상태 조회는 API 호출이 아니라 브라우저 저장소를 읽으므로 adminSession.js에 있습니다.
export { getAdminSession, isAdminLoggedIn } from './adminSession';

/** @typedef {import('./request').Endpoint} Endpoint */
/** @typedef {import('./adminSession').AdminSession} AdminSession */

/** @type {Record<string, Endpoint>} */
const ENDPOINTS = {
  // TODO(관리자 인증 담당): 관리자 로그인
  login: { method: '', url: '' },
  // TODO(관리자 인증 담당): 관리자 로그아웃 (서버 API가 없으면 비워 두고 logout TODO 참고)
  logout: { method: '', url: '' },
};

/**
 * 관리자 로그인 — AdminLogin에서 사용
 * @param {{ username: string, password: string }} credentials
 * @returns {Promise<AdminSession>}
 */
export const login = async ({ username, password }) => {
  if (!isReady(ENDPOINTS.login)) return mock.login({ username, password });

  // TODO(관리자 인증 담당): 로그인 구현 후 아래 throw 삭제
  //   - 요청: request(ENDPOINTS.login, { data: { ____: username, ____: password } })
  //   - 응답에서 토큰·이름·권한을 꺼내 saveAdminSession({ token, name, role }) 후 반환
  //   - 토큰을 요청 헤더에 넣어야 하면 axiosInstance.js의 요청 인터셉터 TODO도 함께 작업
  throw notImplemented('adminAuthApi.login');
};

/**
 * 관리자 로그아웃 — AdminLayout에서 사용
 * @returns {Promise<void>}
 */
export const logout = async () => {
  if (!isReady(ENDPOINTS.logout)) return mock.logout();

  // TODO(관리자 인증 담당): 로그아웃 구현 후 아래 throw 삭제
  //   - 요청: await request(ENDPOINTS.logout)
  //   - 서버 호출 성공 여부와 관계없이 clearAdminSession()으로 저장된 로그인 정보 삭제
  //     예) try { await request(ENDPOINTS.logout); } finally { clearAdminSession(); }
  throw notImplemented('adminAuthApi.logout');
};
