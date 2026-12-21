export default function requestLogger(req, res, next) {
  const startedAt = performance.now();

  res.once("finish", () => {
    const durationMs = Math.round(performance.now() - startedAt);
    console.log(
      `${req.method} ${req.originalUrl} ${res.statusCode} ${durationMs}ms`,
    );
  });

  next();
}
