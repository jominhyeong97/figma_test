# Vue.js 우주 일정 관리 시스템 설정

## 설치 및 실행 방법

### 1. Vue.js 프로젝트 설정
```bash
# Vue.js 프로젝트 생성
npm create vue@latest orbit-vue-schedule

# 또는 기존 프로젝트에 의존성 추가
npm install vue@^3.3.4 vue-router@^4.2.4 d3@^7.8.5 zustand@^4.4.1

# 개발 의존성
npm install -D @vitejs/plugin-vue vite@^4.4.5 typescript@^5.0.2
```

### 2. 파일 구조
```
src/
├── main.ts                 # Vue 앱 진입점
├── App.vue                 # 루트 컴포넌트
├── style.css              # 전역 스타일
├── pages/
│   ├── HomePage.vue       # 홈페이지
│   └── SchedulePage.vue   # 일정 관리 페이지
└── components/
    └── Sidebar.vue        # 사이드바 컴포넌트
```

### 3. 실행 명령어
```bash
# 개발 서버 실행 (포트 3001)
npm run dev

# 빌드
npm run build

# 미리보기
npm run preview
```

### 4. 주요 기능

#### 우주 컨셉 디자인
- **색상 팔레트**: #FDF5EB, #5F84EC, #AA8EB9, #283E80, #1B1C5D, #150F3D
- **별빛 효과**: CSS 애니메이션으로 반짝이는 별들
- **우주 배경**: 어두운 우주 배경 (#150F3D)

#### 프로젝트 트리 시각화
- **D3.js 활용**: force-directed 그래프로 프로젝트 구조 시각화
- **태양-행성 구조**: 최상위 노드는 태양, 하위 노드는 행성으로 표현
- **상태별 색상**: 완료(파란색), 진행중(보라색), 지연(어두운 파란색)

#### 인터랙션 기능
- **드래그 & 줌**: D3.js zoom 기능으로 자유로운 탐색
- **호버 효과**: 노드 확대, 툴팁 표시
- **클릭 라우팅**: 노드 클릭 시 상세 페이지로 이동

#### 반응형 디자인
- **모바일 지원**: 햄버거 메뉴로 사이드바 토글
- **터치 지원**: 모바일에서 드래그/줌 제스처 지원

### 5. React 앱과의 연결
React 앱의 홈페이지에서 "Vue 일정 관리 체험하기" 버튼을 클릭하면 
새 탭에서 Vue 앱이 열립니다 (http://localhost:3001)

### 6. 개발 서버 실행
```bash
# React 앱 (포트 3000)
npm run dev

# Vue 앱 (포트 3001) - 별도 터미널에서
cd vue-project
npm run dev
```

두 앱을 동시에 실행하여 React와 Vue 간의 연동을 테스트할 수 있습니다.

