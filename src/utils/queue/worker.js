const { Worker } = require("bullmq");
const sendTestEmail = require("../nodeMailer");
const Redis = require("ioredis");

const connection = new Redis({
  maxRetriesPerRequest: null,
});

new Worker(
  "email",
  async (job) => {
    const { content, toMail, subject } = job.data;
    await sendTestEmail({ toMail, subject, content });
    console.log(`Mail Send to ${toMail}`);
  },
  { connection, concurrency: 10 },
);
