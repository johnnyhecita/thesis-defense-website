const {
  response,
  loadPdf,
  retrieveContext,
  getGeminiClient,
  askGeminiWithPdf,
  askGeminiWithRetrievedContext,
  PDF_NAME
} = require("./common");

exports.handler = async function(event) {
  if (event.httpMethod === "OPTIONS") return response(204, {});
  if (event.httpMethod !== "POST") return response(405, { error: "Method not allowed." });

  try {
    const body = event.body ? JSON.parse(event.body) : {};
    const message = String(body.message || "").trim();
    if (!message) return response(400, { error: "Message is required." });

    const ai = getGeminiClient();
    if (!ai) {
      return response(400, {
        error: "Gemini API key is missing.",
        detail: "Add GEMINI_API_KEY in Netlify Site settings > Environment variables, then redeploy."
      });
    }

    const pdf = await loadPdf();
    const contextChunks = retrieveContext(message, pdf.chunks, 8);

    try {
      const answer = await askGeminiWithPdf(ai, message, pdf.pdfBase64);
      return response(200, {
        mode: "netlify-gemini-direct-pdf",
        answer,
        sources: [PDF_NAME]
      });
    } catch (pdfError) {
      const answer = await askGeminiWithRetrievedContext(ai, message, contextChunks);
      return response(200, {
        mode: "netlify-gemini-extracted-context-backup",
        answer: `${answer}\n\n[Note: Direct PDF input was rejected by the API/model, so the backend used Gemini with extracted thesis excerpts instead.]`,
        sources: contextChunks.map((chunk) => chunk.id)
      });
    }
  } catch (error) {
    return response(500, {
      error: "The Netlify Function was reached, but the Gemini request failed.",
      detail: error.message
    });
  }
};
