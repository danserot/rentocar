import { STATUS_CODES } from "node:http";

export default function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  const status = err.status ?? err.statusCode;
  if (Number.isInteger(status) && status >= 400 && status < 500) {
    const message = err.type === "entity.parse.failed"
      ? "Invalid JSON"
      : (STATUS_CODES[status] ?? "Request failed");
    return res.status(status).json({ message });
  }

  console.error(err);
  return res.status(500).json({ message: "Internal server error" });
}
