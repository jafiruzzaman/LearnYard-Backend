/**
 * @copyright 2026 Mohammad-Jafiruzzaman
 */

/* ====================================== Node Modules ====================================== */
import type { NextFunction, Request, Response } from 'express';

/* ====================================== Custom Modules ====================================== */
import { env } from '@/config/env.config';
import { RegisterDTO, LoginDTO } from '@/dto/auth.dto';
import type { AuthService } from '@/service/auth.service';
import { validateDTO } from '@/utils/validate-dto';
import { BaseController } from '@/base/base-controller';

export class AuthController extends BaseController {
	constructor(private readonly authService: AuthService) {
		super();
	}

	/* ====================================== Register ====================================== */
	register = async (req: Request, res: Response, next: NextFunction) => {
		try {
			const dto = await validateDTO(RegisterDTO, req.body);

			const user = await this.authService.register(dto);

			res.status(201).json({
				success: true,
				message: 'User Registered Successfully',
				data: user,
			});
		} catch (error) {
			console.log(`🔐 Register Error: ${error}`);

			next(error);
		}
	};

	/* ====================================== Login ====================================== */
	login = async (req: Request, res: Response, next: NextFunction) => {
		try {
			const dto = await validateDTO(LoginDTO, req.body);

			const result = await this.authService.login(dto);

			// Set refresh token in HttpOnly cookie
			res
				.cookie('refreshToken', result.refreshToken, {
					maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
					httpOnly: true,
					sameSite: env.nodeEnv === 'production' ? 'none' : 'lax',
					secure: env.cookies.secure,
					domain: env.cookies.domain,
				})
				.json({
					success: true,
					message: 'User Logged In Successfully',
					data: result,
				});
		} catch (error) {
			console.log(`🔐 Login Error: ${error}`);
			next(error);
		}
	};
}
