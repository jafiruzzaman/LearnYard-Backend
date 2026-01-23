/**
 * @copyright 2026 Mohammad-Jafiruzzaman
 */

export interface ApiResponse<T> {
	success: boolean;
	message: string;
	data?: T;
	meta?: Record<string, unknown>;
}
