/**
 * @copyright 2026 Mohammad-Jafiruzzaman
 */

/* ====================================== Node Modules ====================================== */

/* ====================================== Custom Modules ====================================== */
import { BaseRepository } from '@/base/base-repository';
import type { IUser } from '@/interface/user.interface';
import { UserModel } from '@/model/user.model';
import type { Document } from 'mongoose';

export class UserRepository extends BaseRepository<IUser> {
	constructor() {
		super(UserModel);
	}
	/* ====================================== Update User Fields ====================================== */
	async updateUser(
		userId: string,
		data: Partial<IUser>
	): Promise<IUser | null> {
		return this.updateById(userId, data);
	}
}
