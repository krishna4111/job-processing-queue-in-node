const { sendMailQueue } = require("../utils/queue/queue");
const { makeRandomEmail } = require("./helper");

const sendMail = async (req, res) => {
  try {
    const { subject, content } = req.body;

    sendMailToQueue({ subject, content });

    return res.status(200).json({
      success: true,
      message: "mail added in the queue",
    });
  } catch (error) {
    console.log(`Error when sending mails ${error}`);
  }
};

const sendMailToQueue = async ({ subject, content }) => {
  let jobs = [];
  for (let i = 0; i < 800; i++) {
    const toMail = makeRandomEmail();

    const job = {
      toMail,
      subject,
      content,
    };
    jobs.push({ name: `Send-Mail-to-${toMail}`, data: job });
  }
  await sendMailQueue.addBulk(jobs);
};

module.exports = {
  sendMail,
};
