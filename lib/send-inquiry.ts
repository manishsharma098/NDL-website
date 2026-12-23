export async function sendInquiry(payload: {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  details: string;
  inquiry?: string;
  source: string;
}) {
  const response = await fetch("/api/inquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = (await response.json()) as { ok?: boolean; error?: string };
  if (!response.ok || !data.ok) {
    throw new Error(data.error || "Could not send the message. Please try again.");
  }
}
