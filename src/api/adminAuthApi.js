import { clearAdminSession, saveAdminSession } from './adminSession';
import api from './axiosInstance';
import { USE_MOCK } from './config';
import * as mock from './mock/adminAuthMock';
import { clearAccessToken, setAccessToken } from './tokenStorage';

// 관리자 · 인증 API
// ✏️ 표시된 빈칸 두 개(method, url)만 노션 API 명세서를 보고 채우세요.
// 빈칸이 비어 있으면 mock 계정(admin / admin1234)으로 동작합니다.

// 로그인 여부 확인은 API가 아니라 저장된 정보를 읽습니다.
export { getAdminSession, isAdminLoggedIn } from './adminSession';

// 관리자 로그인 (화면: 관리자 로그인) — 노션: "회원자 정보 기록 바탕으로 로그인"
export const login = async ({ username, password }) => {
  const method = ''; // ✏️ HTTP Method를 입력하세요 (노션의 method)
  const url = ''; // ✏️ Endpoint를 입력하세요 (노션의 endpoint)
  if (USE_MOCK || !method || !url) return mock.login({ username, password });

  // 화면의 '아이디' 칸에 입력한 값을 이메일로 보냅니다.
  const response = await api.request({ method, url, data: { email: username, password } });
  const { accessToken, user } = response.data.data;
  setAccessToken(accessToken);
  const session = { name: user.name, role: 'ADMIN' };
  saveAdminSession(session);
  return session;
};

// 관리자 로그아웃 (화면: 대시보드 사이드바) — 노션: "로그아웃"
export const logout = async () => {
  const method = ''; // ✏️ HTTP Method를 입력하세요 (노션의 method)
  const url = ''; // ✏️ Endpoint를 입력하세요 (노션의 endpoint)
  if (USE_MOCK || !method || !url) return mock.logout();

  try {
    await api.request({ method, url });
  } finally {
    clearAccessToken();
    clearAdminSession();
  }
};
