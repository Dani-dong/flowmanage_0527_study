import { createClient } from "@supabase/supabase-js";
import { mockTools, AITool } from "../data/mockTools";

export interface AITip {
  id: string;
  tool_id: string;
  title: string;
  content: string;
  author_name: string;
  password?: string;
  created_at: string;
  // Join helper
  tool_name?: string;
}

export interface AIComment {
  id: string;
  tip_id: string;
  author_name: string;
  content: string;
  created_at: string;
}

// 1. Initialize Supabase Client dynamically
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const isSupabaseConfigured =
  supabaseUrl.trim() !== "" && supabaseAnonKey.trim() !== "";

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

console.log(
  isSupabaseConfigured
    ? "Supabase database client initialized successfully."
    : "Supabase keys missing. Running in LocalStorage Hybrid Mode."
);

// 2. High-Fidelity Local Mock Database Engine
const LOCAL_TIPS_KEY = "ai_easy_guide_tips";
const LOCAL_COMMENTS_KEY = "ai_easy_guide_comments";

const initialSampleTips: AITip[] = [
  {
    id: "tip-1111-2222-3333-4444",
    tool_id: "a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d", // ChatGPT
    title: "영어가 막힐 땐 한글로 쓰지 말고 '번역 프롬프트'를 이용하세요",
    content: "ChatGPT 대화 시 한글로 직접 길게 질문하면 답변 속도도 느리고 답변 질도 가끔 떨어집니다. DeepL 같은 도구를 쓰거나, ChatGPT 대화창 자체에 '내가 지금부터 한글로 말할 테니 구글 번역기처럼 바로 영어로 대칭해서 번역해줘'라고 선언해 둔 뒤, 번역된 영어 질의를 복사해서 새로운 대화창에 던지면 훨씬 깊이 있는 명품 답변이 나옵니다. 초보분들 강추합니다!",
    author_name: "프롬프트고수",
    password: "1234",
    created_at: "2026-05-30T04:20:00.000Z"
  },
  {
    id: "tip-2222-3333-4444-5555",
    tool_id: "b2c3d4e5-f6a7-8b9c-0d1e-2f3a4b5c6d7e", // Midjourney
    title: "실사 사진 만들 때 치트키 키워드 및 화면 비율 공유",
    content: "실제 카메라로 찍은 듯한 극실사 인물 사진을 만들고 싶으시면 프롬프트 맨 뒤에 `shot on 35mm lens, photorealistic, depth of field, natural lighting --ar 16:9` 조합을 덧붙여 보세요. 추가로 `--stylize 250` 옵션을 주면 미드저니가 너무 오버스럽지 않고 자연스러우면서도 예술성 높은 고화질 컷으로 완성해 줍니다. 썸네일 만들 때 아주 유용해요.",
    author_name: "렌즈보정가",
    password: "1234",
    created_at: "2026-05-31T09:12:00.000Z"
  },
  {
    id: "tip-3333-4444-5555-6666",
    tool_id: "c3d4e5f6-a7b8-9c0d-1e2f-3a4b5c6d7e8f", // Claude
    title: "클로드 Artifacts 창에서 즉석 게임 구현하는 꿀팁",
    content: "Claude 3.5 Sonnet 모델에게 '리액트로 간단한 벽돌 깨기 게임 만들어줘'라고 하면 우측 아티팩트 창에 게임 캔버스가 바로 열립니다. 거기서 마우스로 직접 게임을 플레이해보면서 '공 속도를 조금만 늦추고 벽돌 색깔을 에메랄드 톤으로 바꿔줘'라고 수정 요구하면 실시간으로 코드가 빌드되면서 반영됩니다. 웹 코딩 입문자분들에게 아주 유용한 놀이터입니다.",
    author_name: "코드노마드",
    password: "1234",
    created_at: "2026-06-01T01:30:00.000Z"
  }
];

