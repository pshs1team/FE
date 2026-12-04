import api from './axiosInstance';
import { USE_MOCK } from './config';
import * as mock from './mock/adminReportMock';
import { byNewest, toClientStatus, toReport, toServerStatus } from './reportMapper';

// 관리자 · 신고 관리 API
// ✏️ 표시된 빈칸 두 개(method, url)만 노션 API 명세서를 보고 채우세요.
// 빈칸이 비어 있으면 mock 데이터로 동작합니다.

// 전체 신고 목록 (화면: 대시보드, 신고 목록) — 노션: "전체 목록 + 필터 처리"
export const getAdminReports = async () => {
  const method = ''; // ✏️ HTTP Method를 입력하세요 (노션의 method)
  const url = ''; // ✏️ Endpoint를 입력하세요 (노션의 endpoint)
  if (USE_MOCK || !method || !url) return mock.getAdminReports();

  // 상태 필터는 화면에서 처리하므로 status 쿼리 없이 전체를 받습니다.
  const response = await api.request({ method, url });
  return response.data.data.reports.map(toReport).sort(byNewest);
};

// 신고 상세 (화면: 신고 상세) — 노션: "신고 상세 정보 조회"
export const getAdminReport = async (id) => {
  const method = ''; // ✏️ HTTP Method를 입력하세요 (노션의 method)
  const url = ''; // ✏️ Endpoint를 입력하세요 ({reportId} 부분까지 노션에 적힌 그대로)
  if (USE_MOCK || !method || !url) return mock.getAdminReport(id);

  try {
    const response = await api.request({ method, url: url.replace(/\{.*?\}/, encodeURIComponent(id)) });
    return toReport(response.data.data);
  } catch (error) {
    if (error.status === 404) return null; // 없는 신고 → "신고를 찾을 수 없습니다"
    throw error;
  }
};

// 신고 건수 통계 (화면: 대시보드) — 노션: "건수 통계"
export const getReportStats = async () => {
  const method = ''; // ✏️ HTTP Method를 입력하세요 (노션의 method)
  const url = ''; // ✏️ Endpoint를 입력하세요 (노션의 endpoint)
  if (USE_MOCK || !method || !url) return mock.getReportStats();

  const response = await api.request({ method, url });
  const counts = response.data.data;
  return { total: counts['전체'], pending: counts['처리대기'], inProgress: counts['처리중'], done: counts['처리완료'] };
};

// 처리 상태 변경 (화면: 신고 상세의 처리 중 / 처리 완료 버튼) — 노션: "상태 변경"
export const updateReportStatus = async (id, status) => {
  const method = ''; // ✏️ HTTP Method를 입력하세요 (노션의 method)
  const url = ''; // ✏️ Endpoint를 입력하세요 ({reportId} 부분까지 노션에 적힌 그대로)
  if (USE_MOCK || !method || !url) return mock.updateReportStatus(id, status);

  const response = await api.request({
    method,
    url: url.replace(/\{.*?\}/, encodeURIComponent(id)),
    data: { status: toServerStatus(status) },
  });
  // 응답에는 상태만 오므로 상세 정보를 다시 불러와 바뀐 상태를 반영합니다.
  const report = await getAdminReport(id);
  return { ...report, status: toClientStatus(response.data.data.status) };
};
