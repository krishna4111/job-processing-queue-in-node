const { sendMailQueue } = require("../utils/queue/queue");
const { makeRandomEmail } = require("./helper");
const { DEFAULT_JOB_OPTIONS } = require("../utils/queue/constant");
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
    jobs.push({
      name: `Send-Mail-to-${toMail}`,
      data: job,
      options: DEFAULT_JOB_OPTIONS,
    });
  }
  await sendMailQueue.addBulk(jobs);
};

module.exports = {
  sendMail,
};
