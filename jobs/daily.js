// Runs every weekday at 8:00, Toronto time (xk.json). Posts a line to a webhook, like a Slack channel's.
export default async (request, context) => {
  const { scheduled_for } = await request.json();
  const text = `Good morning! Daily run for ${scheduled_for}.`;
  if (process.env.WEBHOOK_URL) await fetch(process.env.WEBHOOK_URL, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text }) });
  console.log(text);
  return "done";
};
