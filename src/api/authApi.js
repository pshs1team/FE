import api from './axiosInstance';
import { USE_MOCK } from './config';
import * as mock from './mock/authMock';
import { clearAccessToken, setAccessToken } from './tokenStorage';

// 학생 · 인증 API
// ✏️ 표시된 빈칸 두 개(method, url)만 노션 API 명세서를 보고 채우세요.
// 빈칸이 비어 있으면 mock 사용자(mockData.js의 CURRENT_USER)로 동작합니다.

// 학생 로그인 — 노션: "회원자 정보 기록 바탕으로 로그인" (학생 로그인 화면은 아직 없음)
export const login = async ({ email, password }) => {
  const method = ''; // ✏️ HTTP Method를 입력하세요 (노션의 method)
  const url = ''; // ✏️ Endpoint를 입력하세요 (노션의 endpoint)
  if (USE_MOCK || !method || !url) return mock.login({ email, password });

  const response = await api.request({ method, url, data: { email, password } });
  const { accessToken, user } = response.data.data;
  setAccessToken(accessToken);
  return { id: String(user.userId), name: user.name };
};

// 학생 로그아웃 — 노션: "로그아웃"
export const logout = async () => {
  const method = ''; // ✏️ HTTP Method를 입력하세요 (노션의 method)
  const url = ''; // ✏️ Endpoint를 입력하세요 (노션의 endpoint)
  if (USE_MOCK || !method || !url) return mock.logout();

  try {
    await api.request({ method, url });
  } finally {
    clearAccessToken();
  }
};

// 로그인한 사용자 정보 (화면: 상단 사용자 이름)
// 노션 명세서에 해당 API가 없어 빈칸 없이 mock 데이터를 사용합니다.
export const getMe = async () => mock.getMe();
