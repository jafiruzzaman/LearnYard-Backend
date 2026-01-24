module.exports = {
	preset: 'ts-jest',
	testEnvironment: 'node',

	modulePaths: ['<rootDir>/src'],
	testMatch: ['<rootDir>/tests/**/*.test.ts'], // points to your test folder

	moduleNameMapper: {
		'^@/(.*)$': '<rootDir>/src/$1',
	},

	transform: {
		'^.+\\.ts$': 'ts-jest', // <-- THIS is important for TypeScript
	},

	globals: {
		'ts-jest': {
			tsconfig: 'tsconfig.json',
			useESM: true, // <-- tells ts-jest to handle ES modules
		},
	},

	extensionsToTreatAsEsm: ['.ts'], // <-- for ES module TS files
};
