
import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = "AIzaSyDEvy8IejanQGDZp80btiWl92GtxiQB0WE"; 
const genAI = new GoogleGenerativeAI(apiKey);

async function listModels() {
    // List of potential model names to try
    const modelsToTry = [
        "gemini-1.5-flash", 
        "gemini-1.5-pro", 
        "gemini-pro", 
        "gemini-1.0-pro",
        "gemini-1.5-flash-latest",
        "gemini-1.5-pro-latest"
    ];
    
    console.log("Starting model check...");

    for (const modelName of modelsToTry) {
        process.stdout.write(`Testing ${modelName}... `);
        try {
            const m = genAI.getGenerativeModel({ model: modelName });
            const result = await m.generateContent("Hi");
            console.log(`SUCCESS!`);
            console.log(` WORKING MODEL: ${modelName}`);
            return; 
        } catch (error) {
            console.log(`FAILED.`);
            // Only print simplified error to avoid noise
            if (error.message.includes("404")) console.log("  -> 404 Not Found");
            else if (error.message.includes("403")) console.log("  -> 403 Forbidden");
            else console.log("  -> " + error.message.substring(0, 50));
        }
    }
    console.log("All models failed.");
}

listModels();
