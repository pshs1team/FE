import api from './axiosInstance';
import { USE_MOCK } from './config';
import * as mock from './mock/reportMock';
import { byNewest, toReport } from './reportMapper';

// 학생 · 신고 API
// ✏️ 표시된 빈칸 두 개(method, url)만 노션 API 명세서를 보고 채우세요.
// 빈칸이 비어 있으면 mock 데이터로 동작합니다.

// 내 신고 목록 조회 (화면: 내 신고) — 노션: "내가 작성한 신고 목록 조회"
export const getMyReports = async () => {
  const method = ''; // ✏️ HTTP Method를 입력하세요 (노션의 method)
  const url = ''; // ✏️ Endpoint를 입력하세요 (노션의 endpoint)
  if (USE_MOCK || !method || !url) return mock.getMyReports();

  const response = await api.request({ method, url });
  return response.data.data.map(toReport).sort(byNewest);
};

// 신고 상세 조회 (화면: 신고 상세) — 노션: "신고 상세 정보 조회"
export const getReport = async (id) => {
  const method = ''; // ✏️ HTTP Method를 입력하세요 (노션의 method)
  const url = ''; // ✏️ Endpoint를 입력하세요 ({reportId} 부분까지 노션에 적힌 그대로)
  if (USE_MOCK || !method || !url) return mock.getReport(id);

  try {
    const response = await api.request({ method, url: url.replace(/\{.*?\}/, encodeURIComponent(id)) });
    return toReport(response.data.data);
  } catch (error) {
    if (error.status === 404) return null; // 없는 신고 → "신고를 찾을 수 없습니다"
    throw error;
  }
};

// 신고 등록 (화면: 신고 작성) — 노션: "신고 등록"
export const createReport = async (form) => {
  const method = ''; // ✏️ HTTP Method를 입력하세요 (노션의 method)
  const url = ''; // ✏️ Endpoint를 입력하세요 (노션의 endpoint)
  if (USE_MOCK || !method || !url) return mock.createReport(form);

  // multipart/form-data: 글자 항목과 사진 파일(images)을 함께 보냅니다.
  const formData = new FormData();
  ['building', 'floor', 'place', 'facility', 'content'].forEach((key) => formData.append(key, form[key]));
  form.photos.forEach((photo) => photo.file && formData.append('images', photo.file));

  const response = await api.request({ method, url, data: formData });
  return toReport(response.data.data);
};
