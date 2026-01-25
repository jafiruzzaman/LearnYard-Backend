/**
 * @Copyright 2026 Mohammad-Jafiruzzaman
 */

/* ====================================== Custom Modules ====================================== */
import { AuthError } from '@/base/base-error';
import { ConflictError } from '@/base/base-error.ts';
import { BaseService } from '@/base/base-service';
import { USER_ROLE } from '@/constants/constants';
import type { LoginDTO, RegisterDTO } from '@/dto/auth.dto';
import type { IUser } from '@/interface/user.interface';
import { UserRepository } from '@/repository/user.repository';
import { signAccessToken, signRefreshToken } from '@/utils/jwt';
import { comparePassword, hashedPassword } from '@/utils/password';

/* ====================================== Auth Response Type ====================================== */
interface AuthResponse {
	user: Omit<IUser, 'password'>;
	accessToken: string;
	refreshToken: string;
}

export class AuthService extends BaseService<IUser> {
	constructor(private readonly userRepo: UserRepository) {
		super(userRepo);
	}

	/* ====================================== Register ====================================== */
	async register(payload: RegisterDTO): Promise<Omit<IUser, 'password'>> {
		const existingUser = await this.userRepo.findOne({
			email: payload.email,
		});

		if (existingUser) {
			throw new ConflictError('User already exists');
		}

		const user = await this.userRepo.create({
			firstName: payload.firstName,
			lastName: payload.lastName,
			email: payload.email,
			password: await hashedPassword(payload.password),
			role: USER_ROLE.STUDENT,
			isActive: true,
		});

		// Convert to plain object
		// @ts-ignore
		const userObj = user.toObject ? user.toObject() : { ...user };

		// Remove password
		const { password, ...safeUser } = userObj;
		return safeUser;
	}

	/* ====================================== Login ====================================== */
	async login(payload: LoginDTO): Promise<AuthResponse> {
		const user = await this.userRepo.findOne({
			email: payload.email,
		});

		if (!user) {
			throw new AuthError('Invalid credentials');
		}

		const isPasswordValid = await comparePassword(
			payload.password,
			user.password
		);

		if (!isPasswordValid) {
			throw new AuthError('Invalid credentials');
		}

		const accessToken = signAccessToken({
			userId: user._id as string,
			role: user.role,
		});

		const refreshToken = signRefreshToken({
			userId: user._id as string,
			role: user.role,
		});

		// Convert Mongoose doc to plain object and remove password
		// Prepare clean user object
		const userData = {
			_id: user._id,
			firstName: user.firstName,
			lastName: user.lastName,
			email: user.email,
			role: user.role,
			isActive: user.isActive,
			isVerified: user.isVerified,
			refreshToken: user.refreshToken,
		};
		return {
			user: userData,
			accessToken,
			refreshToken,
		};
	}
}
