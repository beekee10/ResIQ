const {GoogleGenAI} = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey:process.env.GOOGLE_GEMINI_API_KEY
})


