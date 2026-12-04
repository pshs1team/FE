#!/usr/bin/env node
// Swagger(OpenAPI) 명세를 읽어 엔드포인트 / Method / 요청 / 응답 스키마를 요약 출력합니다.
// 외부 라이브러리 없이 Node 18+ 내장 fetch만 사용합니다. (JSON 명세만 지원)
//
// 사용법
//   npm run api:spec -- <Swagger UI 주소 | 명세 JSON 주소 | 로컬 JSON 파일> [옵션]
//   옵션: --tag <태그>      해당 태그의 API만 출력 (부분 일치, 대소문자 무시)
//         --path <문자열>   경로에 문자열이 포함된 API만 출력
//         --out <파일>      받아온 원본 명세 JSON을 파일로 저장
//
// 예) npm run api:spec -- http://localhost:8080/swagger-ui/index.html --tag report

import { readFile, writeFile } from 'node:fs/promises';

const args = process.argv.slice(2);
const source = args.find((a, i) => !a.startsWith('--') && !args[i - 1]?.startsWith('--'));
const option = (name) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};

if (!source) {
  console.error('사용법: npm run api:spec -- <Swagger 주소 또는 JSON 파일> [--tag 태그] [--path 경로] [--out 파일]');
  process.exit(1);
}

const isSpec = (json) => json && typeof json === 'object' && (json.openapi || json.swagger) && json.paths;

const fetchJson = async (url) => {
  try {
    const res = await fetch(url, { headers: { Accept: 'application/json' } });
    if (!res.ok) return null;
    return JSON.parse(await res.text());
  } catch {
    return null;
  }
};

