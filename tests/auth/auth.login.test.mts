/**
 * @copyright 2026 Mohammad-Jafiruzzaman
 */

/* ====================================== Node Modules ====================================== */
import 'reflect-metadata';
import request from 'supertest';

/* ====================================== Custom Modules ====================================== */
import { app } from '../../src/app/app';
import { connectDB, disconnectDB } from '../../src/database/database';
import { LoginDTO, RegisterDTO } from '../../src/dto/auth.dto';
import { UserModel } from '../../src/model/user.model';

describe('Auth Route > Login', () => {
	beforeAll(async () => {
		await connectDB();
	});
	afterEach(async () => {
		await UserModel.deleteMany({});
	});
	afterAll(async () => {
		await disconnectDB();
	});
	const registerPayload: RegisterDTO = {
		firstName: 'Mohammad',
		lastName: 'Jafiruzzaman',
		email: 'testuser@gmail.com',
		password: 'password123',
	};
	const loginPayload: LoginDTO = {
		email: 'testuser@gmail.com',
		password: 'password123',
	};
	it('Should Login a user', async () => {
		// first register
		await request(app)
			.post('/api/v1/auth/register')
			.send(registerPayload)
			.expect(201);

		// Pass Data and Send Request
		const res = await request(app)
			.post('/api/v1/auth/login')
			.send(loginPayload)
			.expect(200);
		expect(res.body).toHaveProperty('success', true);
		expect(res.body).toHaveProperty('message', 'User Logged In Successfully');
		expect(res.body.data.user).toMatchObject({
			firstName: registerPayload.firstName,
			lastName: registerPayload.lastName,
			email: registerPayload.email,
			role: 'student',
			isActive: true,
			isVerified: false,
		});
		expect(res.body.data.accessToken).toEqual(expect.any(String));
		expect(res.body.data.refreshToken).toEqual(expect.any(String));
	});
});
