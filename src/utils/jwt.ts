/**
 * @copyright 2026 Mohammad Jafiruzzaman
 */

/* ====================================== Node Modules ====================================== */

import jwt, { type SignOptions } from 'jsonwebtoken';

/* ====================================== Custom Modules ====================================== */
import { env } from '@/config/env.config';
import type { JwtPayload } from '@/interface/jwt.interface';

/* ====================================== JWT Utils ====================================== */
export const signAccessToken = (payload: JwtPayload): string => {
	const options: SignOptions = {
		expiresIn: Number(env.jwt.accessTokenExpiresIn),
	};
	return jwt.sign(payload, env.jwt.accessTokenSecret, options);
};

export const signRefreshToken = (payload: JwtPayload): string => {
	const options: SignOptions = {
		expiresIn: Number(env.jwt.refreshTokenExpiresIn),
	};
	return jwt.sign(payload, env.jwt.refreshTokenSecret, options);
};

export const verifyAccessToken = (token: string): JwtPayload => {
	return jwt.verify(token, env.jwt.accessTokenSecret) as JwtPayload;
};

export const verifyRefreshToken = (token: string): JwtPayload => {
	return jwt.verify(token, env.jwt.refreshTokenSecret) as JwtPayload;
};