// Swagger UI 주소를 주면 흔히 쓰이는 명세 경로를 차례로 시도합니다.
const findSpec = async (input) => {
  if (!/^https?:\/\//.test(input)) return { spec: JSON.parse(await readFile(input, 'utf8')), from: input };

  const direct = await fetchJson(input);
  if (isSpec(direct)) return { spec: direct, from: input };

  const url = new URL(input);
  const prefixes = new Set(['']);
  const uiIndex = url.pathname.indexOf('/swagger-ui');
  if (uiIndex > 0) prefixes.add(url.pathname.slice(0, uiIndex));

  const paths = ['/v3/api-docs', '/v2/api-docs', '/openapi.json', '/swagger.json', '/api-docs', '/swagger/v1/swagger.json'];
  for (const prefix of prefixes) {
    // springdoc: swagger-config에 실제 명세 주소가 들어 있음
    const config = await fetchJson(`${url.origin}${prefix}/v3/api-docs/swagger-config`);
    const configUrls = [config?.url, ...(config?.urls ?? []).map((u) => u.url)].filter(Boolean);
    for (const candidate of [...configUrls.map((u) => new URL(u, url.origin).href), ...paths.map((p) => `${url.origin}${prefix}${p}`)]) {
      const json = await fetchJson(candidate);
      if (isSpec(json)) return { spec: json, from: candidate };
    }
  }
  throw new Error(`명세 JSON을 찾지 못했습니다: ${input}\n명세 JSON 주소(예: .../v3/api-docs)를 직접 넣어 주세요.`);
};

const { spec, from } = await findSpec(source);
if (option('out')) await writeFile(option('out'), JSON.stringify(spec, null, 2));

const resolveRef = (ref) =>
  ref
    .replace(/^#\//, '')
    .split('/')
    .reduce((node, key) => node?.[key.replace(/~1/g, '/').replace(/~0/g, '~')], spec);

const refName = (ref) => ref.split('/').pop();

// 스키마를 TypeScript 비슷한 한 줄 형태로 표현
const shape = (schema, depth = 0, seen = new Set()) => {
  if (!schema) return 'unknown';
  if (schema.$ref) {
    const name = refName(schema.$ref);
    if (seen.has(name) || depth > 3) return name;
    return `${name} ${shape(resolveRef(schema.$ref), depth + 1, new Set([...seen, name]))}`;
  }
  if (schema.enum) return schema.enum.map((v) => JSON.stringify(v)).join(' | ');
  if (schema.allOf) return schema.allOf.map((s) => shape(s, depth, seen)).join(' & ');
  if (schema.oneOf || schema.anyOf) return (schema.oneOf ?? schema.anyOf).map((s) => shape(s, depth, seen)).join(' | ');
  if (schema.type === 'array') return `${shape(schema.items, depth, seen)}[]`;
  if (schema.type === 'object' || schema.properties) {
    if (!schema.properties) return schema.additionalProperties ? `Record<string, ${shape(schema.additionalProperties, depth, seen)}>` : 'object';
    const required = new Set(schema.required ?? []);
    const fields = Object.entries(schema.properties).map(
      ([key, value]) => `${key}${required.has(key) ? '' : '?'}: ${shape(value, depth + 1, seen)}`,
    );
    return `{ ${fields.join('; ')} }`;
  }
  const type = schema.type ?? 'unknown';
  return schema.format ? `${type}(${schema.format})` : type;
};

const contentShape = (content) =>
  Object.entries(content ?? {})
    .map(([type, body]) => `${type} → ${shape(body.schema)}`)
    .join('\n      ');

const tagFilter = option('tag')?.toLowerCase();
const pathFilter = option('path');
const METHODS = ['get', 'post', 'put', 'patch', 'delete'];

console.log(`# ${spec.info?.title ?? 'API'} ${spec.info?.version ?? ''}`);
console.log(`명세: ${from}`);
const servers = spec.servers?.map((s) => s.url) ?? (spec.host ? [`${spec.schemes?.[0] ?? 'http'}://${spec.host}${spec.basePath ?? ''}`] : []);
if (servers.length) console.log(`servers: ${servers.join(', ')}`);
const security = spec.components?.securitySchemes ?? spec.securityDefinitions;
if (security) {
  console.log('인증(securitySchemes):');
  for (const [name, s] of Object.entries(security)) {
    console.log(`  - ${name}: ${[s.type, s.scheme, s.bearerFormat, s.in, s.name].filter(Boolean).join(' ')}`);
  }
}
console.log('');

let count = 0;
for (const [path, item] of Object.entries(spec.paths)) {
  if (pathFilter && !path.includes(pathFilter)) continue;
  for (const method of METHODS) {
    const op = item[method];
    if (!op) continue;
    const tags = op.tags ?? [];
    if (tagFilter && !tags.some((t) => t.toLowerCase().includes(tagFilter))) continue;
    count += 1;

    console.log(`## ${method.toUpperCase()} ${path}  [${tags.join(', ')}]${op.summary ? ` ${op.summary}` : ''}`);
    if (op.operationId) console.log(`  operationId: ${op.operationId}`);
    if (op.security?.length === 0) console.log('  인증: 불필요');

    const params = [...(item.parameters ?? []), ...(op.parameters ?? [])].map((p) => (p.$ref ? resolveRef(p.$ref) : p));
    const bodyParam = params.find((p) => p.in === 'body');
    for (const p of params.filter((p) => p.in !== 'body')) {
      console.log(`  ${p.in}: ${p.name}${p.required ? '' : '?'}: ${shape(p.schema ?? p)}${p.description ? ` — ${p.description}` : ''}`);
    }
    const requestBody = op.requestBody?.$ref ? resolveRef(op.requestBody.$ref) : op.requestBody;
    if (requestBody) console.log(`  요청 body:\n      ${contentShape(requestBody.content)}`);
    if (bodyParam) console.log(`  요청 body: ${shape(bodyParam.schema)}`);
    if (op.consumes) console.log(`  consumes: ${op.consumes.join(', ')}`);

    for (const [code, raw] of Object.entries(op.responses ?? {})) {
      const res = raw.$ref ? resolveRef(raw.$ref) : raw;
      const body = res.content ? contentShape(res.content) : res.schema ? shape(res.schema) : '(body 없음)';
      console.log(`  응답 ${code}${res.description ? ` (${res.description})` : ''}: ${body}`);
    }
    console.log('');
  }
}
console.log(`총 ${count}개 API`);
