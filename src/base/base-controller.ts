/**
 * @copyright 2026 Mohammad-Jafiruzzaman
 */

import type { Response } from 'express';

export abstract class BaseController {
	protected ok(res: Response, data?: unknown) {
		return res.status(200).json(data);
	}

	protected created(res: Response, data?: unknown) {
		return res.status(201).json(data);
	}

	protected noContent(res: Response) {
		return res.status(204).send();
	}
}