const initialSampleComments: AIComment[] = [
  {
    id: "comment-111",
    tip_id: "tip-1111-2222-3333-4444",
    author_name: "AI러버",
    content: "와, 진짜 영어로 변역해서 물어보니까 답변 퀄리티 깊이가 3배는 달라지네요! 꿀팁 감사합니다.",
    created_at: "2026-05-30T06:15:00.000Z"
  },
  {
    id: "comment-222",
    tip_id: "tip-1111-2222-3333-4444",
    author_name: "초보코더",
    content: "요즘은 한글 번역 플러그인 깔아놓고 쓰면 자동으로 처리해줘서 더 편하더라고요!",
    created_at: "2026-05-30T11:45:00.000Z"
  },
  {
    id: "comment-333",
    tip_id: "tip-2222-3333-4444-5555",
    author_name: "아트 디렉터",
    content: "비율(--ar 16:9) 옵션 빼먹었었는데, 추가하니까 시원하게 와이드 뷰로 잘 뽑히네요. 진짜 치트키입니다.",
    created_at: "2026-05-31T14:30:00.000Z"
  }
];

// Helper to initialize local storage
const initializeLocalStorage = () => {
  if (typeof window === "undefined") return;
  if (!localStorage.getItem(LOCAL_TIPS_KEY)) {
    localStorage.setItem(LOCAL_TIPS_KEY, JSON.stringify(initialSampleTips));
  }
  if (!localStorage.getItem(LOCAL_COMMENTS_KEY)) {
    localStorage.setItem(LOCAL_COMMENTS_KEY, JSON.stringify(initialSampleComments));
  }
};

