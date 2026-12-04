import { Navigate, Outlet, useLocation } from 'react-router-dom';

import { isAdminLoggedIn } from '../../api/adminAuthApi';

// 관리자 로그인 여부 확인 (실제 권한 검증은 백엔드에서 토큰으로 처리해야 함)
function AdminRoute() {
  const location = useLocation();

  // 백엔드 연동 전 개발용: dev 모드에선 로그인 체크 건너뜀
  if (import.meta.env.DEV) return <Outlet />;

  // 저장된 로그인 정보로 확인 (API 호출 아님, adminSession.js)
  // TODO(관리자 인증 담당): 토큰 만료 확인이 필요하면 axiosInstance.js의 401 처리 TODO와 함께 작업
  if (!isAdminLoggedIn()) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname + location.search }} />;
  }
  return <Outlet />;
}

export default AdminRoute;