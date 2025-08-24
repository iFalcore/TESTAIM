import { createLogger, format, transports } from "winston";

// Configure logger with environment-aware settings
const logger = createLogger({
  level: process.env.NODE_ENV === "production" ? "info" : "debug",
  format: format.combine(
    format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    format.json()
  ),
  transports: [
    new transports.Console(),
    // Optional: Add file transport for production
    // new transports.File({ filename: 'logs/error.log', level: 'error' }),
    // new transports.File({ filename: 'logs/combined.log' }),
  ],
});

// Optional: Add client-side fallback for environments without Winston
// This is useful if you want to reuse the logger in client-side code
const clientLogger = {
  info: (...args: any[]) => console.log("[INFO]", ...args),
  error: (...args: any[]) => console.error("[ERROR]", ...args),
  debug: (...args: any[]) => console.debug("[DEBUG]", ...args),
};

export default process.env.NODE_ENV === "browser" ? clientLogger : logger;