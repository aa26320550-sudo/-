# Cloudflare + GitHub 자동 배포 설정

이 버전은 Cloudflare 자동 빌드용으로 정리된 최종 소스입니다.

## Cloudflare 설정
- Production branch: `main`
- Root directory: `/`
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

## 정리된 문제
- `pnpm-lock.yaml` 제거
- `packageManager: pnpm...` 제거
- `pnpm.patchedDependencies` 제거
- `patches/wouter@3.7.1.patch` 의존 제거
- `_redirects` 제거
- 서버용 `server/index.ts` 빌드 제거
- `npm run build`는 이제 `vite build`만 실행
- 정적 배포 경로는 `./dist/public`

## 정상 자동배포 흐름
GitHub 커밋
→ npm 의존성 설치
→ npm run build
→ dist/public 생성
→ npx wrangler deploy
→ seojintech.kr 자동 반영
