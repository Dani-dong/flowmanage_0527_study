export interface GuideStep {
  step: number;
  title: string;
  desc: string;
}

export interface AITool {
  id: string;
  name: string;
  category: "글쓰기" | "이미지" | "코딩" | "업무" | "기타";
  difficulty: "초급" | "중급" | "고급";
  price_type: "무료" | "부분유료" | "유료";
  recent_update: string;
  logo_icon: string; // Map to Lucide icon name
  tool_url: string;
  description: string;
  guide_steps: GuideStep[];
  created_at?: string;
}

export const mockTools: AITool[] = [
  {
    id: "a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d",
    name: "ChatGPT",
    category: "글쓰기",
    difficulty: "초급",
    price_type: "부분유료",
    recent_update: "최신 GPT-4o 고성능 멀티모달 모델 무료 사용자 확대 적용 완료",
    logo_icon: "MessageSquare",
    tool_url: "https://chatgpt.com",
    description: "전 세계에서 가장 유명한 대화형 AI로 질문, 글쓰기, 언어 공부, 코딩 도우미까지 다양한 분야의 생산성을 높여줍니다.",
    guide_steps: [
      {
        step: 1,
        title: "계정 가입 및 로그인하기",
        desc: "공식 사이트(chatgpt.com)로 이동하여 Google, Apple 계정 또는 이메일을 사용해 간편하게 무료 가입을 진행합니다."
      },
      {
        step: 2,
        title: "첫 프롬프트 입력 및 대화 시작",
        desc: "하단의 텍스트 입력창에 원하는 작업을 구체적으로 적어보세요. (예: 'AI 초보자를 위한 3박 4일 도쿄 여행 계획을 표로 짜줘.')"
      },
      {
        step: 3,
        title: "역할 지정(Persona) 기법 활용하기",
        desc: "AI에게 역할을 부여하면 훨씬 전문적인 답변을 얻을 수 있습니다. (예: '너는 10년 차 IT 테크 에디터야. 아래 글을 꼼꼼하게 교정해줘.')"
      },
      {
        step: 4,
        title: "⚙️ 핵심 기능 5가지 직접 눌러보고 사용해보기",
        desc: "대화창 주변의 아이콘들을 클릭해 다음의 핵심 기능들을 하나씩 체험해 보세요.\n\n1. **📎 파일 첨부 (클립 아이콘)**: 이메일 캡처본이나 긴 보고서 PDF를 업로드해 즉석 요약/분석을 실행합니다.\n2. **🎨 DALL-E 이미지 생성**: '귀여운 아기 고양이가 우주선에서 노는 모습 그려줘'와 같이 자유롭게 그리기 명령을 내려보세요.\n3. **🔍 실시간 웹 검색**: '오늘 발표된 AI 최신 동향 요약해줘'라고 요구하여 인터넷 실시간 정보를 얻을 수 있습니다.\n4. **🧩 GPT 탐색 (Explore GPTs)**: 좌측 메뉴에서 'GPT 탐색'을 눌러 특정 글쓰기 전문가, 코딩 마술사 등 전용 미니 비서들을 사용해 보세요.\n5. **📊 고급 데이터 분석**: 엑셀 CSV 파일을 첨부하고 '이 매출 데이터를 표와 분석 요약형 그래프로 그려줘'라고 말해 보세요."
      }
    ]
  },
  {
    id: "b2c3d4e5-f6a7-8b9c-0d1e-2f3a4b5c6d7e",
    name: "Midjourney",
    category: "이미지",
    difficulty: "중급",
    price_type: "유료",
    recent_update: "버전 6 알파 모델 출시 - 더 사실적이고 정밀한 텍스트 렌더링 지원",
    logo_icon: "Palette",
    tool_url: "https://midjourney.com",
    description: "단 몇 줄의 영문 프롬프트만으로 전문가 수준의 환상적인 원화, 콘셉트 아트, 디자인 시안을 생성해내는 대표 이미지 AI입니다.",
    guide_steps: [
      {
        step: 1,
        title: "디스코드(Discord) 가입 및 서버 참여",
        desc: "미드저니는 메신저 '디스코드' 앱 내에서 실행됩니다. 디스코드 계정을 만든 뒤 미드저니 웹사이트에서 서버 참여(Join the Beta)를 누릅니다."
      },
      {
        step: 2,
        title: "신입 채널(#newbies) 입장 및 이미지 생성",
        desc: "좌측 채널 목록에서 #newbies 중 하나에 들어간 후, 채팅창에 `/imagine` 명령어를 입력하고 활성화된 prompt 창에 영어 키워드를 적어 넣습니다."
      },
      {
        step: 3,
        title: "U(Upscale)와 V(Variation) 버튼 활용하기",
        desc: "생성 완료된 4장의 이미지 아래에 나오는 U(원하는 번호 확대)와 V(원하는 번호와 유사하게 재생성) 버튼을 눌러 디테일을 보정하고 다운로드합니다."
      }
    ]
  },
  {
    id: "c3d4e5f6-a7b8-9c0d-1e2f-3a4b5c6d7e8f",
    name: "Claude",
    category: "글쓰기",
    difficulty: "초급",
    price_type: "부분유료",
    recent_update: "Claude 3.5 Sonnet 모델 탑재 및 실시간 리액트 웹 뷰 'Artifacts' 기능 제공",
    logo_icon: "Sparkles",
    tool_url: "https://claude.ai",
    description: "자연스럽고 문학적인 문장 구사력과 뛰어난 장문 분석 능력을 지녔으며, 코딩 및 기획서 피드백에 최강의 성능을 보여줍니다.",
    guide_steps: [
      {
        step: 1,
        title: "클로드 회원가입 및 접속",
        desc: "claude.ai 웹사이트에 접속해 이메일 혹은 구글 계정으로 빠르게 회원가입 후 메인 대화창에 입장합니다."
      },
      {
        step: 2,
        title: "PDF/TXT 등 문서 첨부 기능 사용하기",
        desc: "클립 아이콘을 클릭하여 책 한 권 분량의 보고서나 논문을 업로드하고 '이 논문의 3가지 핵심 결론을 요약해줘'라고 명령해 보세요."
      },
      {
        step: 3,
        title: "아티팩트(Artifacts) 우측 패널 활성화",
        desc: "코드나 웹사이트 디자인 생성을 요청하면 우측에 별도 아티팩트 창이 열립니다. 실시간으로 완성 코드를 보면서 상호작용할 수 있습니다."
      }
    ]
  },
  {
    id: "d4e5f6a7-b8c9-0d1e-2f3a-4b5c6d7e8f9a",
    name: "v0.dev",
    category: "코딩",
    difficulty: "중급",
    price_type: "부분유료",
    recent_update: "Next.js & Tailwind CSS 코드 출력 및 실시간 브라우저 미리보기 모드 업그레이드",
    logo_icon: "Terminal",
    tool_url: "https://v0.dev",
    description: "프론트엔드 디자인 기획을 말로 설명하면, Vercel이 설계한 프리미엄 UI 코드를 Tailwind CSS 컴포넌트 형태로 완벽히 자동 생성해줍니다.",
    guide_steps: [
      {
        step: 1,
        title: "v0 대시보드 로그인",
        desc: "Github 또는 Vercel 계정으로 로그인하여 신규 캔버스를 생성합니다."
      },
      {
        step: 2,
        title: "만들고 싶은 화면 프롬프트 입력",
        desc: "예시: 'A modern profile dashboard with sky blue accents and dark mode support.' 와 같이 구체적인 UI 형태와 스타일을 텍스트로 지시합니다."
      },
      {
        step: 3,
        title: "리액트 컴포넌트 코드 복사 및 적용",
        desc: "우측 'Code' 탭을 선택한 뒤 `npx v0 add ...` 쉘 명령어로 프로젝트 터미널에서 실행하여 컴포넌트를 소스 코드에 즉시 추가합니다."
      }
    ]
  },
  {
    id: "e5f6a7b8-c9d0-1e2f-3a4b-5c6d7e8f9a0b",
    name: "Notion AI",
    category: "업무",
    difficulty: "초급",
    price_type: "부분유료",
    recent_update: "Q&A 기능 강화 - 노션 워크스페이스 내 모든 정보를 AI로 자동 요약 및 검색 지원",
    logo_icon: "FileText",
    tool_url: "https://notion.so",
    description: "널리 쓰이는 협업 툴인 노션 문서 상에 내장되어, 회의록 자동 요약, 어조 변경, 초안 자동 작성 등 오피스 업무 효율을 극대화합니다.",
    guide_steps: [
      {
        step: 1,
        title: "노션 페이지 생성 및 스페이스바 입력",
        desc: "노션 워크스페이스에서 새 페이지를 생성한 뒤, 빈 본문에서 스페이스바(Space)를 눌러 Notion AI 입력창을 호출합니다."
      },
      {
        step: 2,
        title: "보고서 초안 작성 요청하기",
        desc: "입력창에 '블로그 마케팅 기획서 초안 써줘' 혹은 '작성된 회의록 요약하고 할 일 리스트 뽑아줘' 등 단축 메뉴를 골라 실행합니다."
      },
      {
        step: 3,
        title: "어조 변경 및 글 다듬기 도구 활용",
        desc: "작성 완료된 텍스트 블록을 드래그한 뒤 'AI에게 요청' -> '전문적인 어조로 변경'을 선택해 비즈니스 이메일이나 격식 있는 제안서 톤으로 변경합니다."
      }
    ]
  }
];
