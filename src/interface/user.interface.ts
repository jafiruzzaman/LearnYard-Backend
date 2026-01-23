/**
 * @copyright 2026 Mohammad-Jafiruzzaman
 */

export interface IUser {
	firstName: string;
	lastName: string;
	email: string;
	password: string;
	refreshToken: string;
	role: string[];
	isVerified: boolean;
	isActive: boolean;
}
