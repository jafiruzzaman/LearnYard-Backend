/**
 * @copyright 2026 Mohammad-Jafiruzzaman
 */

export interface EnvConfig {
	app: {
		name: string;
		port: number;
		apiPrefix: string;
		nodeEnv: 'development' | 'production' | 'test' | string;
	};
	db: {
		uri: string;
		test_uri: string;
		name: string;
		poolSize: number;
		connectionTimeOut: number;
	};
	cors: {
		frontendDomain: string;
		adminDomain: string;
		allowedOrigins: string[];
	};
	jwt: {
		accessTokenSecret: string;
		accessTokenExpiresIn: string;
		refreshTokenSecret: string;
		refreshTokenExpiresIn: string;
	};
	cookies: {
		name: string;
		secret: string;
		domain: string;
		secure: boolean;
		httpOnly: boolean;
		sameSite: 'lax' | 'strict' | 'none' | string;
	};
	role: {
		adminEmail: string;
	};
	cloudinary: {
		cloudName: string;
		apiKey: string;
		apiSecret: string;
		folder: string;
	};
	stripe: {
		secretKey: string;
		currency: string;
		successUrl: string;
		cancelUrl: string;
	};
	security: {
		saltRounds: number;
	};
	ratelimit: {
		windowMs: number;
		maxRequests: number;
	};
	nodeEnv: 'development' | 'production' | string;
	upload: {
		maxFileSizeMB: number;
		maxVideoSizeMB: number;
		allowedFileTypes: string[];
	};
	pagination: {
		defaultPageSize: number;
		maxPageSize: number;
	};
}
