// The contact API lives in the Ardent Technicals backend, in src/portfolio.
// VITE_API_URL points a build or the dev server somewhere else.
const API_URL =
  import.meta.env.VITE_API_URL ??
  (import.meta.env.DEV ? "http://localhost:5110" : "https://api.ardenttechnicals.com.np");

// Resolves to "sent", "busy" (too many messages) or "failed", never throws
const sendMessage = async (message) => {
  try {
    const response = await fetch(`${API_URL}/api/portfolio/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(message),
      signal: AbortSignal.timeout(30000),
    });
    if (response.ok) return "sent";
    return response.status === 429 ? "busy" : "failed";
  } catch {
    return "failed";
  }
};

export default sendMessage;
