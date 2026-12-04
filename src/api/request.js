import axiosInstance from './axiosInstance';

// 모든 기능별 API 파일(reportApi.js 등)이 사용하는 공통 헬퍼
//
// 각 API 파일의 ENDPOINTS에 { method, url }을 채우면 그 함수는 실제 서버를 호출하고,
// 비어 있으면 기존 임시 데이터(src/api/mock)로 동작합니다.
// → 명세가 나온 API부터 하나씩 채워도 나머지 화면은 그대로 동작합니다.

// .env에 VITE_USE_MOCK=true를 넣으면 ENDPOINTS를 채웠더라도 모두 임시 데이터를 사용합니다.
const FORCE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

/** @typedef {{ method: '' | 'get' | 'post' | 'put' | 'patch' | 'delete', url: string }} Endpoint */

/** ENDPOINTS 항목의 method와 url이 모두 채워졌는지 확인 */
export const isReady = (endpoint) => !FORCE_MOCK && Boolean(endpoint?.method && endpoint?.url);

/** '/reports/:id' + { id: 3 } → '/reports/3' */
export const fillPath = (url, pathParams = {}) =>
  url.replace(/:(\w+)/g, (match, key) =>
    key in pathParams ? encodeURIComponent(pathParams[key]) : match,
  );

/**
 * 실제 API 호출
 * @param {Endpoint} endpoint ENDPOINTS의 항목
 * @param {{ pathParams?: object, params?: object, data?: any, headers?: object }} [options]
 *   pathParams: url의 :id 같은 자리 / params: 쿼리스트링 / data: 요청 body
 * @returns {Promise<any>} 응답 body (response.data)
 */
export const request = async (endpoint, { pathParams, params, data, headers } = {}) => {
  const response = await axiosInstance.request({
    method: endpoint.method,
    url: fillPath(endpoint.url, pathParams),
    params,
    data,
    headers,
  });
  return response.data;
};

/** ENDPOINTS는 채웠지만 실제 호출 코드를 아직 작성하지 않은 경우 */
export const notImplemented = (name) =>
  new Error(`[API] ${name}: ENDPOINTS는 채워졌지만 실제 호출 코드가 아직 작성되지 않았습니다.`);
