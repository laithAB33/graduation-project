import { pool } from "../../config/db";

export interface AuthUserRecord {
  id: string;
  email: string;
  password_hash: string | null;
  full_name: string;
  is_active: boolean;
  email_verified_at: Date | null;
}

export const authRepository = {
  async findByEmail(email: string): Promise<AuthUserRecord | null> {
    const result = await pool.query<AuthUserRecord>(
      `SELECT id, email, password_hash, full_name, is_active, email_verified_at
       FROM users
       WHERE email = $1
       LIMIT 1`,
      [email],
    );

    return result.rows[0] ?? null;
  },

  async createUser(input: {
    email: string;
    passwordHash: string;
    fullName: string;
  }): Promise<AuthUserRecord> {
    const result = await pool.query<AuthUserRecord>(
      `INSERT INTO users (email, password_hash, full_name)
       VALUES ($1, $2, $3)
       RETURNING id, email, password_hash, full_name, is_active, email_verified_at`,
      [input.email, input.passwordHash, input.fullName],
    );

    return result.rows[0];
  },
};
