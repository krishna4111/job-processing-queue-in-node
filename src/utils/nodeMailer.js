const nodemailer = require("nodemailer");
const { createTransporter } = require("./mailTransporter");

async function sendTestEmail({ toMail, content, subject }) {
  try {
    // Create a transporter
    const transporter = await createTransporter();

    const { user } = transporter.options.auth;

    // Send a test message
    const info = await transporter.sendMail({
      from: user,
      to: toMail,
      subject: subject,
      text: content,
      html: "<p>This message was sent using <b>Ethereal</b>.</p>",
    });

    console.log("Message sent: %s", info.messageId);
    console.log("Preview: %s", nodemailer.getTestMessageUrl(info));
  } catch (error) {
    console.log(`Error when try to send Test mails ${error}`);
  }
}

module.exports = sendTestEmail;
