import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = API_KEY ? new GoogleGenerativeAI(API_KEY) : null;
const model = genAI?.getGenerativeModel({ model: "gemini-2.5-flash" });

/** แปลคำเดียว (ใช้กับ popup) */
export async function translateWord(word: string): Promise<string> {
  if (!model) return "❌ ไม่ได้ตั้งค่า API Key";
  const prompt = `แปลคำศัพท์ภาษาจีน "${word}" เป็นภาษาไทย โดยให้คำแปลหลักมาก่อน แล้วตามด้วยคำอธิบายบริบทหรือความหมายทางศิลปะ/กวี (ถ้ามี) ในวงเล็บ ตอบเป็นภาษาไทยเท่านั้น`;
  try {
    const result = await model.generateContent(prompt);
    return result.response.text().trim();
  } catch {
    return "⚠️ แปลไม่สำเร็จ";
  }
}

/** แปลข้อความหลายประโยคในครั้งเดียว */
export async function translateTextFull(text: string): Promise<string> {
  if (!model) return "❌ ไม่ได้ตั้งค่า API Key";
  const prompt = `แปลข้อความภาษาจีนต่อไปนี้เป็นภาษาไทยทีละประโยค โดย:
- แปลให้ถูกต้องตามหลักภาษาไทย (ความหมายมาตรฐาน)
- หลังคำแปลแต่ละประโยค ให้ใส่คำอธิบายเพิ่มเติมเกี่ยวกับบริบททางศิลปะ กวี หรือวัฒนธรรม (ถ้ามี) โดยขึ้นต้นด้วย "คำอธิบาย:" และต่อด้วยคำอธิบายนั้น
- ห้ามรวมประโยคหลายประโยคในบรรทัดเดียวกัน
- คงรูปแบบบรรทัดเดิมไว้

ข้อความ:
${text}`;

  try {
    const result = await model.generateContent(prompt);
    return result.response.text().trim();
  } catch {
    return "⚠️ แปลไม่สำเร็จ";
  }
}