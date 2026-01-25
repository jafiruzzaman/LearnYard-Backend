/**
 * @copyright 2026 Mohammad-Jafiruzzaman
 */

/* ====================================== Node Modules ====================================== */
import express, {
	type Application,
	type Request,
	type Response,
} from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import morgan from 'morgan';
import { randomUUID } from 'crypto';
/* ====================================== Custom Modules ====================================== */
import { env } from '@/config/env.config';
import { authRoues } from '@/routes/auth.routes';
import { globalErrorHandler } from '@/middlewares/error.middleware';

/* ====================================== Express App ====================================== */
const app: Application = express();

/* ====================================== Trust Proxy ====================================== */
app.set('trust proxy', 1);

/* ====================================== Request ID ====================================== */
app.use((req, _res, next) => {
	req.headers['x-request-id'] ||= randomUUID();
	next();
});

/* ====================================== Cors Configuration ====================================== */
app.use(
	cors({
		origin: env.cors.allowedOrigins,
		allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
		credentials: true,
		methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
	})
);

/* ====================================== Cookie Configuration ====================================== */
app.use(cookieParser(env.cookies.secret));

/* ====================================== Express Static Configuration ====================================== */
app.use(express.static('public'));

/* ====================================== Express Json Configuration ====================================== */
app.use(
	express.json({
		limit: '50mb',
	})
);

/* ====================================== URL-Encoded Configuration ====================================== */
app.use(
	express.urlencoded({
		limit: '50mb',
		extended: true,
	})
);

/* ====================================== Helmet Configuration ====================================== */
app.use(
	helmet({
		contentSecurityPolicy: false,
		crossOriginResourcePolicy: {
			policy: 'cross-origin',
		},
	})
);

/* ====================================== morgan Configuration ====================================== */
app.use(morgan(env.app.nodeEnv === 'production' ? 'combined' : 'dev'));

/* ====================================== Health Check ====================================== */
app.get('/health', (_req: Request, res: Response) => {
	res.status(200).json({
		status: 'ok',
	});
});

/* ====================================== Root Route ====================================== */
// TODO: Add Root Route
app.use('/api/v1/auth', authRoues);
/* ====================================== Root Route ====================================== */
// TODO: Add Global Error Handler
app.use(globalErrorHandler);
/* ====================================== Export app ====================================== */
export { app };
