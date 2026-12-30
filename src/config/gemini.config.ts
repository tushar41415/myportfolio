export const GEMINI_API_KEY =
  import.meta.env.VITE_GEMINI_API_KEY || "XYXXXXXXXXX";
export const configured =
  !!GEMINI_API_KEY.trim() && GEMINI_API_KEY.trim() !== "XYXXXXXXXXX";
export const model = "gemini-3.1-flash-lite";
export const limits = {
  input: 1000,
  turns: 6,
  output: 768,
  cooldown: 3000,
  requests: 30,
  timeout: 45000,
};
