/**
 * @copyright 2026 Mohammad-Jafiruzzaman
 */
/* ====================================== Node Modules ====================================== */
import type { NextFunction, Request, Response } from 'express';

/* ====================================== Custom Modules ====================================== */
import type { BaseService } from './base-service';

export class BaseController<T> {
	constructor(protected service: BaseService<T>) {}

	create = async (req: Request, res: Response, next: NextFunction) => {
		try {
			const result = await this.service.create(req.body);
			res.status(201).json(result);
		} catch (error) {
			next(error);
		}
	};

	getById = async (req: Request, res: Response, next: NextFunction) => {
		try {
			const result = await this.service.findById(req.params.id as string);
			if (!result) {
				res.status(404).json({
					message: 'Resource Not Found',
				});
			}
			res.json(result);
		} catch (error) {
			next(error);
		}
	};

	getAll = async (
		req: Request,
		res: Response,
		next: NextFunction
	): Promise<void> => {
		try {
			const result = await this.service.findMany();
			res.json(result);
		} catch (error) {
			next(error);
		}
	};
	update = async (req: Request, res: Response, next: NextFunction) => {
		try {
			const result = await this.service.updateById(
				req.params.id as string,
				req.body
			);
			if (!result) {
				return res.status(404).json({ message: 'Resource Not Found' });
			}
			res.status(200).json(result);
		} catch (error) {
			next(error);
		}
	};
	delete = async (req: Request, res: Response, next: NextFunction) => {
		try {
			const result = await this.service.deleteById(req.params.id as string);
			if (!result) {
				return res.status(404).json({ message: 'Resource Not Found' });
			}
			res.status(204).json({
				message: 'Delete Successfully',
			});
		} catch (error) {
			next(error);
		}
	};
}
