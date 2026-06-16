const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const profileRoutes = require("./routes/profileRoutes");
const leetcodeRoutes = require("./routes/leetcodeRoutes");
const analysisRoutes = require("./routes/analysisRoutes");
const aiRoutes = require("./routes/aiRoutes");
const recommendationRoutes = require("./routes/recommendationRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");
const { env } = require("./config/env");

const app = express();

const normalizeOrigin = (origin) => {
  try {
    const url = new URL(origin);
    return url.origin;
  } catch {
    return String(origin || "").trim().replace(/\/$/, "");
  }
};

const allowedOrigins = new Set(
  [env.clientUrl, ...env.corsOrigins]
    .map(normalizeOrigin)
    .filter(Boolean)
);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) {
        callback(null, true);
        return;
      }

      const requestOrigin = normalizeOrigin(origin);

      if (allowedOrigins.has(requestOrigin)) {
        callback(null, true);
        return;
      }

      if (env.nodeEnv !== "production") {
        const isLocalhost = (() => {
          try {
            const url = new URL(origin);
            return (
              (url.protocol === "http:" || url.protocol === "https:") &&
              (url.hostname === "localhost" || url.hostname === "127.0.0.1")
            );
          } catch {
            return false;
          }
        })();

        if (isLocalhost) {
          callback(null, true);
          return;
        }
      }

      callback(new Error(`CORS blocked for origin: ${requestOrigin}`));
    },
    credentials: true,
  })
);
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "ALGOTRACK AI API" });
});

app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/leetcode", leetcodeRoutes);
app.use("/api/analysis", analysisRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/recommendations", recommendationRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
