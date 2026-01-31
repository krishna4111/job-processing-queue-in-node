const { Queue } = require("bullmq");
const Redis = require("ioredis");

const connection = new Redis({
  maxRetriesPerRequest: null,
});

const sendMailQueue = new Queue("email", {
  connection,
});

module.exports = {
  sendMailQueue,
};
