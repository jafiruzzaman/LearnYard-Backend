/**
 * @copyright 2026 Mohammad-Jafiruzzaman
 */

/* ====================================== Types ====================================== */
import type { Model, QueryFilter, UpdateQuery } from 'mongoose';

/* ====================================== Base Repository ====================================== */
export class BaseRepository<T> {
	constructor(protected readonly model: Model<T>) {}

	/* ====================================== Create ====================================== */
	create(data: Partial<T>): Promise<T> {
		return this.model.create(data);
	}

	/* ====================================== Find by Id ====================================== */
	findById(id: string): Promise<T | null> {
		return this.model.findById(id);
	}
	/* ====================================== Find One ====================================== */
	findOne(filter: QueryFilter<T>): Promise<T | null> {
		return this.model.findOne(filter).exec();
	}
	/* ====================================== Find Many ====================================== */
	findMany(filter: QueryFilter<T> = {}): Promise<T[]> {
		return this.model.find(filter).exec();
	}
	/* ====================================== Find and Update By Id ====================================== */
	updateById(id: string, payload: UpdateQuery<T>): Promise<T | null> {
		return this.model
			.findByIdAndUpdate(id, payload, {
				new: true,
			})
			.exec();
	}
	/* ====================================== Find and Delete By Id ====================================== */
	deleteById(id: string): Promise<T | null> {
		return this.model.findByIdAndDelete(id).exec();
	}
	count(filter: QueryFilter<T>): Promise<number> {
		return this.model.countDocuments(filter).exec();
	}
}
