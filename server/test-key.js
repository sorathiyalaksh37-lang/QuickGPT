// server/test-key.js
import 'dotenv/config';
import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY;

console.log('🔍 Testing Gemini API Key...');
console.log('📝 Key starts with:', apiKey ? apiKey.substring(0, 10) + '...' : 'NOT SET');

if (!apiKey) {
    console.error('❌ GEMINI_API_KEY not found in .env file');
    process.exit(1);
}

if (apiKey.startsWith('AQ.')) {
    console.log('⚠️ This looks like a Cloud Console API key (starts with AQ.)');
    console.log('📌 Make sure the Gemini API is ENABLED and the key is RESTRICTED to Gemini API');
    console.log('📌 Go to: https://console.cloud.google.com/apis/library/generativelanguage.googleapis.com');
    console.log('📌 Then: https://console.cloud.google.com/apis/credentials');
}

try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    
    console.log('🔄 Sending test request...');
    const result = await model.generateContent("Say 'Hello, API key is working!'");
    const response = await result.response.text();
    
    console.log('✅ SUCCESS! API key is valid.');
    console.log('📝 Response:', response);
} catch (error) {
    console.error('❌ Error:', error.message);
    
    if (error.message.includes('API_KEY_INVALID')) {
        console.log('\n🔧 To fix this:');
        console.log('1. Go to https://makersuite.google.com/app/apikey');
        console.log('2. Create a NEW API key (this will start with AIzaSy...)');
        console.log('3. OR go to Google Cloud Console and restrict your key to Gemini API');
        console.log('4. Update your .env file with the new key');
        console.log('5. Run this test again');
    }
}