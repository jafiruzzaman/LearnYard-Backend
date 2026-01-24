/**
 * @copyright 2026 Mohammad-Jafiruzzaman
 */

/* ====================================== Node Modules ====================================== */
import 'reflect-metadata';
import request from 'supertest';
import mongoose from 'mongoose';

/* ====================================== Custom Modules ====================================== */
import { app } from '../src/app/app'; // your Express app
import { UserModel } from '../src/model/user.model';
import { env } from '../src/config/env.config';

/* ====================================== Test Data ====================================== */
const testUser = {
	firstName: 'John',
	lastName: 'Doe',
	email: 'john@example.com',
	password: 'Password123!',
};

describe('Auth Routes', () => {
	/* Connect to test DB before running tests */
	beforeAll(async () => {
		await mongoose.connect(env.db.test_uri); // make a separate test DB
	});

	/* Clear users after each test */
	afterEach(async () => {
		await UserModel.deleteMany({});
	});

	/* Disconnect after all tests */
	afterAll(async () => {
		await mongoose.connection.close();
	});

	/* ====================================== Register ====================================== */
	it('should register a new user', async () => {
		const res = await request(app)
			.post('/api/v1/auth/register')
			.send(testUser)
			.expect(201);

		expect(res.body).toHaveProperty('message', 'User Registered Successfully');
		expect(res.body.data).toHaveProperty('email', testUser.email);
		expect(res.body.data).not.toHaveProperty('password'); // password hidden
	});

	/* ====================================== Login ====================================== */
	it('should login an existing user', async () => {
		// First register
		await request(app).post('/api/v1/auth/register').send(testUser);

		const res = await request(app)
			.post('/api/v1/auth/login')
			.send({
				email: testUser.email,
				password: testUser.password,
			})
			.expect(200);

		expect(res.body).toHaveProperty('message', 'User Logged In Successfully');
		expect(res.body.data).toHaveProperty('accessToken');
		expect(res.body.data).toHaveProperty('refreshToken');
		expect(res.body.data.user).toHaveProperty('email', testUser.email);
	});
});
