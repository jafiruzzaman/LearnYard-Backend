/**
 * @copyright 2026 Mohammad-Jafiruzzaman
 */

/* ====================================== Node Modules ====================================== */
import type { NextFunction, Request } from 'express';

/* ====================================== Custom Modules ====================================== */
import { AuthError } from '@/base/base-error';
import { verifyAccessToken } from '@/utils/jwt';

/* ====================================== Auth Middleware ====================================== */
export const AuthMiddleware = (
	req: Request,
	res: Response,
	next: NextFunction
) => {
	const token = req.headers['authorization']?.split(' ')[1];
	if (!token) {
		throw new AuthError('Unauthorized');
	}
	try {
		const payload = verifyAccessToken(token);
		console.log(`🔐 payload auth middleware: ${payload}`);
		(req as any).user = payload;
		next();
	} catch (error) {
		throw new AuthError('Invalid Token');
	}
};
