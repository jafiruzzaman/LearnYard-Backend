/**
 * @copyright 2026 Mohammad-Jafiruzzaman
 */

import type { ApiResponse } from '@/interface/api-response.interface';

/* ====================================== Api Response ====================================== */

export const successResponse = <T>(
	message: string,
	data?: T,
	meta?: Record<string, unknown>
): ApiResponse<T> => ({
	success: true,
	message,
	data,
	meta,
});
