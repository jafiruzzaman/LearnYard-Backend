/**
 * @copyright 2026 Mohammad-Jafiruzzaman
 */

/* ====================================== Node Modules ====================================== */
import { validationError } from '@/base/base-error';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';

/* ====================================== Custom Modules ====================================== */
export const validateDTO = async <T>(
	DTOClass: new () => T,
	payload: unknown
): Promise<T> => {
	const dto = plainToInstance(DTOClass, payload, {
		enableImplicitConversion: true,
		exposeDefaultValues: true,
	});

	const errors = await validate(dto as object, {
		whitelist: true,
		forbidNonWhitelisted: true,
	});
	if (errors.length > 0) {
		const formattedErrors = errors.map((err) => ({
			property: err.property,
			constraints: err.constraints,
		}));

		throw new validationError('Validation failed');
	}
	return dto;
};
