import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini with API key
let genAI;
try {
    genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    console.log('✅ Gemini AI initialized successfully');
} catch (error) {
    console.error('❌ Failed to initialize Gemini AI:', error.message);
    genAI = null;
}

export const getGeminiModel = () => {
    if (!genAI) {
        throw new Error('Gemini AI is not initialized. Please check your API key.');
    }
    return genAI.getGenerativeModel({ model: "gemini-pro" });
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

export default genAI;