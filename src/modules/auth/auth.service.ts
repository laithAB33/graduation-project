import { AppError } from "../../utils/AppError";
import { hashPassword, verifyPassword } from "../../utils/hash";
import { createAccessToken } from "../../utils/tokens";
import { authRepository } from "./auth.repository";
import { LoginSchema, RegisterSchema } from "./auth.schemas";

export async function registerUser(data: RegisterSchema) {
  const email = data.email.toLowerCase();
  const existingUser = await authRepository.findByEmail(email);

  if (existingUser) {
    throw AppError.conflict("Email is already registered", "EMAIL_ALREADY_EXISTS");
  }

  const passwordHash = await hashPassword(data.password);

  const user = await authRepository.createUser({
    email,
    passwordHash,
    fullName: data.full_name,
  });

  const accessToken = createAccessToken(user.id);

  return {
    user: {
      id: user.id,
      email: user.email,
      full_name: user.full_name,
      is_active: user.is_active,
    },
    accessToken,
  };
}

export async function loginUser(data: LoginSchema) {
  const email = data.email.toLowerCase();
  const user = await authRepository.findByEmail(email);

  if (!user || !user.password_hash) {
    throw AppError.unauthorized("Invalid email or password", "INVALID_CREDENTIALS");
  }

  if (!user.is_active) {
    throw AppError.forbidden("Account is inactive", "ACCOUNT_INACTIVE");
  }

  const passwordMatches = await verifyPassword(data.password, user.password_hash);

  if (!passwordMatches) {
    throw AppError.unauthorized("Invalid email or password", "INVALID_CREDENTIALS");
  }

  const accessToken = createAccessToken(user.id);

  return {
    user: {
      id: user.id,
      email: user.email,
      full_name: user.full_name,
      is_active: user.is_active,
    },
    accessToken,
  };
}
