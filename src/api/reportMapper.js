// 서버 응답 → 화면 데이터 변환 (reportApi.js, adminReportApi.js가 함께 사용)
// 화면 코드는 아래 Report 형태를 기준으로 작성되어 있습니다.
// 백엔드 응답 형태가 다르면 화면을 고치지 말고 이 파일에서 맞춥니다.

/**
 * 화면에서 사용하는 신고 데이터 형태 (src/data/mockData.js의 MOCK_REPORTS 기준)
 * @typedef {object} Report
 * @property {string} id         신고번호
 * @property {string} building   건물 (예: '본관')
 * @property {string} floor      층 (예: '1층')
 * @property {string} place      교실/장소 (예: '1-7 교실')
 * @property {string} facility   시설 (예: '책상')
 * @property {string} title      제목
 * @property {string} content    신고 내용
 * @property {{ name: string, dataUrl: string | null }[]} photos  첨부 사진 (dataUrl: 이미지 주소)
 * @property {'처리 대기' | '처리 중' | '처리 완료'} status  REPORT_STATUS 값
 * @property {string} createdAt  작성일시 (ISO 문자열)
 * @property {string} reporterId 작성자 id
 */

/** @typedef {Report & { reporterName: string }} AdminReport 관리자 화면용 (작성자 이름 포함) */

// 서버 상태값 → 화면 상태값(REPORT_STATUS). 연동 시 Swagger의 상태 enum으로 채웁니다.
// 비어 있으면 서버 값을 그대로 사용합니다.
const STATUS_FROM_SERVER = {};

export const toClientStatus = (serverStatus) => STATUS_FROM_SERVER[serverStatus] ?? serverStatus;

export const toServerStatus = (clientStatus) =>
  Object.keys(STATUS_FROM_SERVER).find((key) => STATUS_FROM_SERVER[key] === clientStatus) ??
  clientStatus;

/**
 * 서버 신고 1건 → Report (연동 시 응답 필드명에 맞춰 수정)
 * @returns {Report}
 */
export const toReport = (raw) => ({
  ...raw,
  status: toClientStatus(raw.status),
  photos: raw.photos ?? [],
});

/**
 * 서버 신고 1건 → AdminReport (연동 시 작성자 이름 필드에 맞춰 수정)
 * @returns {AdminReport}
 */
export const toAdminReport = (raw) => ({
  ...toReport(raw),
  reporterName: raw.reporterName ?? '',
});
