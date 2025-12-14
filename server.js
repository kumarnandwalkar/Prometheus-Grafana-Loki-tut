const express = require("express");
const app = express();
const dosomeheavytask = require("./dosomeheavytask");
const client = require("prom-client");

const CollectDefaultMetrics = client.collectDefaultMetrics;
client.collectDefaultMetrics({ register: client.register });

const port = 8000;

app.get("/", (req, res) => {
  res.send("running");
});

app.get("/slow", async (req, res) => {
  try {
    const time = await dosomeheavytask();

    res.status(200).json({
      status: "Success",
      message: `Slow task completed in ${time} ms`
    });

  } catch (error) {
    res.status(500).json({
      status: "Failed",
      message: error.message
    });
  }
});

app.get("/metrics", async (req,res) =>
    {
        res.setHeader("Content-Type", client.register.contentType);
        const metrics = await client.register.metrics();
        res.send(metrics);
    });

app.listen(port, () => {
  console.log(`API testing server listening on ${port}`);
});
