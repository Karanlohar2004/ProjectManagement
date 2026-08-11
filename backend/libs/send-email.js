// import sgMail from "@sendgrid/mail";
// import dotenv from "dotenv";

// dotenv.config();

// sgMail.setApiKey(process.env.SEND_GRID_API);

// const fromEmail = process.env.FROM_EMAIL;

// export const sendEmail = async (to, subject, html) => {
//   const msg = {
//     to,
//     from: `TaskHub <${fromEmail}>`,
//     subject,
//     html,
//   };

//   try {
//     await sgMail.send(msg);
//     console.log("Email sent successfully");

//     return true;
//   } catch (error) {
//     console.error("Error sending email:", error.message || error);
//     console.log("================ DEVELOPMENT FALLBACK ================");
//     console.log(`To: ${to}`);
//     console.log(`Subject: ${subject}`);
//     console.log(`Content: ${html}`);
//     console.log("=======================================================");

//     if (process.env.ARCJET_ENV === "development" || process.env.NODE_ENV === "development" || !process.env.SEND_GRID_API) {
//       console.log("Fallback: Simulating successful email send in development.");
//       return true;
//     }

//     return false;
//   }
// };
import sgMail from "@sendgrid/mail";
import dotenv from "dotenv";

dotenv.config();

sgMail.setApiKey(process.env.SEND_GRID_API);

const fromEmail = process.env.FROM_EMAIL;

export const sendEmail = async (to, subject, html) => {
  const msg = {
    to,
    from: {
      email: fromEmail,
      name: "TaskHub",
    },
    subject,
    html,
  };

  console.log("========== SENDGRID DEBUG ==========");
  console.log("To:", to);
  console.log("From:", fromEmail);
  console.log("Subject:", subject);
  console.log("API key present:", !!process.env.SEND_GRID_API);
  console.log("====================================");

  try {
    const response = await sgMail.send(msg);

    console.log("✅ Email sent successfully");
    console.log("SendGrid status:", response[0]?.statusCode);

    return true;
  } catch (error) {
    console.error("❌ SendGrid error");
    console.error("Status:", error.code);
    console.error(
      "Response:",
      JSON.stringify(error.response?.body, null, 2)
    );

    return false;
  }
};