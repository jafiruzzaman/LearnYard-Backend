/**
 * @copyright 2026 Mohammad-Jafiruzzaman
 */

export interface IUser {
	_id?: string;
	firstName: string;
	lastName: string;
	email: string;
	password: string;
	refreshToken: string;
	role: string;
	isVerified: boolean;
	isActive: boolean;
}
