import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const generateCVContent = async (userData: any) => {
  const prompt = `Generate a professional, ATS-optimized CV content based on the following user data:
  ${JSON.stringify(userData, null, 2)}
  
  Provide suggestions for:
  1. Professional Summary (compelling and keyword-rich)
  2. Experience descriptions (using action verbs and quantifying achievements)
  3. Skills categorization
  4. Education formatting
  
  Return a JSON object with:
  {
    "summary": "string",
    "experience": [{"company": "string", "role": "string", "period": "string", "achievements": ["string"]}],
    "skills": [{"category": "string", "items": ["string"]}]
  }`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING },
          experience: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                company: { type: Type.STRING },
                role: { type: Type.STRING },
                period: { type: Type.STRING },
                achievements: { type: Type.ARRAY, items: { type: Type.STRING } }
              }
            }
          },
          skills: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                category: { type: Type.STRING },
                items: { type: Type.ARRAY, items: { type: Type.STRING } }
              }
            }
          }
        }
      }
    }
  });

  return JSON.parse(response.text || '{}');
};

export const getCareerAdvice = async (profile: any) => {
  const prompt = `Analyze this professional profile and provide career guidance:
  ${JSON.stringify(profile, null, 2)}
  
  Include:
  1. Recommended career paths
  2. Current industry trends relevant to them
  3. Estimated salary ranges for their level
  4. A 3-step personalized roadmap for growth
  
  Return a JSON object with:
  {
    "careerPaths": ["string"],
    "trends": ["string"],
    "salaryInsights": "string",
    "roadmap": ["string"]
  }`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          careerPaths: { type: Type.ARRAY, items: { type: Type.STRING } },
          trends: { type: Type.ARRAY, items: { type: Type.STRING } },
          salaryInsights: { type: Type.STRING },
          roadmap: { type: Type.ARRAY, items: { type: Type.STRING } }
        }
      }
    }
  });

  return JSON.parse(response.text || '{}');
};

export const analyzeSkillGap = async (userSkills: string[], targetJobDescription: string) => {
  const prompt = `Compare these user skills: ${userSkills.join(', ')} 
  with this job description: ${targetJobDescription}
  
  Identify:
  1. Missing critical skills
  2. Recommended courses or certifications
  3. Match percentage
  
  Return a JSON object with:
  {
    "missingSkills": ["string"],
    "recommendations": ["string"],
    "matchPercentage": number
  }`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          missingSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
          recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
          matchPercentage: { type: Type.NUMBER }
        }
      }
    }
  });

  return JSON.parse(response.text || '{}');
};

export const chatWithAssistant = async (message: string, context: any) => {
  const prompt = `You are a professional career assistant. Help the user with their request: "${message}"
  Context about the user: ${JSON.stringify(context, null, 2)}
  
  Provide helpful, encouraging, and professional advice.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt
  });

  return response.text;
};
