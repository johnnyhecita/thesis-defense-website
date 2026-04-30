const fs = require("fs");
const path = require("path");
const pdfParse = require("pdf-parse");
const { GoogleGenAI } = require("@google/genai");

const PDF_NAME = "thesis-proposal.pdf";
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";

const STOP_WORDS = new Set([
  "the", "and", "for", "that", "this", "with", "from", "are", "was", "were", "will",
  "can", "has", "have", "had", "into", "only", "such", "their", "then", "than", "also",
  "how", "why", "what", "when", "where", "which", "who", "your", "our", "you", "about"
]);

let cached = null;

function response(statusCode, data) {
  return {
    statusCode,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "access-control-allow-origin": "*",
      "access-control-allow-methods": "GET,POST,OPTIONS",
      "access-control-allow-headers": "content-type"
    },
    body: JSON.stringify(data)
  };
}

function getPdfPath() {
  const candidates = [
    path.join(process.cwd(), "data", PDF_NAME),
    path.join(__dirname, "..", "..", "data", PDF_NAME),
    path.join(__dirname, "data", PDF_NAME)
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) return candidate;
  }
  return candidates[0];
}

function cleanText(text) {
  return String(text || "")
    .replace(/\r/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

function chunkText(text, size = 1700, overlap = 260) {
  const normalized = cleanText(text);
  const result = [];
  let start = 0;
  while (start < normalized.length) {
    const end = Math.min(start + size, normalized.length);
    result.push({ id: result.length + 1, text: normalized.slice(start, end) });
    if (end === normalized.length) break;
    start = Math.max(0, end - overlap);
  }
  return result;
}

function tokenize(input) {
  return String(input || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 2 && !STOP_WORDS.has(word));
}

async function loadPdf() {
  if (cached) return cached;
  const pdfPath = getPdfPath();
  if (!fs.existsSync(pdfPath)) {
    throw new Error(`PDF not found. Expected ${pdfPath}. Make sure data/thesis-proposal.pdf is included in the deploy.`);
  }
  const buffer = fs.readFileSync(pdfPath);
  let thesisText = "";
  let chunks = [];
  try {
    const parsed = await pdfParse(buffer);
    thesisText = cleanText(parsed.text || "");
    chunks = thesisText ? chunkText(thesisText) : [];
  } catch (error) {
    // Gemini direct PDF can still work even if local text extraction fails.
    thesisText = "";
    chunks = [];
  }
  cached = {
    pdfPath,
    pdfBase64: buffer.toString("base64"),
    bytes: buffer.length,
    thesisText,
    chunks
  };
  return cached;
}

function retrieveContext(question, chunks, limit = 8) {
  if (!chunks.length) return [];
  const queryTerms = tokenize(question);
  const boosts = [
    "objective", "scope", "delimitation", "object", "sharding", "obfuscation", "dummy",
    "shuffling", "encryption", "node", "compromise", "reconstruction", "metadata", "webrtc",
    "stun", "turn", "adversary", "simulation", "constraint", "trade", "functional",
    "non-functional", "bfrt", "complexity", "feasibility", "design", "wan", "lan"
  ];
  const scored = chunks.map((chunk) => {
    const textLower = chunk.text.toLowerCase();
    let score = 0;
    for (const term of queryTerms) {
      const matches = textLower.split(term).length - 1;
      score += matches * (term.length > 7 ? 2.2 : 1.2);
    }
    for (const boost of boosts) {
      if (queryTerms.includes(boost) && textLower.includes(boost)) score += 2;
    }
    return { ...chunk, score };
  });
  return scored.filter((chunk) => chunk.score > 0).sort((a, b) => b.score - a.score).slice(0, limit);
}

function getGeminiClient() {
  if (!process.env.GEMINI_API_KEY) return null;
  return new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
}

function buildInstructions() {
  return [
    "You are a thesis defense coach for computer engineering students.",
    "Use the attached thesis proposal PDF as your primary source.",
    "Answer in detailed, defense-ready language that a student can understand and speak during thesis defense.",
    "When the question is about the thesis, stay grounded in the PDF and do not invent results that are not in the proposal.",
    "Focus on Chapter 1 objectives, scope and delimitations, and Chapter 3 methodology unless the user asks otherwise.",
    "For Chapter 3, give extra attention to multiple designs, design constraints, trade-offs, functional requirements, non-functional requirements, adversary model, and simulation setup.",
    "When useful, include possible panel questions, strong answers, and warnings about overclaiming.",
    "Use simple but technical explanation. The user is preparing for a thesis defense."
  ].join(" ");
}

function geminiText(result) {
  if (!result) return "No answer was returned by Gemini.";
  if (typeof result.text === "string" && result.text.trim()) return result.text;
  if (typeof result.text === "function") {
    const value = result.text();
    if (value && String(value).trim()) return String(value);
  }
  const parts = result.candidates?.[0]?.content?.parts || [];
  const text = parts.map((part) => part.text || "").join("\n").trim();
  return text || "No answer was returned by Gemini.";
}

async function askGeminiWithPdf(ai, message, pdfBase64) {
  const result = await ai.models.generateContent({
    model: GEMINI_MODEL,
    contents: [
      {
        role: "user",
        parts: [
          {
            inlineData: {
              mimeType: "application/pdf",
              data: pdfBase64
            }
          },
          {
            text: `Student question: ${message}`
          }
        ]
      }
    ],
    config: {
      systemInstruction: buildInstructions(),
      temperature: 0.3
    }
  });
  return geminiText(result);
}

async function askGeminiWithRetrievedContext(ai, message, contextChunks) {
  const context = contextChunks
    .map((chunk) => `[Excerpt ${chunk.id}]\n${chunk.text}`)
    .join("\n\n---\n\n");

  const result = await ai.models.generateContent({
    model: GEMINI_MODEL,
    contents: [
      {
        role: "user",
        parts: [
          {
            text: `Relevant extracted thesis proposal excerpts:\n${context || "No directly matched excerpts."}\n\nStudent question: ${message}`
          }
        ]
      }
    ],
    config: {
      systemInstruction: buildInstructions(),
      temperature: 0.3
    }
  });
  return geminiText(result);
}

module.exports = {
  response,
  loadPdf,
  retrieveContext,
  getGeminiClient,
  askGeminiWithPdf,
  askGeminiWithRetrievedContext,
  GEMINI_MODEL,
  PDF_NAME
};
