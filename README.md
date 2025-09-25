# Orbit - 통합 협업 플랫폼

Orbit는 현대적인 협업 환경을 위한 통합 플랫폼입니다. 프로젝트 관리, 일정 관리, 팀 커뮤니케이션을 하나의 플랫폼에서 효율적으로 처리할 수 있습니다.

## 🚀 주요 기능

- **통합 대시보드**: 개인 일정과 프로젝트 현황을 한눈에 파악
- **프로젝트 관리**: 마일스톤, 간트 차트, 파일 관리
- **일정 관리**: 개인/팀 캘린더, To-Do 리스트
- **실시간 협업**: 채팅, 화상회의, 문서 공동 편집
- **워크스페이스 관리**: 개인/팀 워크스페이스 전환

## 🛠 기술 스택

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Build Tool**: Vite
- **Icons**: Lucide React
- **Routing**: React Router DOM

## 📦 설치 및 실행

### 필수 요구사항
- Node.js 18.0.0 이상
- npm 또는 yarn

### 설치
```bash
npm install
```

### 개발 서버 실행
```bash
npm run dev
```

### 빌드
```bash
npm run build
```

### 미리보기
```bash
npm run preview
```

## 🎨 디자인 시스템

### 색상 팔레트
- **Primary**: #F4F1E9 (베이지)
- **Secondary**: #80B0DA (블루)
- **Accent**: #D8AF6A (골드)
- **Dark**: #071929 (다크 블루)

### 컴포넌트
- 반응형 디자인
- 다크/라이트 모드 지원
- 접근성 고려
- 모던한 UI/UX

## 📱 반응형 디자인

- **Desktop**: 1024px 이상
- **Tablet**: 768px - 1023px
- **Mobile**: 767px 이하

## 🔧 개발 가이드

### 프로젝트 구조
```
src/
├── components/          # 재사용 가능한 컴포넌트
│   ├── HomePage/       # 홈페이지 전용 컴포넌트
│   ├── Layout.tsx      # 레이아웃 컴포넌트
│   ├── Sidebar.tsx     # 사이드바
│   └── Header.tsx      # 헤더
├── pages/              # 페이지 컴포넌트
├── App.tsx            # 메인 앱 컴포넌트
└── main.tsx           # 앱 진입점
```

### 컴포넌트 작성 규칙
- TypeScript 사용 필수
- 함수형 컴포넌트 사용
- Props 타입 정의
- 재사용 가능한 구조

## 📄 라이선스

MIT License

