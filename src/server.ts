/**
 * @copyright 2026 Mohammad-Jafiruzzaman
 */
import 'reflect-metadata';

/* ====================================== Node Modules ====================================== */
import type { Server } from 'http';
/* ====================================== Custom Modules ====================================== */
import { connectDB } from '@/database/database';
import { app } from '@/app/app';
import { env } from '@/config/env.config';

/* ====================================== Bootstrap Server ====================================== */
let server: Server;
const startServer = async (): Promise<void> => {
	try {
		await connectDB();
		server = app.listen(env.app.port, () => {
			console.log(
				`🚀 ${env.app.name} is running at http://localhost:${env.app.port}`
			);
		});
	} catch (error) {
		console.error('❌ Failed to start server', error);
		process.exit(1); // ⬅️ MUST exit
	}
};
startServer();
/* ====================================== Graceful Shutdown  ====================================== */
const shutDown = (signal: string): void => {
	console.log(`⚠️ Received ${signal}. Shutting down gracefully`);
	if (server) {
		server.close(() => {
			console.log('🛑 HTTP server closed');
			process.exit(0);
		});
	} else {
		process.exit(0);
	}
};

process.on('SIGINT', shutDown);
process.on('SIGTERM', shutDown);
