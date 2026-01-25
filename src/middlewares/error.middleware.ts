/**
 * @copyright 2026 Mohammad-Jafiruzzaman
 */

/* ====================================== Custom Error Class ====================================== */

import type { Request, Response, NextFunction } from 'express';

/* ====================================== Custom Modules ====================================== */
import { AppError } from '@/base/base-error';

/* ======================================  ====================================== */
export const globalErrorHandler = (
	err: unknown,
	req: Request,
	res: Response,
	next: NextFunction
) => {
	let statusCode: number = 500;
	let message: string = 'Internal Server Error';
	let code: string = 'INTERNAL_SERVER_ERROR';
	if (err instanceof AppError) {
		statusCode = err.statusCode;
		message = err.message;
		code = err.constructor.name;
	}

	if (process.env.NODE_ENV !== 'test') {
		console.error('🔥 Global Error:', err);
	}
	res.status(statusCode).json({
		success: false,
		message,
		code,
	});
};
