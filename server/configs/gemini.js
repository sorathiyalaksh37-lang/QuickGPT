import { GoogleGenerativeAI } from "@google/generative-ai";

// Available Gemini models (try different ones)
const AVAILABLE_MODELS = {
    FLASH: "gemini-2.0-flash",
    FLASH_LITE: "gemini-2.0-flash-lite",
    PRO: "gemini-1.5-pro",
    FLASH_1_5: "gemini-1.5-flash"
};

// Default model - change if needed
const DEFAULT_MODEL = AVAILABLE_MODELS.FLASH;

let genAI;
let modelName = DEFAULT_MODEL;

try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'your_gemini_api_key_here') {
        console.error('❌ GEMINI_API_KEY is not set in .env file');
        genAI = null;
    } else {
        genAI = new GoogleGenerativeAI(apiKey);
        console.log(`✅ Gemini AI initialized with model: ${modelName}`);
    }
} catch (error) {
    console.error('❌ Gemini AI initialization failed:', error.message);
    genAI = null;
}

export const getGeminiModel = () => {
    if (!genAI) {
        throw new Error('Gemini AI is not initialized. Please check your API key.');
    }
    return genAI.getGenerativeModel({ model: modelName });
};

export const getGeminiResponse = async (prompt, history = []) => {
    try {
        const model = getGeminiModel();
        
        const chat_session = model.startChat({
            history: history,
            generationConfig: {
                temperature: 0.7,
                maxOutputTokens: 500,
                topP: 0.9,
                topK: 30,
            },
        });
        
        const result = await chat_session.sendMessage(prompt);
        return await result.response.text();
    } catch (error) {
        console.error('Gemini API Error:', error.message);
        throw error;
    }
};

export const testGeminiConnection = async () => {
    if (!genAI) {
        return { success: false, error: 'Gemini not initialized' };
    }
    
    try {
        const model = genAI.getGenerativeModel({ model: modelName });
        const result = await model.generateContent("Say 'Connected!'");
        const response = await result.response.text();
        return { success: true, response };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

export default genAI;
export { modelName, AVAILABLE_MODELS };