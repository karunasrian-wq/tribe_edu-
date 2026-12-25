export function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

export function errorHandler(err, _req, res, next) {
  console.error(err);

  // A response that is already streaming cannot be replaced.
  if (res.headersSent) return next(err);

  if (err.name === "CastError") {
    return res.status(400).json({ message: "Invalid ID or value." });
  }
  if (err.code === 11000) {
    return res.status(409).json({ message: "That record already exists." });
  }
  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(413).json({ message: "PDF size must be below 4 MB." });
  }

  const status =
    err.statusCode ||
    err.status ||
    (err.name === "ValidationError" || err.name === "MulterError" ? 400 : 500);

  res.status(status).json({
    message:
      status >= 500 && process.env.NODE_ENV === "production"
        ? "Internal server error"
        : err.message || "Internal server error"
  });
}
