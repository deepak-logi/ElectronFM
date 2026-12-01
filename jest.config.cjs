module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: {
    '^@renderer/(.*)$': '<rootDir>/src/renderer/src/$1',
    '\\.(css|scss|sass)$': '<rootDir>/tests/__mocks__/styleMock.cjs',
    '\\.(png|jpg|jpeg|gif|svg)(\\?.*)?$': '<rootDir>/tests/__mocks__/fileMock.cjs'
  },
  transform: {
    '^.+\\.tsx?$': ['ts-jest', { tsconfig: '<rootDir>/tsconfig.test.json' }]
  },
  testMatch: ['<rootDir>/tests/**/*.test.ts?(x)'],
  clearMocks: true,
  collectCoverageFrom: [
    'src/renderer/src/**/*.{ts,tsx}',
    '!src/renderer/src/main.tsx',
    '!src/renderer/src/**/*.d.ts'
  ]
}
