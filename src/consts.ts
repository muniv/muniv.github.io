// 사이트 전체 설정. 이름, 소개, 링크는 여기서 바꿉니다.

export const SITE = {
	title: 'muni',
	description: '배우고 만든 것을 유일무니한 시각으로 기록합니다.',
	author: 'muni',
	bio: '배우고 만든 것을 유일무니한 시각으로 기록합니다.',
	// 화면 맨 위 띠에 보이는 인사말
	greeting: '안녕하세요, muni의 블로그입니다 :)',
	// 캐릭터 그림. public/images 폴더의 파일을 바꾸면 그림이 바뀝니다.
	// 첫 화면의 마을 그림은 시간대별로 town-morning, town-day, town-sunset, town-night.webp 네 장입니다.
	// 분류 그림은 public/images/<분류 slug>.webp 입니다.
	avatar: '/images/me.webp',
	// 머리글의 작은 얼굴 그림
	icon: '/images/me-face.webp',
	// 마을 그림에서 캐릭터가 서 있는 위치(가로 %, 세로 %)
	townSpot: [43.5, 61],
	github: 'https://github.com/muniv',
	email: '',
};

// town은 첫 화면 마을 그림에서 그 갈래 건물 위에 말풍선을 띄울 위치(가로 %, 세로 %)입니다.
// 캐릭터가 걸어가는 길과 건물 문의 위치는 src/lib/town.ts 에 있습니다.
// 마을 그림을 바꾸면 같이 고칩니다.
// 글의 다섯 갈래. src/content/blog 아래의 폴더 이름(folder)으로 분류가 정해집니다.
// 예: src/content/blog/기술사/글.md → 주소 /blog/pe/글/
export const CATEGORIES = [
	{ slug: 'pe', town: [11.8, 21], folder: '기술사', label: '기술사', emoji: '📝', description: '기술사 시험을 준비하며 정리한 내용' },
	{ slug: 'phd', town: [50, 17], folder: '박사연구', label: '박사 연구', emoji: '🔬', description: 'AI 정책공학 박사 과정의 연구 기록과 논문 읽기' },
	{ slug: 'ax', town: [67.5, 39], folder: 'AX', label: 'AX', emoji: '🚀', description: 'AX(AI 전환)를 추진하며 배운 것' },
	{ slug: 'learning', town: [10.5, 67], folder: '책과강의', label: '책·강의', emoji: '📚', description: '책과 강의에서 얻은 것' },
	{ slug: 'study', town: [88.5, 67], folder: '스터디', label: '스터디', emoji: '👥', description: '진행하는 스터디 기록' },
] as const;

export const NAV = [
	{ href: '/blog/', label: '글' },
	{ href: '/series/', label: '시리즈' },
	{ href: '/projects/', label: '프로젝트' },
	{ href: '/talks/', label: '발표' },
	{ href: '/about/', label: '소개' },
];

// 댓글과 방명록(giscus). 댓글은 이 저장소의 GitHub Discussions에 저장됩니다.
// 저장소에 giscus 앱(https://github.com/apps/giscus)이 설치되어 있어야 합니다. enabled를 false로 바꾸면 꺼집니다.
export const GISCUS = {
	enabled: true,
	repo: 'muniv/muniv.github.io',
	repoId: 'MDEwOlJlcG9zaXRvcnkzOTY4MzkyNDg=',
	category: 'Announcements',
	categoryId: 'DIC_kwDOF6dJUM4DMOgh',
};

// 마을 그림 위의 게시판과 고양이들의 위치(가로 %, 세로 %).
// 게시판은 그림 안에 그려져 있고, 여기 값은 누르는 영역의 발밑 위치입니다.
// 고양이의 node는 캐릭터가 쓰다듬으러 가서 서는 자리(src/lib/town.ts)이고, image는 public/images/<image>-sleep.webp, -happy.webp 입니다.
export const TOWN = {
	board: [38.9, 57],
	cats: [
		{ name: '광장 고양이', image: 'cat', node: 'cat', spot: [38.6, 64.5], lines: ['야옹~', '골골골…', '냐아', '더 쓰다듬어 줘', '(꾹꾹이 중)', '냥!'] },
		{ name: '책방 고양이', image: 'cat2', node: 'cat2', spot: [23.3, 91.5], lines: ['먀~', '(배를 보여준다)', '그르릉…', '책 냄새 좋아', '냐옹!', '한 번 더!'] },
		{ name: '까만 고양이', image: 'cat3', node: 'cat3', spot: [84.5, 19.6], lines: ['…냥', '(기지개를 켠다)', '야옹', '오늘도 수고했어', '그릉그릉', '냐!'] },
	],
};

// 자동차가 다니는 길(그림에서 길의 중심선을 측정한 값). 각 점은 마을 그림에서의 위치(가로 %, 세로 %)이고, 차는 점을 차례로 지나갑니다.
// sprite: 차 그림 이름(public/images/car-<이름>-front.webp 는 앞모습, -back.webp 는 뒷모습)
export const CAR_ROUTES = [
	{ sprite: 'red', speed: 9, points: [[19, 1.6], [52, 47.9], [66, 30.9]] },
	{ sprite: 'taxi', speed: 8, points: [[92.5, 15.4], [74.6, 38], [90.7, 59.9], [67, 85.7]] },
	{ sprite: 'van', speed: 7, points: [[57.5, 101.6], [27, 55.8], [44.3, 37], [19, 1.7]] },
];

// 뉴스레터. 이메일 구독 서비스(Buttondown 등)의 폼 주소를 넣으면 구독 폼이 표시됩니다.
// 비어 있으면 구독 페이지에 RSS 안내만 표시합니다.
export const NEWSLETTER = {
	formAction: '',
	emailFieldName: 'email',
};
