const express = require("express");
const app = express();
const { createBullBoard } = require("@bull-board/api");
const { BullMQAdapter } = require("@bull-board/api/bullMQAdapter");
const { ExpressAdapter } = require("@bull-board/express");
const { sendMailQueue } = require("./src/utils/queue/queue");
const queueRouter = require("./src/email/routes");

const serverAdapter = new ExpressAdapter();
serverAdapter.setBasePath("/admin/queues");

createBullBoard({
  queues: [new BullMQAdapter(sendMailQueue)],
  serverAdapter,
});

app.use(express.json());

app.use("/admin/queues", serverAdapter.getRouter());
app.use("/api", queueRouter);

app.get("/", (req, res) => {
  res.send("Server is running on port 3000");
});

app.listen(3000, () => {
  console.log("Server is running on port", 3000);
});
