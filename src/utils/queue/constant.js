const DEFAULT_JOB_OPTIONS = {
  attempts: 3,
  backoff: {
    type: "exponential",
    delay: 5000,
  },
};

module.exports = { DEFAULT_JOB_OPTIONS };
