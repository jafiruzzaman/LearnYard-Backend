/**
 * @copyright 2026 Mohammad-Jafiruzzaman
 */

/* ====================================== Custom Error Class ====================================== */
export class AppError extends Error {
	statusCode: number;
	isOperation: boolean;
	constructor(message: string, statusCode = 500) {
		super(message);
		this.statusCode = statusCode;
		this.message = message;
		this.isOperation = true;
		Error.captureStackTrace(this, this.constructor);
	}
}

/* ====================================== NotFound Error Class ====================================== */
export class NotFoundError extends AppError {
	constructor(message = `Resource Not Found`) {
		super(message, 404);
	}
}

/* ====================================== Validation Error Class ====================================== */
export class validationError extends AppError {
	constructor(message = 'Validation failed') {
		super(message, 400);
	}
}

/* ====================================== Auth-Error ====================================== */
export class AuthError extends AppError {
	constructor(message = 'UnAuthorized') {
		super(message, 401);
	}
}

/* ======================================  Forbidden-Error ====================================== */
export class ForbiddenError extends AppError {
	constructor(message = 'Forbidden') {
		super(message, 403);
	}
}
/* ====================================== Conflict-Error ====================================== */
export class ConflictError extends AppError {
	constructor(message = 'Conflict') {
		super(message, 409);
	}
}
