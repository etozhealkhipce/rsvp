import { rateLimit, ipKeyGenerator } from "express-rate-limit";

const message = { message: "Too many attempts. Please try again later." };

/** wrong passwords: 10 per account and address in 15 minutes, successful logins don't count */
export const loginLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  keyGenerator: (req) =>
    `${ipKeyGenerator(req.ip ?? "")}|${String(req.body?.email ?? "").toLowerCase()}`,
  message,
});

/** new accounts: 20 per address in an hour */
export const registerLimit = rateLimit({ windowMs: 60 * 60 * 1000, limit: 20, message });

/** password checks of a signed-in user: 10 wrong ones per account in 15 minutes */
export const accountLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  keyGenerator: (req) => req.session.userId ?? ipKeyGenerator(req.ip ?? ""),
  message,
});
