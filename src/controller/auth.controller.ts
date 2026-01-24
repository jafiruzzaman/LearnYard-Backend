/**
 * @copyright 2026 Mohammad-Jafiruzzaman
 */

import { BaseController } from '@/base/base.controller';
import { RegisterDTO } from '@/dto/auth.dto';
import type { IUser } from '@/interface/user.interface';
import type { AuthService } from '@/service/auth.service';
import { validateDTO } from '@/utils/validate-dto';
import type { NextFunction, Request, Response } from 'express';

/* ====================================== Node Modules ====================================== */

/* ====================================== Custom Modules ====================================== */

export class AuthController extends BaseController<IUser> {
	constructor(private readonly authServer: AuthService) {
		super(authServer);
	}

	/* ====================================== Register ====================================== */
	register = async (req: Request, res: Response, next: NextFunction) => {
		try {
			const dto = await validateDTO(RegisterDTO, req.body);
			const user = await this.authServer.register(dto);
			res.status(201).json({
				message: 'User Registered Successfully',
				data: user,
			});
		} catch (error) {
			next(error);
		}
	};
}
