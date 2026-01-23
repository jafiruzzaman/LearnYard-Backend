/**
 * @copyright 2026 Mohammad-Jafiruzzaman
 */

/* ====================================== Node Modules ====================================== */
import { Schema, model, type InferSchemaType } from 'mongoose';

/* ====================================== Custom Modules ====================================== */
import type { IUser } from '@/interface/user.interface';

const userSchema = new Schema<IUser>(
	{
		firstName: {
			type: String,
			required: true,
			trim: true,
		},
		lastName: {
			type: String,
			required: true,
			trim: true,
		},
		email: {
			type: String,
			required: true,
			trim: true,
			lowercase: true,
			index: true,
			unique: true,
		},
		password: {
			type: String,
			required: true,
			select: false,
		},
		role: {
			type: String,
			enum: ['STUDENT', 'INSTRUCTOR', 'ADMIN'],
			default: 'STUDENT',
		},
		isVerified: {
			type: Boolean,
			default: false,
		},
		isActive: {
			type: Boolean,
			default: true,
		},
		refreshToken: {
			type: String,
			default: null,
		},
	},
	{
		timestamps: true,
	}
);
userSchema.index({ email: 1 }, { unique: true });
export default model<IUser>('User', userSchema);
