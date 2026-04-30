const { response, loadPdf, GEMINI_MODEL } = require("./common");

exports.handler = async function(event) {
  if (event.httpMethod === "OPTIONS") return response(204, {});
  try {
    const pdf = await loadPdf();
    return response(200, {
      ok: true,
      pdf_loaded: true,
      chunks: pdf.chunks.length,
      gemini_enabled: Boolean(process.env.GEMINI_API_KEY),
      model: GEMINI_MODEL,
      chat_mode: "netlify-gemini-direct-pdf"
    });
  } catch (error) {
    return response(500, {
      ok: false,
      pdf_loaded: false,
      pdf_load_error: error.message,
      chunks: 0,
      gemini_enabled: Boolean(process.env.GEMINI_API_KEY),
      model: GEMINI_MODEL,
      chat_mode: "netlify-gemini-direct-pdf"
    });
  }
};