// 3. Unified DB API Abstraction
export const db = {
  // A. Fetch Tools
  async getTools(): Promise<AITool[]> {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase
        .from("tools")
        .select("*")
        .order("created_at", { ascending: true });
      if (!error && data) return data as AITool[];
      console.warn("Supabase tools select failed, falling back to mock tools:", error);
    }
    return mockTools;
  },

  // B. Fetch Tips
  async getTips(toolId?: string): Promise<AITip[]> {
    if (isSupabaseConfigured && supabase) {
      let query = supabase
        .from("tips")
        .select(`
          id, tool_id, title, content, author_name, created_at,
          tools ( name )
        `)
        .order("created_at", { ascending: false });

      if (toolId) {
        query = query.eq("tool_id", toolId);
      }

      const { data, error } = await query;
      if (!error && data) {
        return data.map((d: any) => ({
          id: d.id,
          tool_id: d.tool_id,
          title: d.title,
          content: d.content,
          author_name: d.author_name,
          created_at: d.created_at,
          tool_name: d.tools?.name || "알 수 없는 도구"
        }));
      }
      console.warn("Supabase tips select failed, falling back to LocalStorage:", error);
    }

    // Local Storage Fallback
    initializeLocalStorage();
    const rawTips = localStorage.getItem(LOCAL_TIPS_KEY);
    if (!rawTips) return [];
    let tips: AITip[] = JSON.parse(rawTips);

    if (toolId) {
      tips = tips.filter((t) => t.tool_id === toolId);
    }

    // Add tool_name mapper for mock
    return tips.map((t) => {
      const tool = mockTools.find((mt) => mt.id === t.tool_id);
      return {
        ...t,
        tool_name: tool ? tool.name : "알 수 없는 도구"
      };
    });
  },

  // C. Create Tip
  async createTip(tip: Omit<AITip, "id" | "created_at">): Promise<AITip> {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase
        .from("tips")
        .insert([tip])
        .select()
        .single();
      if (!error && data) return data as AITip;
      console.warn("Supabase tip insert failed, falling back to LocalStorage:", error);
    }

    // Local Storage Fallback
    initializeLocalStorage();
    const rawTips = localStorage.getItem(LOCAL_TIPS_KEY);
    const tips: AITip[] = rawTips ? JSON.parse(rawTips) : [];

    const newTip: AITip = {
      ...tip,
      id: "tip-" + Math.random().toString(36).substr(2, 9),
      created_at: new Date().toISOString()
    };

    tips.unshift(newTip);
    localStorage.setItem(LOCAL_TIPS_KEY, JSON.stringify(tips));
    
    // Add tool_name mapper
    const tool = mockTools.find((mt) => mt.id === newTip.tool_id);
    return {
      ...newTip,
      tool_name: tool ? tool.name : "알 수 없는 도구"
    };
  },

  // D. Delete Tip (with Password Verification)
  async deleteTip(tipId: string, passwordInput: string): Promise<boolean> {
    if (isSupabaseConfigured && supabase) {
      // Fetch password to verify first
      const { data: tipData, error: fetchErr } = await supabase
        .from("tips")
        .select("password")
        .eq("id", tipId)
        .single();

      if (!fetchErr && tipData) {
        if (tipData.password === passwordInput) {
          const { error: delErr } = await supabase
            .from("tips")
            .delete()
            .eq("id", tipId);
          return !delErr;
        } else {
          throw new Error("비밀번호가 일치하지 않습니다.");
        }
      }
      console.warn("Supabase delete failed, falling back to LocalStorage:", fetchErr);
    }

    // Local Storage Fallback
    initializeLocalStorage();
    const rawTips = localStorage.getItem(LOCAL_TIPS_KEY);
    if (!rawTips) return false;
    const tips: AITip[] = JSON.parse(rawTips);

    const tipIdx = tips.findIndex((t) => t.id === tipId);
    if (tipIdx === -1) return false;

    if (tips[tipIdx].password === passwordInput) {
      tips.splice(tipIdx, 1);
      localStorage.setItem(LOCAL_TIPS_KEY, JSON.stringify(tips));

      // Cascade delete comments
      const rawComments = localStorage.getItem(LOCAL_COMMENTS_KEY);
      if (rawComments) {
        const comments: AIComment[] = JSON.parse(rawComments);
        const filteredComments = comments.filter((c) => c.tip_id !== tipId);
        localStorage.setItem(LOCAL_COMMENTS_KEY, JSON.stringify(filteredComments));
      }
      return true;
    } else {
      throw new Error("비밀번호가 일치하지 않습니다.");
    }
  },

  // E. Fetch Comments
  async getComments(tipId: string): Promise<AIComment[]> {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase
        .from("comments")
        .select("*")
        .eq("tip_id", tipId)
        .order("created_at", { ascending: true });
      if (!error && data) return data as AIComment[];
      console.warn("Supabase comments select failed, falling back to LocalStorage:", error);
    }

    // Local Storage Fallback
    initializeLocalStorage();
    const rawComments = localStorage.getItem(LOCAL_COMMENTS_KEY);
    if (!rawComments) return [];
    const comments: AIComment[] = JSON.parse(rawComments);
    return comments
      .filter((c) => c.tip_id === tipId)
      .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime());
  },

  // F. Create Comment
  async createComment(comment: Omit<AIComment, "id" | "created_at">): Promise<AIComment> {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase
        .from("comments")
        .insert([comment])
        .select()
        .single();
      if (!error && data) return data as AIComment;
      console.warn("Supabase comment insert failed, falling back to LocalStorage:", error);
    }

    // Local Storage Fallback
    initializeLocalStorage();
    const rawComments = localStorage.getItem(LOCAL_COMMENTS_KEY);
    const comments: AIComment[] = rawComments ? JSON.parse(rawComments) : [];

    const newComment: AIComment = {
      ...comment,
      id: "comment-" + Math.random().toString(36).substr(2, 9),
      created_at: new Date().toISOString()
    };

    comments.push(newComment);
    localStorage.setItem(LOCAL_COMMENTS_KEY, JSON.stringify(comments));
    return newComment;
  }
};
