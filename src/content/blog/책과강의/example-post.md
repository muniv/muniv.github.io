---
title: 예시 글 (작성 방법 안내)
description: 글 머리의 속성과 마크다운 표시를 확인하는 예시입니다.
pubDate: 2026-11-29
tags: [안내]
series: 블로그 사용법
seriesOrder: 1
draft: true
---

이 글은 `draft: true`라서 내 컴퓨터의 미리보기에서만 보이고, 배포된 사이트에는 나오지 않습니다. 발행하려면 `draft`를 `false`로 바꾸거나 줄을 지웁니다.

## 글 머리 속성

| 속성 | 설명 |
| --- | --- |
| `title` | 글 제목 (필수) |
| `pubDate` | 발행일 (필수) |
| `description` | 목록에 보이는 한 줄 요약 |
| `tags` | 태그 목록 |
| `series`, `seriesOrder` | 같은 `series` 이름을 가진 글이 시리즈로 묶이고, `seriesOrder` 순서로 정렬됩니다 |
| `draft` | `true`면 배포에서 제외 |

## 코드

```python
def greet(name: str) -> str:
    return f"안녕하세요, {name}님"
```

## 인용과 목록

> 인용문은 이렇게 보입니다.

- 항목 하나
- 항목 둘
