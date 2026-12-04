// 관리자 로그인 상태(이름·권한)를 브라우저에 저장/조회하는 헬퍼 (API 호출 아님)
// AdminRoute(로그인 확인)와 AdminLogin이 사용합니다.
// 로그인 API 연동 시: 토큰은 tokenStorage.setAccessToken, 화면용 정보는 saveAdminSession으로 저장

const STORAGE_KEY = 'admin-auth';

/** @typedef {{ name: string, role: 'ADMIN' }} AdminSession */

/** @returns {AdminSession | null} */
export const getAdminSession = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
};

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
