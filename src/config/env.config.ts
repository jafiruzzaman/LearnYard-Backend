/**
 * @copyright 2026 Mohammad-Jafiruzzaman
 */
/* ====================================== Node Modules ======================================*/
import type { EnvConfig } from '@/interface/env.interface';
import dotenv from 'dotenv';
dotenv.config();

/* ====================================== Helpers ====================================== */
const required = (key: string): string => {
	const value = process.env[key];
	if (!value) throw new Error(`Missing environment variable: ${key}`);
	return value;
};

const toBoolean = (value?: string): boolean => value === 'true';
const toNumber = (value?: string, defaultValue = 0): number =>
	value ? Number(value) : defaultValue;
const toArray = (value?: string): string[] =>
	value ? value.split(',').map((v) => v.trim()) : [];

/* ====================================== Env Config ====================================== */
export const env: EnvConfig = {
	app: {
		name: process.env.APP_NAME || 'LearnYard',
		port: toNumber(process.env.PORT, 5000),
		nodeEnv: required('NODE_ENV'),
		apiPrefix: process.env.API_PREFIX || '/api/v1',
	},

	db: {
		uri: required('MONGODB_URI'),
		test_uri: required('MONGODB_URI_TEST'),
		name: required('MONGODB_DB_NAME'),
		poolSize: toNumber(process.env.MONGODB_POOL_SIZE, 10),
		connectionTimeOut: toNumber(process.env.MONGODB_CONNECTION_TIMEOUT, 3000),
	},

	cors: {
		frontendDomain: required('FRONTEND_DOMAIN'),
		adminDomain: required('ADMIN_DOMAIN'),
		allowedOrigins: toArray(required('CORS_ALLOWED_ORIGINS')),
	},

	jwt: {
		accessTokenSecret: required('ACCESS_TOKEN_SECRET'),
		accessTokenExpiresIn: required('ACCESS_TOKEN_EXPIRES_IN'),
		refreshTokenSecret: required('REFRESH_TOKEN_SECRET'),
		refreshTokenExpiresIn: required('REFRESH_TOKEN_EXPIRES_IN'),
	},

	cookies: {
		name: process.env.COOKIE_NAME || 'learnyard_auth',
		secret: required('COOKIE_SECRET'),
		domain: required('COOKIE_DOMAIN'),
		secure: toBoolean(process.env.COOKIE_SECURE) as boolean,
		httpOnly: true,
		sameSite:
			(process.env.COOKIE_SAME_SITE as 'lax' | 'strict' | 'none') || 'lax',
	},

	role: {
		adminEmail: required('ADMIN_EMAIL'),
	},

	cloudinary: {
		cloudName: required('CLOUDINARY_CLOUD_NAME'),
		apiKey: required('CLOUDINARY_CLOUD_API_KEY'),
		apiSecret: required('CLOUDINARY_CLOUD_API_SECRET'),
		folder: process.env.CLOUDINARY_FOLDER || 'learnyard',
	},

	stripe: {
		secretKey: required('STRIPE_SECRET_KEY'),
		currency: process.env.STRIPE_CURRENCY || 'usd',
		successUrl: required('STRIPE_SUCCESS_URL'),
		cancelUrl: required('STRIPE_CANCEL_URL'),
	},

	security: {
		saltRounds: toNumber(process.env.BCRYPT_SALT_ROUNDS, 12),
	},

	ratelimit: {
		windowMs: toNumber(process.env.RATE_LIMIT_WINDOW_MS, 900000),
		maxRequests: toNumber(process.env.RATE_LIMIT_MAX_REQUESTS, 100),
	},

	upload: {
		maxFileSizeMB: toNumber(process.env.MAX_FILE_SIZE_MB, 10),
		maxVideoSizeMB: toNumber(process.env.MAX_VIDEO_SIZE_MB, 100),
		allowedFileTypes: toArray(process.env.ALLOWED_FILE_TYPES),
	},

	pagination: {
		defaultPageSize: toNumber(process.env.DEFAULT_PAGE_SIZE, 10),
		maxPageSize: toNumber(process.env.MAX_PAGE_SIZE, 100),
	},
	nodeEnv: required('NODE_ENV'),
};
