import 'dotenv/config';
import { GoogleGenerativeAI } from "@google/generative-ai";

// Available Gemini models
const models = [
    "gemini-2.0-flash",
    "gemini-2.0-flash-lite", 
    "gemini-1.5-pro",
    "gemini-1.5-flash"
];

const testGemini = async () => {
    console.log('🔍 Testing Gemini API Key and Models...');
    
    const apiKey = process.env.GEMINI_API_KEY;
    
    if (!apiKey) {
        console.error('❌ GEMINI_API_KEY not found in .env file');
        console.log('\n📝 Please add your API key to .env file:');
        console.log('GEMINI_API_KEY=your_key_here');
        return;
    }
    
    if (apiKey === 'your_gemini_api_key_here') {
        console.error('❌ Please replace "your_gemini_api_key_here" with your actual API key');
        console.log('\n📝 Get your API key from: https://makersuite.google.com/app/apikey');
        return;
    }
    
    try {
        const genAI = new GoogleGenerativeAI(apiKey);
        
        // Test each model
        let workingModel = null;
        let testResults = [];
        
        for (const modelName of models) {
            try {
                console.log(`\n🔄 Testing model: ${modelName}...`);
                const model = genAI.getGenerativeModel({ model: modelName });
                const result = await model.generateContent("Say 'Hello'");
                const response = await result.response.text();
                console.log(`✅ ${modelName} - WORKING! Response: ${response}`);
                if (!workingModel) {
                    workingModel = modelName;
                }
                testResults.push({ model: modelName, status: '✅ WORKING', response });
            } catch (error) {
                console.log(`❌ ${modelName} - FAILED: ${error.message}`);
                testResults.push({ model: modelName, status: '❌ FAILED', error: error.message });
            }
        }
        
        console.log('\n📊 Test Results:');
        console.log('─'.repeat(50));
        testResults.forEach(r => console.log(`${r.status} ${r.model}`));
        console.log('─'.repeat(50));
        
        if (workingModel) {
            console.log(`\n✅ Recommended model to use: ${workingModel}`);
            console.log(`📝 Update modelName in messageController.js to: "${workingModel}"`);
        } else {
            console.log('\n❌ No working models found. Please check your API key.');
            console.log('📝 Get a new API key from: https://makersuite.google.com/app/apikey');
        }
        
    } catch (error) {
        console.error('❌ Error:', error.message);
    }
};

testGemini();