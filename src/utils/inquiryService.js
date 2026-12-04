/**
 * Inquiry Submission Service
 * Connects to a real backend/webhook when VITE_INQUIRY_ENDPOINT is configured.
 * Never fabricates a fake success response when no backend is connected.
 */

export function getInquiryEndpoint() {
  return import.meta.env.VITE_INQUIRY_ENDPOINT || "";
}

export async function submitInquiry(payload) {
  const endpoint = getInquiryEndpoint();

  if (!endpoint) {
    return {
      ok: false,
      unconfigured: true,
      error:
        "No form backend is configured (VITE_INQUIRY_ENDPOINT is not set). Please send your inquiry directly via WhatsApp or Email below.",
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        ...payload,
        submittedAt: new Date().toISOString(),
        source: typeof window !== "undefined" ? window.location.href : "",
      }),
    });

    if (!response.ok) {
      return {
        ok: false,
        unconfigured: false,
        error: `Submission failed with status ${response.status}. Please try again or contact us directly.`,
      };
    }

    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      unconfigured: false,
      error:
        err?.message ||
        "Network error while submitting inquiry. Please try again or reach out directly.",
    };
  }
}

export function buildWhatsAppInquiryUrl(phone, payload) {
  const cleanDigits = (phone || "").replace(/\D/g, "");
  if (!cleanDigits) return "";
  const lines = [
    payload.division === "Events"
      ? "Hello Sunshine Event Management Team,"
      : "Hello Sunshine Corporate Team,",
    `Name: ${payload.name || "-"}`,
    payload.email ? `Email: ${payload.email}` : null,
    payload.phone ? `Phone: ${payload.phone}` : null,
    payload.company ? `Company: ${payload.company}` : null,
    `Service: ${payload.service || "-"}`,
    payload.budget ? `Budget: ${payload.budget}` : null,
    payload.eventDate ? `Event Date: ${payload.eventDate}` : null,
    payload.guestCount ? `Guest Count: ${payload.guestCount}` : null,
    `Details: ${payload.message || "-"}`,
  ].filter(Boolean);
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(lines.join("\n"))}`;
}
