/**
 * @copyright 2026 Mohammad Jafiruzzaman
 */

import { Router } from 'express';

export abstract class BaseRouter {
	public readonly router: Router;
	constructor() {
		this.router = Router();
		this.registerRoutes();
	}
	protected abstract registerRoutes(): void;
}
