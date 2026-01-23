/**
 * @copyright 2026 Mohammad-Jafiruzzaman
 */

/* ====================================== Base Repository ====================================== */


export abstract class BaseService {
	protected assert(condition: unknown, message: string): void {
		if (!condition) {
			throw new Error(message);
		}
	}
}
