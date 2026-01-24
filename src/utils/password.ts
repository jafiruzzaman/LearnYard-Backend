/**
 * @copyright 2026 Mohammad Jafiruzzaman
 */

/* ====================================== Node Modules ====================================== */
import bcrypt from 'bcrypt';

/* ====================================== Custom Modules ====================================== */
import { env } from '@/config/env.config';

/* ====================================== Hashed-Password ====================================== */
export const hashedPassword = async (password: string): Promise<string> => {
	return await bcrypt.hash(password, env.security.saltRounds);
};

/* ====================================== Compare-Password ====================================== */
export const comparePassword = async (
	password: string,
	hashedPassword: string
): Promise<boolean> => {
	return bcrypt.compare(password, hashedPassword);
};
