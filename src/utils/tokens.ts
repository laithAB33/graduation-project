import jwt from "jsonwebtoken";

const accessTokenSecret = process.env.JWT_ACCESS_SECRET;
const accessTokenExpiresIn = process.env.JWT_ACCESS_EXPIRES_IN ?? "15m";

export function createAccessToken(userId: string | number): string {
  if (!accessTokenSecret) {
    throw new Error("JWT_ACCESS_SECRET is not configured");
  }

  return jwt.sign({ sub: String(userId) }, accessTokenSecret, {
    expiresIn: accessTokenExpiresIn as jwt.SignOptions["expiresIn"],
  });
}

export function createToken(subject: string): string {
  return subject;
}
