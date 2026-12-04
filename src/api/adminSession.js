// 관리자 로그인 상태(토큰·이름·권한)를 브라우저에 저장/조회하는 헬퍼 (API 호출 아님)
// 실제 로그인 API 연동 후에도 응답으로 받은 값을 saveAdminSession으로 저장하면
// AdminRoute(로그인 확인)와 AdminLogin은 그대로 동작합니다.

const STORAGE_KEY = 'admin-auth';

/** @typedef {{ token: string, name: string, role: string }} AdminSession */

/** @returns {AdminSession | null} */
export const getAdminSession = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
};

// TODO(관리자 인증 담당): 백엔드가 주는 권한 값이 'ADMIN'이 아니라면 수정
export const isAdminLoggedIn = () => getAdminSession()?.role === 'ADMIN';

/** @param {AdminSession} session */
export const saveAdminSession = (session) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  } catch {
    throw new Error('로그인 정보를 저장하지 못했습니다. 브라우저 저장 공간을 확인해 주세요.');
  }
};

export const clearAdminSession = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // 저장소에 접근할 수 없으면 지울 것도 없음
  }
};
