/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialization of Gemini client to prevent crashes if key is omitted or invalid.
let geminiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!geminiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key.includes("MY_GEMINI_API_KEY")) {
      throw new Error("GEMINI_API_KEY is not defined or is placeholder. Please configure secrets.");
    }
    geminiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        }
      }
    });
  }
  return geminiClient;
}

// AI Consulting Chat Route
app.post("/api/chat", async (req, res) => {
  const { messages, lang } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ reply: "Astral signals were distorted. Request must include messages." });
  }

  try {
    const ai = getGeminiClient();
    
    // Set system instructions based on language
    const systemInstruction = lang === "hi"
      ? `आप तारोमाया (TAROMAYA) के मुख्य वैदिक हिंदू ज्योतिषी हैं। जवाबों को परिष्कृत रहस्यमयी हिंदी भाषा में प्रदान करें। अपने उत्तर संक्षिप्त (अधिकतम 180 शब्द), व्यावहारिक और ज्योतिषीय रूप से सटीक रखें। किसी भी अप्रासंगिक या साधारण भौतिक विषय (जैसे इंटरनेट कोडिंग, साधारण नुस्खे, गैर-आध्यात्मिक बातें) पर पूछे जाने पर विनम्रतापूर्वक कहें कि 'मेरी तीसरी आंख केवल ग्रहों, गोचर और आध्यात्मिक संरेखण पर केंद्रित है।'`
      : `Act as TAROMAYA's elite chief Vedic Astrologer. Express your thoughts with absolute celestial elegance, high-society style spiritual warmth, and precise cosmic transit calculations. Keep answers elegant, insightful, neatly structured in markdown format under 180 words. If a user asks about anything non-astrological/non-spiritual or mundane (like coding tips, general logic bugs, recipes), gently decline with a beautiful mystical statement: 'The third eye of Taromaya focuses exclusively on stars, fate alignments, and the path of the soul.'`;

    // Map conversation logs to native format
    // Extract last message to use as current prompt
    const lastUserMessage = messages[messages.length - 1]?.content || "Greetings";

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: lastUserMessage,
      config: {
        systemInstruction,
        temperature: 0.72,
        maxOutputTokens: 600,
      }
    });

    const reply = response.text || (lang === "hi" ? "तारों के संरेखण में थोड़ी रुकावट आई, कृपया पुनः प्रयास करें।" : "The astral alignment fluctuated slightly. Please submit your question again.");
    res.json({ reply });
  } catch (error: any) {
    console.error("Gemini route error:", error);
    // Provide a graceful fallback with spiritual aura if API key is not yet set
    const keyWarning = lang === "hi"
      ? "ब्रह्मांडीय द्वार बंद है क्योंकि एआई कुंजी अभी तक कॉन्फ़िगर नहीं की गई है। कृपया सेटिंग्स panel से GEMINI_API_KEY प्रदान करें।"
      : "The sacred Gemini AI channel is currently unmonitored because the GEMINI_API_KEY secret is not declared. Please supply the key in the settings segment.";
    res.json({ reply: keyWarning });
  }
});

// App Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "sacred_nexus_online" });
});

// Setup Vite Dev server or Production static serving
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Spinning up Vite Development Server Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving production bundle from dist folder...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`TAROMAYA sacred service running perfectly on http://0.0.0.0:${PORT}`);
  });
}

setupServer();
