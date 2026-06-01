# [PRD] AI 입문자를 위한 AI 툴 가이드 및 팁 공유 플랫폼 (AI-Easy-Guide)

## 1. 프로젝트 개요 (Project Overview)
- **배경**: AI 서비스가 급격히 늘어나고 있으나, 비전문가와 초급자들은 자신에게 맞는 도구를 찾거나 초기 사용법을 익히는 데 장벽을 느낍니다.
- **목표**: AI 입문자가 한곳에서 카테고리별 AI 툴을 탐색하고, 난이도 및 요금 정보를 한눈에 파악하며, 단계별 가이드와 유저들이 직접 남긴 팁을 통해 쉽게 사용법을 체득할 수 있는 플랫폼을 구축합니다.
- **핵심 가치**: 사용자 친화적 큐레이션, 실전 중심의 단계별 안내, 집단지성 기반의 팁 공유.

---

## 2. 기술 스택 및 연동 사양 (Tech Stack & Integration)
- **Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS (깔끔하고 화사한 화이트 톤 테마 기반)
- **Database & Backend**: Supabase (PostgreSQL)
- **Deployment**: Vercel

---

## 3. 핵심 기능 요구사항 (Core Features)

### 3.1. 메인 페이지 (Main Page)
1. **검색 바 (Search Bar)**
   - 툴 이름, 키워드, 카테고리를 기준으로 검색할 수 있는 입력 필드 제공.
2. **카테고리 필터 (Category Filter)**
   - 글쓰기, 이미지, 코딩, 업무, 기타 등 카테고리를 탭 형태로 분류하여 필터링 지원.
3. **AI 툴 카드 리스트 (Tool Cards)**
   - 각 카드 내 필수 정보:
     - 툴 로고/아이콘, 이름, 한 줄 소개.
     - 난이도 배지 (초급/중급/고급).
     - 가격 배지 (무료/부분유료/유료).
     - 최근 업데이트 정보 요약 배지.
   - 카드 클릭 시 해당 툴의 상세 페이지로 이동.

### 3.2. 툴 상세 페이지 (Tool Detail Page)
1. **기본 정보 및 외부 링크 연동**
   - 툴 소개, 공식 사이트 링크 버튼 제공.
   - 공식 사이트 링크는 `target="_blank"` 속성을 적용하여 새 창으로 열리도록 처리 (가이드를 보면서 옆 창에 띄워 따라 할 수 있는 UX 구현).
2. **단계별 사용 가이드 (Step-by-Step Guide)**
   - 초보자가 따라 하기 쉽도록 1단계, 2단계, 3단계 형태로 구조화된 가이드 UI 제공 (아코디언 또는 타임라인 스타일 적용).
3. **연관 유저 팁 리스트**
   - 해당 툴과 연결된 사용자의 실전 팁 목록을 하단에 요약하여 노출.

### 3.3. 나만의 팁 공유 게시판 (User Tips Board)
1. **팁 리스트 조회 페이지**
   - 사용자들이 작성한 실전 팁 목록 노출 (도구 필터, 제목, 작성자, 작성일 포함).
2. **팁 작성 페이지 (Create Tip)**
   - 입력 필드: 제목, 대상 AI 툴 선택(Dropdown), 본문, 작성자 닉네임, 간이 비밀번호(수정/삭제용).
3. **팁 상세 보기 및 댓글 기능 (Tip Detail & Comments)**
   - 팁 본문 조회.
   - 댓글 작성 영역 제공 (닉네임, 내용 입력 후 등록).
   - 등록된 댓글 리스트 실시간 노출.

---

## 4. UI/UX 디자인 가이드라인 (Stitch 디자인 적용용)
- **톤 앤 매너**: 화사하고 눈이 편안한 소프트 화이트와 연한 그레이를 베이스 컬러로 사용합니다.
- **포인트 컬러**: 브랜드 신뢰도를 주는 차분한 블루(Sky Blue / Indigo) 또는 소프트 에메랄드 그린 계열을 강조색으로 지정합니다.
- **컴포넌트 스타일**: 모서리가 둥근 카드 형태(`rounded-xl`), 부드러운 호버 효과 및 미세한 그림자(`shadow-sm`에서 호버 시 `shadow-md`로 전환)를 적용하여 직관성을 높입니다.

---

