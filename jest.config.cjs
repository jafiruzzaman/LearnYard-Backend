module.exports = {
	preset: 'ts-jest/presets/default-esm',
	testEnvironment: 'node',

	testMatch: [
		'<rootDir>/tests/**/*.test.ts',
		'<rootDir>/tests/**/*.test.mts'
	],

	transform: {
		'^.+\\.m?ts$': [
			'ts-jest',
			{
				useESM: true,
				tsconfig: 'tsconfig.json'
			}
		]
	},

	extensionsToTreatAsEsm: ['.ts', '.mts'],

	moduleNameMapper: {
		'^@/(.*)$': '<rootDir>/src/$1'
	}
};