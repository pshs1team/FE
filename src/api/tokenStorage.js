// API 인증 토큰 저장소
// 로그인 API 연동 시 응답의 토큰을 setAccessToken으로 저장하면
// axiosInstance가 이후 모든 요청 헤더에 자동으로 붙입니다.
// (mock 로그인은 토큰을 저장하지 않으므로 실제 서버에 가짜 토큰이 전송되지 않습니다)

const ACCESS_TOKEN_KEY = 'access-token';

export const getAccessToken = () => {
  try {
    return localStorage.getItem(ACCESS_TOKEN_KEY);
  } catch {
    return null;
  }
};

export const setAccessToken = (token) => {
  try {
    localStorage.setItem(ACCESS_TOKEN_KEY, token);
  } catch {
    throw new Error('로그인 정보를 저장하지 못했습니다. 브라우저 저장 공간을 확인해 주세요.');
  }
};

export const clearAccessToken = () => {
  try {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
  } catch {
    // 저장소에 접근할 수 없으면 지울 것도 없음
  }
};