## 5. 데이터베이스 스키마 설계 (Supabase DB)

개발 복잡도를 낮추기 위해 AI 툴 기본 데이터(`tools`)는 Supabase 대시보드에서 직접 입력·관리하며, 유저 참여 데이터(`tips`, `comments`)는 웹앱 프론트엔드에서 API를 통해 저장 및 호출합니다.

### 5.1. `tools` 테이블 (AI 툴 정보)
| 컬럼명 | 데이터 타입 | 제약 조건 | 설명 |
| :--- | :--- | :--- | :--- |
| `id` | UUID | Primary Key, Default: gen_random_uuid() | 고유 식별자 |
| `name` | VARCHAR | Not Null | AI 툴 이름 |
| `category` | VARCHAR | Not Null | 카테고리 (글쓰기, 이미지, 코딩, 업무 등) |
| `difficulty` | VARCHAR | Not Null | 난이도 (초급, 중급, 고급) |
| `price_type` | VARCHAR | Not Null | 가격 정책 (무료, 부분유료, 유료) |
| `recent_update`| TEXT | - | 최근 업데이트 내용 |
| `logo_url` | TEXT | - | 툴 로고 이미지 주소 |
| `tool_url` | TEXT | Not Null | AI 툴 공식 사이트 주소 |
| `description` | TEXT | Not Null | 툴 한 줄 소개 |
| `guide_steps` | JSONB | - | 단계별 가이드 데이터 (예: `[{"step": 1, "title": "가입하기", "desc": "..."}, ...]`) |
| `created_at` | TIMESTAMPTZ | Default: now() | 등록일 |

### 5.2. `tips` 테이블 (나만의 사용 팁)
| 컬럼명 | 데이터 타입 | 제약 조건 | 설명 |
| :--- | :--- | :--- | :--- |
| `id` | UUID | Primary Key, Default: gen_random_uuid() | 고유 식별자 |
| `tool_id` | UUID | Foreign Key (tools.id) | 대상 AI 툴 ID |
| `title` | VARCHAR | Not Null | 팁 제목 |
| `content` | TEXT | Not Null | 팁 상세 내용 |
| `author_name` | VARCHAR | Not Null | 작성자 닉네임 |
| `password` | VARCHAR | Not Null | 게시글 삭제용 비밀번호 |
| `created_at` | TIMESTAMPTZ | Default: now() | 작성일 |

### 5.3. `comments` 테이블 (댓글)
| 컬럼명 | 데이터 타입 | 제약 조건 | 설명 |
| :--- | :--- | :--- | :--- |
| `id` | UUID | Primary Key, Default: gen_random_uuid() | 고유 식별자 |
| `tip_id` | UUID | Foreign Key (tips.id, Cascade Delete) | 대상 팁 ID |
| `author_name` | VARCHAR | Not Null | 댓글 작성자 닉네임 |
| `content` | TEXT | Not Null | 댓글 본문 |
| `created_at` | TIMESTAMPTZ | Default: now() | 작성일 |

---

## 6. 개발 마일스톤 (Milestones)

### 1단계: 프로젝트 환경 구성 및 DB 세팅
- Next.js 및 Tailwind CSS 환경 구성.
- Supabase에 `tools`, `tips`, `comments` 테이블 생성 후 샘플 AI 툴 데이터를 수동으로 입력.

### 2단계: UI 컴포넌트 개발 (Stitch & Antigravity)
- 화이트 톤 기반의 메인 레이아웃 및 카드 컴포넌트 마크업 개발.
- 탭 형태의 카테고리 필터와 검색 필터 스크립트 작성.

### 3단계: 상세 페이지 및 링크 연동
- 동적 라우팅을 활용한 상세 페이지 연동.
- `guide_steps` (JSONB) 데이터를 파싱하여 화면에 깔끔한 단계별 아코디언 컴포넌트 배치.

### 4단계: 커뮤니티(팁 및 댓글) 기능 연동
- Supabase Client 라이브러리를 활용하여 팁 등록 및 조회 API 연결.
- 상세 페이지 하단 및 별도 페이지에 실시간 댓글 달기 기능 구현.

### 5단계: Vercel 배포 및 최종 점검
- 환경 변수 설정 후 Vercel 배포를 진행하며 데스크톱 및 모바일 반응형 상태를 점검합니다.
