import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

/* ====================================== Auth DTOs ====================================== */
export class RegisterDTO {
	@IsNotEmpty()
	firstName!: string;

	@IsNotEmpty()
	lastName!: string;

	@IsEmail()
	email!: string;

	@MinLength(6)
	password!: string;
}

export class LoginDTO {
	@IsEmail()
	email!: string;
	
	@MinLength(6)
	password!: string;
}
