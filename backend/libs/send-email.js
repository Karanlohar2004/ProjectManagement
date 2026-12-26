import "dotenv/config";

export const sendEmail = async (to, subject, html) => {
  const key = process.env.BREVO_API_KEY?.trim();
  const sender = process.env.FROM_EMAIL?.trim();
  if (!key || !sender) {
    console.error("Brevo configuration missing", {
      missingKey: !key,
      missingSender: !sender,
    });
    return false;
  }

  try {
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      redirect: "error",
      signal: AbortSignal.timeout(15000),
      headers: {
        "api-key": key,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        sender: { name: "TaskHub", email: sender },
        to: [{ email: to }],
        subject,
        htmlContent: html,
      }),
    });

    const result = await response.json().catch(() => null);
    if (response.status !== 201 || !result?.messageId) {
      console.error("Brevo email rejected", {
        status: response.status,
        code: result?.code,
      });
      return false;
    }

    console.info("Brevo email accepted", { messageId: result.messageId });
    return true;
  } catch (error) {
    // Never log request headers or HTML containing account tokens.
    console.error("Brevo request failed", { reason: error.name });
    return false;
  }
};
