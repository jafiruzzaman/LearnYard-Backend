/**
 * @copyright 2026 Mohammad-Jafiruzzaman
 */
/* ====================================== Node Modules ====================================== */
import 'reflect-metadata';
import request from 'supertest';

/* ====================================== Custom Modules ====================================== */
import { app } from '../../src/app/app';
import { connectDB, disconnectDB } from '../../src/database/database';
import { UserModel } from '../../src/model/user.model';
import { RegisterDTO } from '../../src/dto/auth.dto';

describe('Auth Routes > Register', () => {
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

	it('should register a new user successfully', async () => {
		const res = await request(app)
			.post('/api/v1/auth/register')
			.send(registerPayload)
			.expect(201);

		expect(res.body).toHaveProperty('success', true);
		expect(res.body).toHaveProperty('data');

		expect(res.body.data).toMatchObject({
			firstName: registerPayload.firstName,
			lastName: registerPayload.lastName,
			email: registerPayload.email.toLowerCase(),
		});

		expect(res.body.data).toHaveProperty('_id');
		expect(res.body.data).toHaveProperty('role');
		expect(res.body.data).not.toHaveProperty('password');
	});

	it('should reject duplicate email registration', async () => {
		// Arrange
		await request(app)
			.post('/api/v1/auth/register')
			.send(registerPayload);

		// Act
		const res = await request(app)
			.post('/api/v1/auth/register')
			.send(registerPayload)
			.expect(409);

		// Assert
		expect(res.body).toEqual(
			expect.objectContaining({
				success: false,
				message: expect.any(String),
			})
		);

		expect(res.body).not.toHaveProperty('data');
	});
});
