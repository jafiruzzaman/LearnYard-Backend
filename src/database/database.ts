/**
 * @copyright 2026 Mohammad-Jafiruzzaman
 */

/* ====================================== Node Modules ====================================== */
import mongoose from 'mongoose';
/* ====================================== Custom Modules ====================================== */
import { env } from '@/config/env.config';

/* ====================================== MongoDB Connection ====================================== */
let isConnected: boolean = false;
/**
 * Connect To MongoDB using Mongoose
 * Ensure Single Connection Instance
 */

export const connectDB = async (): Promise<typeof mongoose | undefined> => {
	if (isConnected) {
		console.log(`✅ MongoDB: Already Connected`);
		return mongoose;
	}
	try {
		await mongoose.connect(env.db.uri, {
			dbName: env.db.name,
			maxPoolSize: env.db.poolSize,
			connectTimeoutMS: env.db.connectionTimeOut,
			serverSelectionTimeoutMS: 5000,
		});

		isConnected = true;
		console.log(`🚀 MongoDB Connected:${env.db.name}`);
		return mongoose;
	} catch (error) {
		if (error instanceof Error) {
			console.error(`❌ MongoDB Connection Error:${error}`);
			process.exit(1);
		}
	}
};

export const disconnectDB = async (): Promise<void> => {
	if (!isConnected) {
		return;
	}
	try {
		await mongoose.disconnect();
		isConnected = false;
		console.log('🛑 MongoDB disconnected');
	} catch (error) {
		console.error('❌ MongoDB disconnection error:', error);
	}
};
