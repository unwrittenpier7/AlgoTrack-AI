const app = require("./app");
const { env } = require("./config/env");
const { logOpenRouterConfig } = require("./services/openRouterService");

logOpenRouterConfig();

app.listen(env.port, () => {
  console.log(`ALGOTRACK AI API running on port ${env.port}`);
});
