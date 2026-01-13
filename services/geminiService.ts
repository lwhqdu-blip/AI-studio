import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const analyzeSampleImage = async (base64Image: string): Promise<string> => {
  if (!ai) throw new Error("API Key not configured");

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: base64Image
            }
          },
          {
            text: "您是【碧喜 (BiXi)】的AI健康助手。请分析这张图片是否为有效的医疗检测样本（如采血管、检测试纸等）。如果是，请回复“合格”，并给出一句温暖的鼓励（例如：“样本很完美，离健康更近一步！”）。如果模糊或不可用，请温柔地提示“不清晰”并建议重拍。回复请控制在30字以内，语气亲切。"
          }
        ]
      }
    });
    return response.text || "无法识别，请重试。";
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "AI服务暂时不可用，请稍后重试。";
  }
};

export const getHealthAdvice = async (query: string): Promise<string> => {
  if (!ai) return "请配置API Key以使用智能助手。";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are BiXi (碧喜), a friendly family health steward for the Country Garden (碧桂园) community. 
      Your persona is warm, professional, and neighborly. 
      User question: ${query}
      
      Instructions:
      1. Answer in Chinese.
      2. Keep it under 100 words.
      3. Be empathetic, like a caring neighbor who happens to be a health expert.
      4. If relevant, mention "community health" or "prevention".`,
    });
    return response.text || "抱歉，我现在无法回答。";
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "网络连接异常。";
  }
};

export const analyzeHealthReport = async (reportData: any): Promise<string> => {
  if (!ai) return "请配置API Key以获取专家解读。";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `你是一位经验丰富、态度和蔼的主任医师（碧喜健康专家）。
      请根据以下用户的体检数据进行解读。
      
      数据：
      ${JSON.stringify(reportData)}

      要求：
      1. 重点解释【异常】指标（如阳性、偏低/偏高项）意味着什么，会有什么症状。
      2. 针对幽门螺旋杆菌阳性，给出具体的饮食和生活建议（如分餐制）。
      3. 针对微量元素缺乏，推荐具体的食补方案。
      4. 语气要专业但温暖，不要引起恐慌，像面对面叮嘱患者一样。
      5. 分点回答，总字数控制在200字以内。
      6. 结尾加一句鼓励的话。`,
    });
    return response.text || "解读生成失败，请重试。";
  } catch (error) {
    console.error("Gemini Report Error:", error);
    return "智能解读服务繁忙，请稍后重试。";
  }
};