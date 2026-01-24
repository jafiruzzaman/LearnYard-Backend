/**
 * @copyright 2026 Mohammad-Jafiruzzaman
 */

/* ====================================== Node Modules ====================================== */
import { Router } from 'express';

/* ====================================== Custom Modules ====================================== */
import { AuthController } from '@/controller/auth.controller';
import { AuthService } from '@/service/auth.service';
import { UserRepository } from '@/repository/user.repository';
import { AuthMiddleware } from '@/middlewares/auth.middleware';

/* ====================================== Router ====================================== */
const router: Router = Router();

/* ====================================== Dependency Injection ====================================== */
const userRepository = new UserRepository();
const authService = new AuthService(userRepository);
const authController = new AuthController(authService);

/* ====================================== Public Routes ====================================== */
router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);

/* ====================================== Export ====================================== */
export const authRoues = router;
