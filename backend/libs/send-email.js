import sgMail from "@sendgrid/mail";
import dotenv from "dotenv";

dotenv.config();

const apiKey = process.env.SEND_GRID_API?.trim() || process.env.SENDGRID_API_KEY?.trim();
const fromEmail = process.env.FROM_EMAIL?.trim();

export const sendEmail = async (to, subject, html) => {
  if (!apiKey || !fromEmail) {
    console.error("SendGrid configuration missing", {
      missingApiKey: !apiKey,
      missingFromEmail: !fromEmail,
    });
    return false;
  }

  try {
    sgMail.setApiKey(apiKey);
    const [response] = await sgMail.send({
      to,
      from: { email: fromEmail, name: "TaskHub" },
      subject,
      html,
    });

    console.info("SendGrid response", {
      status: response.statusCode,
      messageId: response.headers?.["x-message-id"],
    });
    return response.statusCode === 202;
  } catch (error) {
    console.error("SendGrid request failed", {
      status: error.response?.statusCode ?? error.code,
      errors: error.response?.body?.errors?.map(({ field, message }) => ({
        field, message,
      })),
    });
    return false;
  }
};
