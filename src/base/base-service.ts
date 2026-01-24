/**
 * @copyright 2026 Mohammad-Jafiruzzaman
 */

/* ====================================== Base Repository ====================================== */
import type { BaseRepository } from '@/base/base-repository.ts';

export class BaseService<T> {
	constructor(protected repo: BaseRepository<T>) {}
	/* ====================================== Create ====================================== */

	create(data: Partial<T>): Promise<T> {
		return this.repo.create(data);
	}
	/* ====================================== find By Id ====================================== */
	findById(id: string): Promise<T | null> {
		return this.repo.findById(id);
	}
	/* ====================================== find One ====================================== */
	findOne(id: object = {}): Promise<T | null> {
		return this.repo.findOne(id);
	}
	/* ====================================== find all ====================================== */
	findAll(filter: object = {}): Promise<T[] | null> {
		return this.repo.findMany();
	}
	/* ====================================== find By Id and Delete ====================================== */
	findByIdAndUpdate(id: string, data: Partial<T>): Promise<T | null> {
		return this.repo.updateById(id, data);
	}
	/* ====================================== find By Id and Delete ====================================== */
	findByIdAndDelete(id: string): Promise<T | null> {
		return this.repo.deleteById(id);
	}
}
