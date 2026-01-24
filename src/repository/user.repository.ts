/**
 * @copyright 2026 Mohammad-Jafiruzzaman
 */

/* ====================================== Node Modules ====================================== */

/* ====================================== Custom Modules ====================================== */
import { BaseRepository } from '@/base/base-repository';
import type { IUser } from '@/interface/user.interface';
import { UserModel } from '@/model/user.model';

export class UserRepository extends BaseRepository<IUser> {
	constructor() {
		super(UserModel);
	}
}
