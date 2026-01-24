/**
 * @copyright 2026 Mohammad-Jafiruzzaman
 */

/* ====================================== Types ====================================== */
import type { QueryFilter, UpdateQuery } from 'mongoose';

/* ====================================== Base Repository ====================================== */
import type { BaseRepository } from '@/base/base-repository';

/* ====================================== Base Service ====================================== */
export class BaseService<T> {
	constructor(protected readonly repo: BaseRepository<T>) {}

	/* ====================================== Create ====================================== */
	create(data: Partial<T>): Promise<T> {
		return this.repo.create(data);
	}

	/* ====================================== Find By Id ====================================== */
	findById(id: string): Promise<T | null> {
		return this.repo.findById(id);
	}

	/* ====================================== Find One ====================================== */
	findOne(filter: QueryFilter<T>): Promise<T | null> {
		return this.repo.findOne(filter);
	}

	/* ====================================== Find Many ====================================== */
	findMany(filter: QueryFilter<T> = {}): Promise<T[]> {
		return this.repo.findMany(filter);
	}

	/* ====================================== Update By Id ====================================== */
	updateById(id: string, payload: UpdateQuery<T>): Promise<T | null> {
		return this.repo.updateById(id, payload);
	}

	/* ====================================== Delete By Id ====================================== */
	deleteById(id: string): Promise<T | null> {
		return this.repo.deleteById(id);
	}
}
