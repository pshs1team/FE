import * as mock from './mock/adminReportMock';
import { toReport } from './reportMapper';
import { isReady, notImplemented } from './request';

// ─────────────────────────────────────────────────────────────
// 관리자 · 신고 관리 API
// 사용 화면: AdminDashboard(대시보드), AdminReportList(신고 목록), AdminReportDetail(신고 상세)
//
// 연동 방법: reportApi.js 상단 설명과 getMyReports 예시를 참고하세요.
//   ENDPOINTS가 비어 있으면 기존 임시 데이터(mock/adminReportMock.js)로 동작합니다.
//   (구현할 때 './request'에서 request도 import 하세요)
// ─────────────────────────────────────────────────────────────

/** @typedef {import('./request').Endpoint} Endpoint */
/** @typedef {import('./reportMapper').Report & { reporterName: string }} AdminReport */
/** @typedef {{ total: number, pending: number, inProgress: number, done: number }} ReportStats */

/** @type {Record<string, Endpoint>} */
const ENDPOINTS = {
  // TODO(관리자 신고 담당): 전체 신고 목록 조회
  getAdminReports: { method: '', url: '' },
  // TODO(관리자 신고 담당): 신고 상세 조회 (예: url에 ':id' 포함)
  getAdminReport: { method: '', url: '' },
  // TODO(관리자 신고 담당): 신고 현황 통계 조회 (별도 API가 없으면 getReportStats TODO 참고)
  getReportStats: { method: '', url: '' },
  // TODO(관리자 신고 담당): 신고 처리 상태 변경 (예: url에 ':id' 포함)
  updateReportStatus: { method: '', url: '' },
};

/**
 * 서버 신고 데이터 → 관리자 화면용 (작성자 이름 포함)
 * @returns {AdminReport}
 */
export const toAdminReport = (raw) => ({
  ...toReport(raw),
  // TODO(관리자 신고 담당): 응답에서 작성자 이름 필드 확인 후 수정 (예: raw.____)
  reporterName: raw.reporterName ?? '',
});

/**
 * 전체 신고 목록 조회 — AdminDashboard, AdminReportList에서 사용
 * @returns {Promise<AdminReport[]>} 최신순 신고 목록
 */
export const getAdminReports = async () => {
  if (!isReady(ENDPOINTS.getAdminReports)) return mock.getAdminReports();

  // TODO(관리자 신고 담당): reportApi.getMyReports 예시처럼 구현 후 아래 throw 삭제
  //   - 응답 목록을 toAdminReport로 변환, 최신순 정렬
  //   - 검색/상태 필터·페이지네이션을 서버에서 처리한다면 params로 전달하도록 변경
  //     (현재는 화면에서 전체 목록을 받아 필터링합니다)
  throw notImplemented('adminReportApi.getAdminReports');
};

/**
 * 신고 상세 조회 — AdminReportDetail에서 사용
 * @param {string} id 신고번호
 * @returns {Promise<AdminReport | null>} 없는 신고면 null
 */
export const getAdminReport = async (id) => {
  if (!isReady(ENDPOINTS.getAdminReport)) return mock.getAdminReport(id);

  // TODO(관리자 신고 담당): 상세 조회 구현 후 아래 throw 삭제
  //   - 요청: request(ENDPOINTS.getAdminReport, { pathParams: { id } })
  //   - 응답: toAdminReport(...)로 변환 / 없는 신고(예: 404)는 null 반환
  throw notImplemented('adminReportApi.getAdminReport');
};

/**
 * 신고 현황 통계 — AdminDashboard에서 사용
 * @returns {Promise<ReportStats>}
 */
export const getReportStats = async () => {
  if (!isReady(ENDPOINTS.getReportStats)) return mock.getReportStats();

  // TODO(관리자 신고 담당): 통계 조회 구현 후 아래 throw 삭제
  //   - 응답 필드를 { total, pending, inProgress, done } 형태로 변환
  //   - 별도 통계 API가 없다면 ENDPOINTS.getReportStats는 비워 두지 말고
  //     getAdminReports() 결과를 status별로 세어서 반환하도록 변경
  throw notImplemented('adminReportApi.getReportStats');
};

/**
 * 신고 처리 상태 변경 — AdminReportDetail에서 사용
 * @param {string} id 신고번호
 * @param {'처리 중' | '처리 완료'} status 변경할 상태 (REPORT_STATUS 값)
 * @returns {Promise<AdminReport>} 변경된 신고 (화면이 이 값으로 다시 그려짐)
 */
export const updateReportStatus = async (id, status) => {
  if (!isReady(ENDPOINTS.updateReportStatus)) return mock.updateReportStatus(id, status);

  // TODO(관리자 신고 담당): 상태 변경 구현 후 아래 throw 삭제
  //   - 요청: request(ENDPOINTS.updateReportStatus, { pathParams: { id }, data: { ____ } })
  //     상태값은 toServerStatus(status)로 서버 값으로 변환 ('./reportMapper')
  //   - 응답: 변경된 신고를 toAdminReport로 변환해서 반환
  //     (응답 body가 없으면 getAdminReport(id)로 다시 조회해서 반환)
  throw notImplemented('adminReportApi.updateReportStatus');
};
