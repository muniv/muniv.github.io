# muniv 블로그

Astro로 만든 개인 사이트입니다. GitHub Pages로 배포합니다.

## 글 쓰기

- 글: `src/content/blog/`
- 프로젝트: `src/content/projects/`
- 발표: `src/content/talks/`

각 폴더의 `_템플릿.md`를 복사해서 씁니다. 이름이 `_`로 시작하는 파일은 사이트에 포함되지 않습니다.
`draft: true`인 항목은 로컬 미리보기에서만 보입니다.

## 명령

| 명령 | 설명 |
| --- | --- |
| `npm run dev` | 로컬 미리보기 (http://localhost:4321) |
| `npm run build` | 배포용 빌드 |

`main` 브랜치에 push하면 자동으로 배포됩니다.

## 설정

사이트 이름, 소개, 댓글, 뉴스레터 설정은 `src/consts.ts`에 있습니다.
